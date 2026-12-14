var xF=Object.create;var ly=Object.defineProperty;var yF=Object.getOwnPropertyDescriptor;var bF=Object.getOwnPropertyNames;var wF=Object.getPrototypeOf,vF=Object.prototype.hasOwnProperty;var ce=(r,t)=>()=>(t||r((t={exports:{}}).exports,t),t.exports),At=(r,t)=>{for(var e in t)ly(r,e,{get:t[e],enumerable:!0})},IF=(r,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of bF(t))!vF.call(r,o)&&o!==e&&ly(r,o,{get:()=>t[o],enumerable:!(n=yF(t,o))||n.enumerable});return r};var wp=(r,t,e)=>(e=r!=null?xF(wF(r)):{},IF(t||!r||!r.__esModule?ly(e,"default",{value:r,enumerable:!0}):e,r));var Xv=ce((WX,jv)=>{jv.exports=Ut;var wr=null;try{wr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ut(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}Ut.prototype.__isLong__;Object.defineProperty(Ut.prototype,"__isLong__",{value:!0});function nr(r){return(r&&r.__isLong__)===!0}Ut.isLong=nr;var Bv={},Gv={};function Qs(r,t){var e,n,o;return t?(r>>>=0,(o=0<=r&&r<256)&&(n=Gv[r],n)?n:(e=Wt(r,(r|0)<0?-1:0,!0),o&&(Gv[r]=e),e)):(r|=0,(o=-128<=r&&r<128)&&(n=Bv[r],n)?n:(e=Wt(r,r<0?-1:0,!1),o&&(Bv[r]=e),e))}Ut.fromInt=Qs;function vr(r,t){if(isNaN(r))return t?Ys:Ir;if(t){if(r<0)return Ys;if(r>=zv)return Kv}else{if(r<=-Uv)return rr;if(r+1>=Uv)return qv}return r<0?vr(-r,t).neg():Wt(r%tu|0,r/tu|0,t)}Ut.fromNumber=vr;function Wt(r,t,e){return new Ut(r,t,e)}Ut.fromBits=Wt;var Ec=Math.pow;function Ny(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Ir;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return Ny(r.substring(1),t,e).neg();for(var o=vr(Ec(e,8)),s=Ir,a=0;a<r.length;a+=8){var u=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+u),e);if(u<8){var i=vr(Ec(e,u));s=s.mul(i).add(vr(p))}else s=s.mul(o),s=s.add(vr(p))}return s.unsigned=t,s}Ut.fromString=Ny;function Rr(r,t){return typeof r=="number"?vr(r,t):typeof r=="string"?Ny(r,t):Wt(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}Ut.fromValue=Rr;var Vv=65536,qF=1<<24,tu=Vv*Vv,zv=tu*tu,Uv=zv/2,Wv=Qs(qF),Ir=Qs(0);Ut.ZERO=Ir;var Ys=Qs(0,!0);Ut.UZERO=Ys;var Ji=Qs(1);Ut.ONE=Ji;var Hv=Qs(1,!0);Ut.UONE=Hv;var Ty=Qs(-1);Ut.NEG_ONE=Ty;var qv=Wt(-1,2147483647,!1);Ut.MAX_VALUE=qv;var Kv=Wt(-1,-1,!0);Ut.MAX_UNSIGNED_VALUE=Kv;var rr=Wt(0,-2147483648,!1);Ut.MIN_VALUE=rr;var q=Ut.prototype;q.toInt=function(){return this.unsigned?this.low>>>0:this.low};q.toNumber=function(){return this.unsigned?(this.high>>>0)*tu+(this.low>>>0):this.high*tu+(this.low>>>0)};q.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(rr)){var e=vr(t),n=this.div(e),o=n.mul(e).sub(this);return n.toString(t)+o.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=vr(Ec(t,6),this.unsigned),a=this,u="";;){var p=a.div(s),i=a.sub(p.mul(s)).toInt()>>>0,l=i.toString(t);if(a=p,a.isZero())return l+u;for(;l.length<6;)l="0"+l;u=""+l+u}};q.getHighBits=function(){return this.high};q.getHighBitsUnsigned=function(){return this.high>>>0};q.getLowBits=function(){return this.low};q.getLowBitsUnsigned=function(){return this.low>>>0};q.getNumBitsAbs=function(){if(this.isNegative())return this.eq(rr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&!(t&1<<e);e--);return this.high!=0?e+33:e+1};q.isZero=function(){return this.high===0&&this.low===0};q.eqz=q.isZero;q.isNegative=function(){return!this.unsigned&&this.high<0};q.isPositive=function(){return this.unsigned||this.high>=0};q.isOdd=function(){return(this.low&1)===1};q.isEven=function(){return(this.low&1)===0};q.equals=function(t){return nr(t)||(t=Rr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};q.eq=q.equals;q.notEquals=function(t){return!this.eq(t)};q.neq=q.notEquals;q.ne=q.notEquals;q.lessThan=function(t){return this.comp(t)<0};q.lt=q.lessThan;q.lessThanOrEqual=function(t){return this.comp(t)<=0};q.lte=q.lessThanOrEqual;q.le=q.lessThanOrEqual;q.greaterThan=function(t){return this.comp(t)>0};q.gt=q.greaterThan;q.greaterThanOrEqual=function(t){return this.comp(t)>=0};q.gte=q.greaterThanOrEqual;q.ge=q.greaterThanOrEqual;q.compare=function(t){if(nr(t)||(t=Rr(t)),this.eq(t))return 0;var e=this.isNegative(),n=t.isNegative();return e&&!n?-1:!e&&n?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};q.comp=q.compare;q.negate=function(){return!this.unsigned&&this.eq(rr)?rr:this.not().add(Ji)};q.neg=q.negate;q.add=function(t){nr(t)||(t=Rr(t));var e=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,a=t.high>>>16,u=t.high&65535,p=t.low>>>16,i=t.low&65535,l=0,c=0,m=0,f=0;return f+=s+i,m+=f>>>16,f&=65535,m+=o+p,c+=m>>>16,m&=65535,c+=n+u,l+=c>>>16,c&=65535,l+=e+a,l&=65535,Wt(m<<16|f,l<<16|c,this.unsigned)};q.subtract=function(t){return nr(t)||(t=Rr(t)),this.add(t.neg())};q.sub=q.subtract;q.multiply=function(t){if(this.isZero())return Ir;if(nr(t)||(t=Rr(t)),wr){var e=wr.mul(this.low,this.high,t.low,t.high);return Wt(e,wr.get_high(),this.unsigned)}if(t.isZero())return Ir;if(this.eq(rr))return t.isOdd()?rr:Ir;if(t.eq(rr))return this.isOdd()?rr:Ir;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(Wv)&&t.lt(Wv))return vr(this.toNumber()*t.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,a=this.low&65535,u=t.high>>>16,p=t.high&65535,i=t.low>>>16,l=t.low&65535,c=0,m=0,f=0,d=0;return d+=a*l,f+=d>>>16,d&=65535,f+=s*l,m+=f>>>16,f&=65535,f+=a*i,m+=f>>>16,f&=65535,m+=o*l,c+=m>>>16,m&=65535,m+=s*i,c+=m>>>16,m&=65535,m+=a*p,c+=m>>>16,m&=65535,c+=n*l+o*i+s*p+a*u,c&=65535,Wt(f<<16|d,c<<16|m,this.unsigned)};q.mul=q.multiply;q.divide=function(t){if(nr(t)||(t=Rr(t)),t.isZero())throw Error("division by zero");if(wr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?wr.div_u:wr.div_s)(this.low,this.high,t.low,t.high);return Wt(e,wr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Ys:Ir;var n,o,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Ys;if(t.gt(this.shru(1)))return Hv;s=Ys}else{if(this.eq(rr)){if(t.eq(Ji)||t.eq(Ty))return rr;if(t.eq(rr))return Ji;var a=this.shr(1);return n=a.div(t).shl(1),n.eq(Ir)?t.isNegative()?Ji:Ty:(o=this.sub(t.mul(n)),s=n.add(o.div(t)),s)}else if(t.eq(rr))return this.unsigned?Ys:Ir;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Ir}for(o=this;o.gte(t);){n=Math.max(1,Math.floor(o.toNumber()/t.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),p=u<=48?1:Ec(2,u-48),i=vr(n),l=i.mul(t);l.isNegative()||l.gt(o);)n-=p,i=vr(n,this.unsigned),l=i.mul(t);i.isZero()&&(i=Ji),s=s.add(i),o=o.sub(l)}return s};q.div=q.divide;q.modulo=function(t){if(nr(t)||(t=Rr(t)),wr){var e=(this.unsigned?wr.rem_u:wr.rem_s)(this.low,this.high,t.low,t.high);return Wt(e,wr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};q.mod=q.modulo;q.rem=q.modulo;q.not=function(){return Wt(~this.low,~this.high,this.unsigned)};q.and=function(t){return nr(t)||(t=Rr(t)),Wt(this.low&t.low,this.high&t.high,this.unsigned)};q.or=function(t){return nr(t)||(t=Rr(t)),Wt(this.low|t.low,this.high|t.high,this.unsigned)};q.xor=function(t){return nr(t)||(t=Rr(t)),Wt(this.low^t.low,this.high^t.high,this.unsigned)};q.shiftLeft=function(t){return nr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Wt(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Wt(0,this.low<<t-32,this.unsigned)};q.shl=q.shiftLeft;q.shiftRight=function(t){return nr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Wt(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Wt(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};q.shr=q.shiftRight;q.shiftRightUnsigned=function(t){if(nr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var n=this.low;return Wt(n>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Wt(e,0,this.unsigned):Wt(e>>>t-32,0,this.unsigned)};q.shru=q.shiftRightUnsigned;q.shr_u=q.shiftRightUnsigned;q.toSigned=function(){return this.unsigned?Wt(this.low,this.high,!1):this};q.toUnsigned=function(){return this.unsigned?this:Wt(this.low,this.high,!0)};q.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};q.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};q.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Ut.fromBytes=function(t,e,n){return n?Ut.fromBytesLE(t,e):Ut.fromBytesBE(t,e)};Ut.fromBytesLE=function(t,e){return new Ut(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Ut.fromBytesBE=function(t,e){return new Ut(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var JI=ce((ZI,zy)=>{(function(r,t,e){function n(u){var p=this,i=a();p.next=function(){var l=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=l-(p.c=l|0)},p.c=1,p.s0=i(" "),p.s1=i(" "),p.s2=i(" "),p.s0-=i(u),p.s0<0&&(p.s0+=1),p.s1-=i(u),p.s1<0&&(p.s1+=1),p.s2-=i(u),p.s2<0&&(p.s2+=1),i=null}function o(u,p){return p.c=u.c,p.s0=u.s0,p.s1=u.s1,p.s2=u.s2,p}function s(u,p){var i=new n(u),l=p&&p.state,c=i.next;return c.int32=function(){return i.next()*4294967296|0},c.double=function(){return c()+(c()*2097152|0)*11102230246251565e-32},c.quick=c,l&&(typeof l=="object"&&o(l,i),c.state=function(){return o(i,{})}),c}function a(){var u=4022871197,p=function(i){i=String(i);for(var l=0;l<i.length;l++){u+=i.charCodeAt(l);var c=.02519603282416938*u;u=c>>>0,c-=u,c*=u,u=c>>>0,c-=u,u+=c*4294967296}return(u>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(ZI,typeof zy=="object"&&zy,typeof define=="function"&&define)});var eC=ce((tC,Hy)=>{(function(r,t,e){function n(a){var u=this,p="";u.x=0,u.y=0,u.z=0,u.w=0,u.next=function(){var l=u.x^u.x<<11;return u.x=u.y,u.y=u.z,u.z=u.w,u.w^=u.w>>>19^l^l>>>8},a===(a|0)?u.x=a:p+=a;for(var i=0;i<p.length+64;i++)u.x^=p.charCodeAt(i)|0,u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u}function s(a,u){var p=new n(a),i=u&&u.state,l=function(){return(p.next()>>>0)/4294967296};return l.double=function(){do var c=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},l.int32=p.next,l.quick=l,i&&(typeof i=="object"&&o(i,p),l.state=function(){return o(p,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(tC,typeof Hy=="object"&&Hy,typeof define=="function"&&define)});var nC=ce((rC,qy)=>{(function(r,t,e){function n(a){var u=this,p="";u.next=function(){var l=u.x^u.x>>>2;return u.x=u.y,u.y=u.z,u.z=u.w,u.w=u.v,(u.d=u.d+362437|0)+(u.v=u.v^u.v<<4^(l^l<<1))|0},u.x=0,u.y=0,u.z=0,u.w=0,u.v=0,a===(a|0)?u.x=a:p+=a;for(var i=0;i<p.length+64;i++)u.x^=p.charCodeAt(i)|0,i==p.length&&(u.d=u.x<<10^u.x>>>4),u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u.v=a.v,u.d=a.d,u}function s(a,u){var p=new n(a),i=u&&u.state,l=function(){return(p.next()>>>0)/4294967296};return l.double=function(){do var c=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},l.int32=p.next,l.quick=l,i&&(typeof i=="object"&&o(i,p),l.state=function(){return o(p,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(rC,typeof qy=="object"&&qy,typeof define=="function"&&define)});var sC=ce((oC,Ky)=>{(function(r,t,e){function n(a){var u=this;u.next=function(){var i=u.x,l=u.i,c,m,f;return c=i[l],c^=c>>>7,m=c^c<<24,c=i[l+1&7],m^=c^c>>>10,c=i[l+3&7],m^=c^c>>>3,c=i[l+4&7],m^=c^c<<7,c=i[l+7&7],c=c^c<<13,m^=c^c<<9,i[l]=m,u.i=l+1&7,m};function p(i,l){var c,m,f=[];if(l===(l|0))m=f[0]=l;else for(l=""+l,c=0;c<l.length;++c)f[c&7]=f[c&7]<<15^l.charCodeAt(c)+f[c+1&7]<<13;for(;f.length<8;)f.push(0);for(c=0;c<8&&f[c]===0;++c);for(c==8?m=f[7]=-1:m=f[c],i.x=f,i.i=0,c=256;c>0;--c)i.next()}p(u,a)}function o(a,u){return u.x=a.x.slice(),u.i=a.i,u}function s(a,u){a==null&&(a=+new Date);var p=new n(a),i=u&&u.state,l=function(){return(p.next()>>>0)/4294967296};return l.double=function(){do var c=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},l.int32=p.next,l.quick=l,i&&(i.x&&o(i,p),l.state=function(){return o(p,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(oC,typeof Ky=="object"&&Ky,typeof define=="function"&&define)});var iC=ce((aC,jy)=>{(function(r,t,e){function n(a){var u=this;u.next=function(){var i=u.w,l=u.X,c=u.i,m,f;return u.w=i=i+1640531527|0,f=l[c+34&127],m=l[c=c+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=l[c]=f^m,u.i=c,f+(i^i>>>16)|0};function p(i,l){var c,m,f,d,g,h=[],x=128;for(l===(l|0)?(m=l,l=null):(l=l+"\0",m=0,x=Math.max(x,l.length)),f=0,d=-32;d<x;++d)l&&(m^=l.charCodeAt((d+32)%l.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,c=h[d&127]^=m+g,f=c==0?f+1:0);for(f>=128&&(h[(l&&l.length||0)&127]=-1),f=127,d=4*128;d>0;--d)m=h[f+34&127],c=h[f=f+1&127],m^=m<<13,c^=c<<17,m^=m>>>15,c^=c>>>12,h[f]=m^c;i.w=g,i.X=h,i.i=f}p(u,a)}function o(a,u){return u.i=a.i,u.w=a.w,u.X=a.X.slice(),u}function s(a,u){a==null&&(a=+new Date);var p=new n(a),i=u&&u.state,l=function(){return(p.next()>>>0)/4294967296};return l.double=function(){do var c=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},l.int32=p.next,l.quick=l,i&&(i.X&&o(i,p),l.state=function(){return o(p,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(aC,typeof jy=="object"&&jy,typeof define=="function"&&define)});var pC=ce((uC,Xy)=>{(function(r,t,e){function n(a){var u=this,p="";u.next=function(){var l=u.b,c=u.c,m=u.d,f=u.a;return l=l<<25^l>>>7^c,c=c-m|0,m=m<<24^m>>>8^f,f=f-l|0,u.b=l=l<<20^l>>>12^c,u.c=c=c-m|0,u.d=m<<16^c>>>16^f,u.a=f-l|0},u.a=0,u.b=0,u.c=-1640531527,u.d=1367130551,a===Math.floor(a)?(u.a=a/4294967296|0,u.b=a|0):p+=a;for(var i=0;i<p.length+20;i++)u.b^=p.charCodeAt(i)|0,u.next()}function o(a,u){return u.a=a.a,u.b=a.b,u.c=a.c,u.d=a.d,u}function s(a,u){var p=new n(a),i=u&&u.state,l=function(){return(p.next()>>>0)/4294967296};return l.double=function(){do var c=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},l.int32=p.next,l.quick=l,i&&(typeof i=="object"&&o(i,p),l.state=function(){return o(p,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(uC,typeof Xy=="object"&&Xy,typeof define=="function"&&define)});var lC=ce(()=>{});var mC=ce((cC,_m)=>{(function(r,t,e){var n=256,o=6,s=52,a="random",u=e.pow(n,o),p=e.pow(2,s),i=p*2,l=n-1,c;function m(C,_,$){var D=[];_=_==!0?{entropy:!0}:_||{};var F=h(g(_.entropy?[C,v(t)]:C??x(),3),D),P=new f(D),L=function(){for(var B=P.g(o),U=u,H=0;B<p;)B=(B+H)*n,U*=n,H=P.g(1);for(;B>=i;)B/=2,U/=2,H>>>=1;return(B+H)/U};return L.int32=function(){return P.g(4)|0},L.quick=function(){return P.g(4)/4294967296},L.double=L,h(v(P.S),t),(_.pass||$||function(B,U,H,tt){return tt&&(tt.S&&d(tt,P),B.state=function(){return d(P,{})}),H?(e[a]=B,U):B})(L,F,"global"in _?_.global:this==e,_.state)}function f(C){var _,$=C.length,D=this,F=0,P=D.i=D.j=0,L=D.S=[];for($||(C=[$++]);F<n;)L[F]=F++;for(F=0;F<n;F++)L[F]=L[P=l&P+C[F%$]+(_=L[F])],L[P]=_;(D.g=function(B){for(var U,H=0,tt=D.i,ut=D.j,lt=D.S;B--;)U=lt[tt=l&tt+1],H=H*n+lt[l&(lt[tt]=lt[ut=l&ut+U])+(lt[ut]=U)];return D.i=tt,D.j=ut,H})(n)}function d(C,_){return _.i=C.i,_.j=C.j,_.S=C.S.slice(),_}function g(C,_){var $=[],D=typeof C,F;if(_&&D=="object")for(F in C)try{$.push(g(C[F],_-1))}catch{}return $.length?$:D=="string"?C:C+"\0"}function h(C,_){for(var $=C+"",D,F=0;F<$.length;)_[l&F]=l&(D^=_[l&F]*19)+$.charCodeAt(F++);return v(_)}function x(){try{var C;return c&&(C=c.randomBytes)?C=C(n):(C=new Uint8Array(n),(r.crypto||r.msCrypto).getRandomValues(C)),v(C)}catch{var _=r.navigator,$=_&&_.plugins;return[+new Date,r,$,r.screen,v(t)]}}function v(C){return String.fromCharCode.apply(0,C)}if(h(e.random(),t),typeof _m=="object"&&_m.exports){_m.exports=m;try{c=lC()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:cC,[],Math)});var dC=ce((Iit,fC)=>{var YM=JI(),QM=eC(),ZM=nC(),JM=sC(),tL=iC(),eL=pC(),pa=mC();pa.alea=YM;pa.xor128=QM;pa.xorwow=ZM;pa.xorshift7=JM;pa.xor4096=tL;pa.tychei=eL;fC.exports=pa});var QS=ce(()=>{});var ZS=ce(()=>{});var Bw=ce(()=>{});var Gw=ce(()=>{});var qD=ce(()=>{});var KD=ce(()=>{});var jD=ce(()=>{});var XD=ce((ih,Uw)=>{var Vw=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(t){t=t||{};function e(){return Ft.buffer!=Te&&Ne(Ft.buffer),Sl}function n(){return Ft.buffer!=Te&&Ne(Ft.buffer),Tl}function o(){return Ft.buffer!=Te&&Ne(Ft.buffer),Nl}function s(){return Ft.buffer!=Te&&Ne(Ft.buffer),_l}function a(){return Ft.buffer!=Te&&Ne(Ft.buffer),kl}function u(){return Ft.buffer!=Te&&Ne(Ft.buffer),El}function p(){return Ft.buffer!=Te&&Ne(Ft.buffer),$l}var i=typeof t<"u"?t:{},l,c;i.ready=new Promise(function(E,O){l=E,c=O});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var f=Object.assign({},i),d=[],g="./this.program",h=(E,O)=>{throw O},x=typeof window=="object",v=typeof importScripts=="function",C=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",_=i.ENVIRONMENT_IS_PTHREAD||!1,$="";function D(E){return i.locateFile?i.locateFile(E,$):$+E}var F,P,L,B;function U(E){if(E instanceof zo)return;ct("exiting due to exception: "+E)}if(C){var H=Bw(),tt=Gw();v?$=tt.dirname($)+"/":$=__dirname+"/",F=(O,z)=>(O=Ra(O)?new URL(O):tt.normalize(O),H.readFileSync(O,z?void 0:"utf8")),L=O=>{var z=F(O,!0);return z.buffer||(z=new Uint8Array(z)),z},P=(O,z,at)=>{O=Ra(O)?new URL(O):tt.normalize(O),H.readFile(O,function(ht,ft){ht?at(ht):z(ft.buffer)})},process.argv.length>1&&(g=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),process.on("uncaughtException",function(O){if(!(O instanceof zo))throw O}),process.on("unhandledRejection",function(O){throw O}),h=(O,z)=>{if(Uo())throw process.exitCode=O,z;U(z),process.exit(O)},i.inspect=function(){return"[Emscripten Module object]"};let E;try{E=qD()}catch(O){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),O}global.Worker=E.Worker}else(x||v)&&(v?$=self.location.href:typeof document<"u"&&document.currentScript&&($=document.currentScript.src),typeof r<"u"&&r&&($=r),$.indexOf("blob:")!==0?$=$.substr(0,$.replace(/[?#].*/,"").lastIndexOf("/")+1):$="",C||(F=E=>{var O=new XMLHttpRequest;return O.open("GET",E,!1),O.send(null),O.responseText},v&&(L=E=>{var O=new XMLHttpRequest;return O.open("GET",E,!1),O.responseType="arraybuffer",O.send(null),new Uint8Array(O.response)}),P=(E,O,z)=>{var at=new XMLHttpRequest;at.open("GET",E,!0),at.responseType="arraybuffer",at.onload=()=>{if(at.status==200||at.status==0&&at.response){O(at.response);return}z()},at.onerror=z,at.send(null)}),B=E=>document.title=E);C&&typeof performance>"u"&&(global.performance=KD().performance);var ut=console.log.bind(console),lt=console.warn.bind(console);C&&(ut=E=>H.writeSync(1,E+`
`),lt=E=>H.writeSync(2,E+`
`));var $t=i.print||ut,ct=i.printErr||lt;Object.assign(i,f),f=null,i.arguments&&(d=i.arguments),i.thisProgram&&(g=i.thisProgram),i.quit&&(h=i.quit);var Dt=4,Yt=Atomics.load,le=Atomics.store,De=Atomics.compareExchange,Jt;i.wasmBinary&&(Jt=i.wasmBinary);var oe=i.noExitRuntime||!0;typeof WebAssembly!="object"&&Wo("no native wasm support detected");var Ft,br,cr=!1,cn;function cp(E,O){E||Wo(O)}var mp=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function kh(E,O,z){O>>>=0;for(var at=O+z,ht=O;E[ht]&&!(ht>=at);)++ht;if(ht-O>16&&E.buffer&&mp)return mp.decode(E.buffer instanceof SharedArrayBuffer?E.slice(O,ht):E.subarray(O,ht));for(var ft="";O<ht;){var X=E[O++];if(!(X&128)){ft+=String.fromCharCode(X);continue}var nt=E[O++]&63;if((X&224)==192){ft+=String.fromCharCode((X&31)<<6|nt);continue}var Qt=E[O++]&63;if((X&240)==224?X=(X&15)<<12|nt<<6|Qt:X=(X&7)<<18|nt<<12|Qt<<6|E[O++]&63,X<65536)ft+=String.fromCharCode(X);else{var fr=X-65536;ft+=String.fromCharCode(55296|fr>>10,56320|fr&1023)}}return ft}function vl(E,O){return E>>>=0,E?kh(n(),E,O):""}function Il(E,O,z,at){if(z>>>=0,!(at>0))return 0;for(var ht=z,ft=z+at-1,X=0;X<E.length;++X){var nt=E.charCodeAt(X);if(nt>=55296&&nt<=57343){var Qt=E.charCodeAt(++X);nt=65536+((nt&1023)<<10)|Qt&1023}if(nt<=127){if(z>=ft)break;O[z++>>>0]=nt}else if(nt<=2047){if(z+1>=ft)break;O[z++>>>0]=192|nt>>6,O[z++>>>0]=128|nt&63}else if(nt<=65535){if(z+2>=ft)break;O[z++>>>0]=224|nt>>12,O[z++>>>0]=128|nt>>6&63,O[z++>>>0]=128|nt&63}else{if(z+3>=ft)break;O[z++>>>0]=240|nt>>18,O[z++>>>0]=128|nt>>12&63,O[z++>>>0]=128|nt>>6&63,O[z++>>>0]=128|nt&63}}return O[z>>>0]=0,z-ht}function Cl(E,O,z){return Il(E,n(),O,z)}var Te,Sl,Tl,Nl,Eh,_l,kl,El,$l;_&&(Te=i.buffer);function Ne(E){Te=E,i.HEAP8=Sl=new Int8Array(E),i.HEAP16=Nl=new Int16Array(E),i.HEAP32=_l=new Int32Array(E),i.HEAPU8=Tl=new Uint8Array(E),i.HEAPU16=Eh=new Uint16Array(E),i.HEAPU32=kl=new Uint32Array(E),i.HEAPF32=El=new Float32Array(E),i.HEAPF64=$l=new Float64Array(E)}var $a=i.INITIAL_MEMORY||16777216;if(_)Ft=i.wasmMemory,Te=i.buffer;else if(i.wasmMemory)Ft=i.wasmMemory;else if(Ft=new WebAssembly.Memory({initial:$a/65536,maximum:65536,shared:!0}),!(Ft.buffer instanceof SharedArrayBuffer))throw ct("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),C&&ct("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");Ft&&(Te=Ft.buffer),$a=Te.byteLength,Ne(Te);var Ln,Al=[],Dl=[],Bn=[],$h=!1;function Uo(){return oe}function Aa(){if(i.preRun)for(typeof i.preRun=="function"&&(i.preRun=[i.preRun]);i.preRun.length;)Ah(i.preRun.shift());dp(Al)}function _e(){$h=!0,!_&&dp(Dl)}function Rl(){if(!_){if(i.postRun)for(typeof i.postRun=="function"&&(i.postRun=[i.postRun]);i.postRun.length;)yv(i.postRun.shift());dp(Bn)}}function Ah(E){Al.unshift(E)}function Dh(E){Dl.unshift(E)}function yv(E){Bn.unshift(E)}var Gn=0,Da=null,mn=null;function Rh(E){Gn++,i.monitorRunDependencies&&i.monitorRunDependencies(Gn)}function Fl(E){if(Gn--,i.monitorRunDependencies&&i.monitorRunDependencies(Gn),Gn==0&&(Da!==null&&(clearInterval(Da),Da=null),mn)){var O=mn;mn=null,O()}}function Wo(E){i.onAbort&&i.onAbort(E),E="Aborted("+E+")",ct(E),cr=!0,cn=1,E+=". Build with -sASSERTIONS for more info.";var O=new WebAssembly.RuntimeError(E);throw c(O),O}var Fh="data:application/octet-stream;base64,";function Ol(E){return E.startsWith(Fh)}function Ra(E){return E.startsWith("file://")}var ke;ke="tfjs-backend-wasm-threaded-simd.wasm",Ol(ke)||(ke=D(ke));function Pl(E){try{if(E==ke&&Jt)return new Uint8Array(Jt);if(L)return L(E);throw"both async and sync fetching of the wasm failed"}catch(O){Wo(O)}}function Oh(){if(!Jt&&(x||v)){if(typeof fetch=="function"&&!Ra(ke))return fetch(ke,{credentials:"same-origin"}).then(function(E){if(!E.ok)throw"failed to load wasm binary file at '"+ke+"'";return E.arrayBuffer()}).catch(function(){return Pl(ke)});if(P)return new Promise(function(E,O){P(ke,function(z){E(new Uint8Array(z))},O)})}return Promise.resolve().then(function(){return Pl(ke)})}function Ph(){var E={env:Xl,wasi_snapshot_preview1:Xl};function O(X,nt){var Qt=X.exports;if(i.asm=Qt,Hh(i.asm._emscripten_tls_init),Ln=i.asm.__indirect_function_table,Dh(i.asm.__wasm_call_ctors),br=nt,!_){var fr=mt.unusedWorkers.length;mt.unusedWorkers.forEach(function(dn){mt.loadWasmModuleToWorker(dn,function(){--fr||Fl("wasm-instantiate")})})}}_||Rh("wasm-instantiate");function z(X){O(X.instance,X.module)}function at(X){return Oh().then(function(nt){return WebAssembly.instantiate(nt,E)}).then(function(nt){return nt}).then(X,function(nt){ct("failed to asynchronously prepare wasm: "+nt),Wo(nt)})}function ht(){return!Jt&&typeof WebAssembly.instantiateStreaming=="function"&&!Ol(ke)&&!Ra(ke)&&!C&&typeof fetch=="function"?fetch(ke,{credentials:"same-origin"}).then(function(X){var nt=WebAssembly.instantiateStreaming(X,E);return nt.then(z,function(Qt){return ct("wasm streaming compile failed: "+Qt),ct("falling back to ArrayBuffer instantiation"),at(z)})}):at(z)}if(i.instantiateWasm)try{var ft=i.instantiateWasm(E,O);return ft}catch(X){ct("Module.instantiateWasm callback failed with error: "+X),c(X)}return ht().catch(c),{}}var bv,wv,Ml={};function zo(E){this.name="ExitStatus",this.message="Program terminated with exit("+E+")",this.status=E}function Mh(E){var O=mt.pthreads[E];delete mt.pthreads[E],O.terminate(),iy(E),mt.runningWorkers.splice(mt.runningWorkers.indexOf(O),1),O.pthread_ptr=0}function Lh(E){var O=mt.pthreads[E];O.postMessage({cmd:"cancel"})}function fp(E){var O=mt.pthreads[E];cp(O),mt.returnWorkerToPool(O)}function Bh(E){var O=mt.getNewWorker();if(!O)return 6;mt.runningWorkers.push(O),mt.pthreads[E.pthread_ptr]=O,O.pthread_ptr=E.pthread_ptr;var z={cmd:"run",start_routine:E.startRoutine,arg:E.arg,pthread_ptr:E.pthread_ptr};return O.runPthread=()=>{C&&O.ref(),O.postMessage(z,E.transferList),delete O.runPthread},O.loaded&&O.runPthread(),0}var Ll={varargs:void 0,get:function(){Ll.varargs+=4;var E=s()[Ll.varargs-4>>>2];return E},getStr:function(E){var O=vl(E);return O}};function Bl(E){if(_)return Vn(1,1,E);cn=E,Uo()||(mt.terminateAllThreads(),i.onExit&&i.onExit(E),cr=!0),h(E,new zo(E))}function Gh(E,O){if(cn=E,!O&&_)throw Vl(E),"unwind";Bl(E)}var Gl=Gh;function Vh(E){if(E instanceof zo||E=="unwind")return cn;h(1,E)}var mt={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){_?mt.initWorker():mt.initMainThread()},initMainThread:function(){for(var E=8;E--;)mt.allocateUnusedWorker()},initWorker:function(){oe=!1},setExitStatus:function(E){cn=E},terminateAllThreads:function(){for(var E of Object.values(mt.pthreads))mt.returnWorkerToPool(E);for(var E of mt.unusedWorkers)E.terminate();mt.unusedWorkers=[]},returnWorkerToPool:function(E){var O=E.pthread_ptr;delete mt.pthreads[O],mt.unusedWorkers.push(E),mt.runningWorkers.splice(mt.runningWorkers.indexOf(E),1),E.pthread_ptr=0,C&&E.unref(),iy(O)},receiveObjectTransfer:function(E){},threadInitTLS:function(){mt.tlsInitFunctions.forEach(E=>E())},loadWasmModuleToWorker:function(E,O){E.onmessage=ft=>{var X=ft.data,nt=X.cmd;if(E.pthread_ptr&&(mt.currentProxiedOperationCallerThread=E.pthread_ptr),X.targetThread&&X.targetThread!=ec()){var Qt=mt.pthreads[X.targetThread];Qt?Qt.postMessage(X,X.transferList):ct('Internal error! Worker sent a message "'+nt+'" to target pthread '+X.targetThread+", but that thread no longer exists!"),mt.currentProxiedOperationCallerThread=void 0;return}nt==="processProxyingQueue"?hp(X.queue):nt==="spawnThread"?Bh(X):nt==="cleanupThread"?fp(X.thread):nt==="killThread"?Mh(X.thread):nt==="cancelThread"?Lh(X.thread):nt==="loaded"?(E.loaded=!0,C&&E.unref(),O&&O(E),E.runPthread&&E.runPthread()):nt==="print"?$t("Thread "+X.threadId+": "+X.text):nt==="printErr"?ct("Thread "+X.threadId+": "+X.text):nt==="alert"?alert("Thread "+X.threadId+": "+X.text):X.target==="setimmediate"?E.postMessage(X):nt==="callHandler"?i[X.handler](...X.args):nt&&ct("worker sent an unknown command "+nt),mt.currentProxiedOperationCallerThread=void 0},E.onerror=ft=>{var X="worker sent an error!";throw ct(X+" "+ft.filename+":"+ft.lineno+": "+ft.message),ft},C&&(E.on("message",function(ft){E.onmessage({data:ft})}),E.on("error",function(ft){E.onerror(ft)}),E.on("detachedExit",function(){}));var z=[],at=["onExit","onAbort","print","printErr"];for(var ht of at)i.hasOwnProperty(ht)&&z.push(ht);E.postMessage({cmd:"load",handlers:z,urlOrBlob:i.mainScriptUrlOrBlob||r,wasmMemory:Ft,wasmModule:br})},allocateUnusedWorker:function(){var E,O=D("tfjs-backend-wasm-threaded-simd.worker.js");E=new Worker(O),mt.unusedWorkers.push(E)},getNewWorker:function(){return mt.unusedWorkers.length==0&&(mt.allocateUnusedWorker(),mt.loadWasmModuleToWorker(mt.unusedWorkers[0])),mt.unusedWorkers.pop()}};i.PThread=mt;function dp(E){for(;E.length>0;)E.shift()(i)}function Uh(){var E=ec(),O=s()[E+52>>>2],z=s()[E+56>>>2],at=O-z;Nv(O,at),rc(O)}i.establishStackSpace=Uh;function Vl(E){if(_)return Vn(2,0,E);try{Gl(E)}catch(O){Vh(O)}}var Fa=[];function Wh(E){var O=Fa[E];return O||(E>=Fa.length&&(Fa.length=E+1),Fa[E]=O=Ln.get(E)),O}function zh(E,O){var z=Wh(E)(O);Uo()?mt.setExitStatus(z):Tv(z)}i.invokeEntryPoint=zh;function Hh(E){mt.tlsInitFunctions.push(E)}function qh(E){Iv(E,!v,1,!x),mt.threadInitTLS()}function Kh(E){_?postMessage({cmd:"cleanupThread",thread:E}):fp(E)}function Ul(E,O,z,at){return _?Vn(3,1,E,O,z,at):Wl(E,O,z,at)}function Wl(E,O,z,at){if(typeof SharedArrayBuffer>"u")return ct("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var ht=[],ft=0;if(_&&(ht.length===0||ft))return Ul(E,O,z,at);if(ft)return ft;var X={startRoutine:z,pthread_ptr:E,arg:at,transferList:ht};return _?(X.cmd="spawnThread",postMessage(X,ht),0):Bh(X)}function jh(){return 65536}var Xh=!0;function Yh(){return Xh}function hp(E){Atomics.store(s(),E>>2,1),ec()&&Sv(E),Atomics.compareExchange(s(),E>>2,1,0)}i.executeNotifiedProxyingQueue=hp;function Qh(E,O,z,at){if(E==O)setTimeout(()=>hp(at));else if(_)postMessage({targetThread:E,cmd:"processProxyingQueue",queue:at});else{var ht=mt.pthreads[E];if(!ht)return;ht.postMessage({cmd:"processProxyingQueue",queue:at})}return 1}function Zh(E,O,z){return-1}function Jh(){Wo("")}function Ho(E){Ho.shown||(Ho.shown={}),Ho.shown[E]||(Ho.shown[E]=1,C&&(E="warning: "+E),ct(E))}function tg(){C||v||Ho("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function eg(){return Date.now()}function zl(){return 4294901760}function rg(){return zl()}var gp;C?gp=()=>{var E=process.hrtime();return E[0]*1e3+E[1]/1e6}:gp=()=>performance.timeOrigin+performance.now();function ng(E,O,z){n().copyWithin(E>>>0,O>>>0,O+z>>>0)}function og(){return C?jD().cpus().length:navigator.hardwareConcurrency}function sg(E){var O=uy(),z=E();return rc(O),z}function Vn(E,O){var z=arguments.length-2,at=arguments;return sg(()=>{for(var ht=z,ft=nc(ht*8),X=ft>>3,nt=0;nt<z;nt++){var Qt=at[2+nt];p()[X+nt>>>0]=Qt}return Cv(E,ht,ft,O)})}var xp=[];function ag(E,O,z){xp.length=O;for(var at=z>>3,ht=0;ht<O;ht++)xp[ht]=p()[at+ht>>>0];var ft=E<0,X=ft?Ml[-E-1]:hg[E];return X.apply(null,xp)}function ig(E){try{return Ft.grow(E-Te.byteLength+65535>>>16),Ne(Ft.buffer),1}catch{}}function ug(E){var O=n().length;if(E=E>>>0,E<=O)return!1;var z=zl();if(E>z)return!1;let at=(Qt,fr)=>Qt+(fr-Qt%fr)%fr;for(var ht=1;ht<=4;ht*=2){var ft=O*(1+.2/ht);ft=Math.min(ft,E+100663296);var X=Math.min(z,at(Math.max(E,ft),65536)),nt=ig(X);if(nt)return!0}return!1}function pg(){throw"unwind"}function Hl(E){return _?Vn(4,1,E):52}function ql(E,O,z,at,ht){return _?Vn(5,1,E,O,z,at,ht):70}var lg=[null,[],[]];function cg(E,O){var z=lg[E];O===0||O===10?((E===1?$t:ct)(kh(z,0)),z.length=0):z.push(O)}function Kl(E,O,z,at){if(_)return Vn(6,1,E,O,z,at);for(var ht=0,ft=0;ft<z;ft++){var X=a()[O>>>2],nt=a()[O+4>>>2];O+=8;for(var Qt=0;Qt<nt;Qt++)cg(E,n()[X+Qt>>>0]);ht+=nt}return a()[at>>>2]=ht,0}function jl(E){var O=i["_"+E];return O}function mg(E,O){e().set(E,O>>>0)}function fg(E,O,z,at,ht){var ft={string:tr=>{var La=0;if(tr!=null&&tr!==0){var Ev=(tr.length<<2)+1;La=nc(Ev),Cl(tr,La,Ev)}return La},array:tr=>{var La=nc(tr.length);return mg(tr,La),La}};function X(tr){return O==="string"?vl(tr):O==="boolean"?!!tr:tr}var nt=jl(E),Qt=[],fr=0;if(at)for(var dn=0;dn<at.length;dn++){var kv=ft[z[dn]];kv?(fr===0&&(fr=uy()),Qt[dn]=kv(at[dn])):Qt[dn]=at[dn]}var py=nt.apply(null,Qt);function gF(tr){return fr!==0&&rc(fr),X(tr)}return py=gF(py),py}function dg(E,O,z,at){z=z||[];var ht=z.every(X=>X==="number"||X==="boolean"),ft=O!=="string";return ft&&ht&&!at?jl(E):function(){return fg(E,O,z,arguments,at)}}mt.init();var hg=[null,Bl,Vl,Ul,Hl,ql,Kl],Xl={__emscripten_init_main_thread_js:qh,__emscripten_thread_cleanup:Kh,__pthread_create_js:Wl,_emscripten_default_pthread_stack_size:jh,_emscripten_get_now_is_monotonic:Yh,_emscripten_notify_task_queue:Qh,_emscripten_set_offscreencanvas_size:Zh,abort:Jh,emscripten_check_blocking_allowed:tg,emscripten_date_now:eg,emscripten_get_heap_max:rg,emscripten_get_now:gp,emscripten_memcpy_big:ng,emscripten_num_logical_cores:og,emscripten_receive_on_main_thread_js:ag,emscripten_resize_heap:ug,emscripten_unwind_to_js_event_loop:pg,exit:Gl,fd_close:Hl,fd_seek:ql,fd_write:Kl,memory:Ft||i.wasmMemory},vv=Ph(),gg=i.___wasm_call_ctors=function(){return(gg=i.___wasm_call_ctors=i.asm.__wasm_call_ctors).apply(null,arguments)},xg=i._init=function(){return(xg=i._init=i.asm.init).apply(null,arguments)},yg=i._init_with_threads_count=function(){return(yg=i._init_with_threads_count=i.asm.init_with_threads_count).apply(null,arguments)},bg=i._get_threads_count=function(){return(bg=i._get_threads_count=i.asm.get_threads_count).apply(null,arguments)},wg=i._register_tensor=function(){return(wg=i._register_tensor=i.asm.register_tensor).apply(null,arguments)},vg=i._dispose_data=function(){return(vg=i._dispose_data=i.asm.dispose_data).apply(null,arguments)},Ig=i._dispose=function(){return(Ig=i._dispose=i.asm.dispose).apply(null,arguments)},Cg=i._Abs=function(){return(Cg=i._Abs=i.asm.Abs).apply(null,arguments)},Sg=i._Acos=function(){return(Sg=i._Acos=i.asm.Acos).apply(null,arguments)},Tg=i._Acosh=function(){return(Tg=i._Acosh=i.asm.Acosh).apply(null,arguments)},Ng=i._Add=function(){return(Ng=i._Add=i.asm.Add).apply(null,arguments)},_g=i._AddN=function(){return(_g=i._AddN=i.asm.AddN).apply(null,arguments)},kg=i._All=function(){return(kg=i._All=i.asm.All).apply(null,arguments)},Eg=i._Any=function(){return(Eg=i._Any=i.asm.Any).apply(null,arguments)},$g=i._ArgMax=function(){return($g=i._ArgMax=i.asm.ArgMax).apply(null,arguments)},Ag=i._ArgMin=function(){return(Ag=i._ArgMin=i.asm.ArgMin).apply(null,arguments)},Dg=i._Asin=function(){return(Dg=i._Asin=i.asm.Asin).apply(null,arguments)},Rg=i._Asinh=function(){return(Rg=i._Asinh=i.asm.Asinh).apply(null,arguments)},Fg=i._Atan=function(){return(Fg=i._Atan=i.asm.Atan).apply(null,arguments)},Og=i._Atan2=function(){return(Og=i._Atan2=i.asm.Atan2).apply(null,arguments)},Pg=i._Atanh=function(){return(Pg=i._Atanh=i.asm.Atanh).apply(null,arguments)},Mg=i._AvgPool=function(){return(Mg=i._AvgPool=i.asm.AvgPool).apply(null,arguments)},Lg=i._AvgPool3D=function(){return(Lg=i._AvgPool3D=i.asm.AvgPool3D).apply(null,arguments)},Bg=i._AvgPool3DGrad=function(){return(Bg=i._AvgPool3DGrad=i.asm.AvgPool3DGrad).apply(null,arguments)},Gg=i._AvgPoolGrad=function(){return(Gg=i._AvgPoolGrad=i.asm.AvgPoolGrad).apply(null,arguments)},Vg=i._BatchMatMul=function(){return(Vg=i._BatchMatMul=i.asm.BatchMatMul).apply(null,arguments)},Ug=i._Bincount=function(){return(Ug=i._Bincount=i.asm.Bincount).apply(null,arguments)},Wg=i._BitwiseAnd=function(){return(Wg=i._BitwiseAnd=i.asm.BitwiseAnd).apply(null,arguments)},zg=i._Ceil=function(){return(zg=i._Ceil=i.asm.Ceil).apply(null,arguments)},Hg=i._ClipByValue=function(){return(Hg=i._ClipByValue=i.asm.ClipByValue).apply(null,arguments)},qg=i._Conv2D=function(){return(qg=i._Conv2D=i.asm.Conv2D).apply(null,arguments)},Kg=i._Conv2DBackpropInput=function(){return(Kg=i._Conv2DBackpropInput=i.asm.Conv2DBackpropInput).apply(null,arguments)},jg=i._Conv3D=function(){return(jg=i._Conv3D=i.asm.Conv3D).apply(null,arguments)},Xg=i._Conv3DBackpropFilterV2=function(){return(Xg=i._Conv3DBackpropFilterV2=i.asm.Conv3DBackpropFilterV2).apply(null,arguments)},Yg=i._Conv3DBackpropInputV2=function(){return(Yg=i._Conv3DBackpropInputV2=i.asm.Conv3DBackpropInputV2).apply(null,arguments)},Qg=i._Cos=function(){return(Qg=i._Cos=i.asm.Cos).apply(null,arguments)},Zg=i._Cosh=function(){return(Zg=i._Cosh=i.asm.Cosh).apply(null,arguments)},Jg=i._CropAndResize=function(){return(Jg=i._CropAndResize=i.asm.CropAndResize).apply(null,arguments)},tx=i._Cumprod=function(){return(tx=i._Cumprod=i.asm.Cumprod).apply(null,arguments)},ex=i._Cumsum=function(){return(ex=i._Cumsum=i.asm.Cumsum).apply(null,arguments)},rx=i._DenseBincount=function(){return(rx=i._DenseBincount=i.asm.DenseBincount).apply(null,arguments)},nx=i._DepthToSpace=function(){return(nx=i._DepthToSpace=i.asm.DepthToSpace).apply(null,arguments)},ox=i._DepthwiseConv2dNative=function(){return(ox=i._DepthwiseConv2dNative=i.asm.DepthwiseConv2dNative).apply(null,arguments)},sx=i._Diag=function(){return(sx=i._Diag=i.asm.Diag).apply(null,arguments)},ax=i._Dilation2D=function(){return(ax=i._Dilation2D=i.asm.Dilation2D).apply(null,arguments)},ix=i._Dilation2DBackpropFilter=function(){return(ix=i._Dilation2DBackpropFilter=i.asm.Dilation2DBackpropFilter).apply(null,arguments)},ux=i._Dilation2DBackpropInput=function(){return(ux=i._Dilation2DBackpropInput=i.asm.Dilation2DBackpropInput).apply(null,arguments)},px=i._Elu=function(){return(px=i._Elu=i.asm.Elu).apply(null,arguments)},lx=i._EluGrad=function(){return(lx=i._EluGrad=i.asm.EluGrad).apply(null,arguments)},cx=i._Equal=function(){return(cx=i._Equal=i.asm.Equal).apply(null,arguments)},mx=i._Erf=function(){return(mx=i._Erf=i.asm.Erf).apply(null,arguments)},fx=i._Exp=function(){return(fx=i._Exp=i.asm.Exp).apply(null,arguments)},dx=i._Expm1=function(){return(dx=i._Expm1=i.asm.Expm1).apply(null,arguments)},hx=i._FlipLeftRight=function(){return(hx=i._FlipLeftRight=i.asm.FlipLeftRight).apply(null,arguments)},gx=i._Floor=function(){return(gx=i._Floor=i.asm.Floor).apply(null,arguments)},xx=i._FloorDiv=function(){return(xx=i._FloorDiv=i.asm.FloorDiv).apply(null,arguments)},yx=i._FusedBatchNorm=function(){return(yx=i._FusedBatchNorm=i.asm.FusedBatchNorm).apply(null,arguments)},bx=i._FusedConv2D=function(){return(bx=i._FusedConv2D=i.asm.FusedConv2D).apply(null,arguments)},wx=i._FusedDepthwiseConv2D=function(){return(wx=i._FusedDepthwiseConv2D=i.asm.FusedDepthwiseConv2D).apply(null,arguments)},vx=i._Gather=function(){return(vx=i._Gather=i.asm.Gather).apply(null,arguments)},Ix=i._GatherNd=function(){return(Ix=i._GatherNd=i.asm.GatherNd).apply(null,arguments)},Cx=i._Greater=function(){return(Cx=i._Greater=i.asm.Greater).apply(null,arguments)},Sx=i._GreaterEqual=function(){return(Sx=i._GreaterEqual=i.asm.GreaterEqual).apply(null,arguments)},Tx=i._IsFinite=function(){return(Tx=i._IsFinite=i.asm.IsFinite).apply(null,arguments)},Nx=i._IsInf=function(){return(Nx=i._IsInf=i.asm.IsInf).apply(null,arguments)},_x=i._IsNan=function(){return(_x=i._IsNan=i.asm.IsNan).apply(null,arguments)},kx=i._LRN=function(){return(kx=i._LRN=i.asm.LRN).apply(null,arguments)},Ex=i._LRNGrad=function(){return(Ex=i._LRNGrad=i.asm.LRNGrad).apply(null,arguments)},$x=i._LeakyRelu=function(){return($x=i._LeakyRelu=i.asm.LeakyRelu).apply(null,arguments)},Ax=i._Less=function(){return(Ax=i._Less=i.asm.Less).apply(null,arguments)},Dx=i._LessEqual=function(){return(Dx=i._LessEqual=i.asm.LessEqual).apply(null,arguments)},Rx=i._LinSpace=function(){return(Rx=i._LinSpace=i.asm.LinSpace).apply(null,arguments)},Fx=i._Log=function(){return(Fx=i._Log=i.asm.Log).apply(null,arguments)},Ox=i._Log1p=function(){return(Ox=i._Log1p=i.asm.Log1p).apply(null,arguments)},Px=i._LogicalAnd=function(){return(Px=i._LogicalAnd=i.asm.LogicalAnd).apply(null,arguments)},Mx=i._LogicalNot=function(){return(Mx=i._LogicalNot=i.asm.LogicalNot).apply(null,arguments)},Lx=i._LogicalOr=function(){return(Lx=i._LogicalOr=i.asm.LogicalOr).apply(null,arguments)},Bx=i._LogicalXor=function(){return(Bx=i._LogicalXor=i.asm.LogicalXor).apply(null,arguments)},Gx=i._Max=function(){return(Gx=i._Max=i.asm.Max).apply(null,arguments)},Vx=i._MaxPool=function(){return(Vx=i._MaxPool=i.asm.MaxPool).apply(null,arguments)},Ux=i._MaxPool3D=function(){return(Ux=i._MaxPool3D=i.asm.MaxPool3D).apply(null,arguments)},Wx=i._MaxPool3DGrad=function(){return(Wx=i._MaxPool3DGrad=i.asm.MaxPool3DGrad).apply(null,arguments)},zx=i._MaxPoolGrad=function(){return(zx=i._MaxPoolGrad=i.asm.MaxPoolGrad).apply(null,arguments)},Hx=i._MaxPoolWithArgmax=function(){return(Hx=i._MaxPoolWithArgmax=i.asm.MaxPoolWithArgmax).apply(null,arguments)},qx=i._Maximum=function(){return(qx=i._Maximum=i.asm.Maximum).apply(null,arguments)},Kx=i._Mean=function(){return(Kx=i._Mean=i.asm.Mean).apply(null,arguments)},jx=i._Min=function(){return(jx=i._Min=i.asm.Min).apply(null,arguments)},Xx=i._Minimum=function(){return(Xx=i._Minimum=i.asm.Minimum).apply(null,arguments)},Yx=i._MirrorPad=function(){return(Yx=i._MirrorPad=i.asm.MirrorPad).apply(null,arguments)},Qx=i._Mod=function(){return(Qx=i._Mod=i.asm.Mod).apply(null,arguments)},Zx=i._Multinomial=function(){return(Zx=i._Multinomial=i.asm.Multinomial).apply(null,arguments)},Jx=i._Multiply=function(){return(Jx=i._Multiply=i.asm.Multiply).apply(null,arguments)},ty=i._Neg=function(){return(ty=i._Neg=i.asm.Neg).apply(null,arguments)},ey=i._NonMaxSuppressionV3=function(){return(ey=i._NonMaxSuppressionV3=i.asm.NonMaxSuppressionV3).apply(null,arguments)},ry=i._NonMaxSuppressionV4=function(){return(ry=i._NonMaxSuppressionV4=i.asm.NonMaxSuppressionV4).apply(null,arguments)},Yl=i._NonMaxSuppressionV5=function(){return(Yl=i._NonMaxSuppressionV5=i.asm.NonMaxSuppressionV5).apply(null,arguments)},Ql=i._NotEqual=function(){return(Ql=i._NotEqual=i.asm.NotEqual).apply(null,arguments)},yp=i._OneHot=function(){return(yp=i._OneHot=i.asm.OneHot).apply(null,arguments)},ny=i._PadV2=function(){return(ny=i._PadV2=i.asm.PadV2).apply(null,arguments)},oy=i._Pow=function(){return(oy=i._Pow=i.asm.Pow).apply(null,arguments)},Oa=i._Prelu=function(){return(Oa=i._Prelu=i.asm.Prelu).apply(null,arguments)},Zl=i._Prod=function(){return(Zl=i._Prod=i.asm.Prod).apply(null,arguments)},Pa=i._RealDiv=function(){return(Pa=i._RealDiv=i.asm.RealDiv).apply(null,arguments)},Ma=i._Reciprocal=function(){return(Ma=i._Reciprocal=i.asm.Reciprocal).apply(null,arguments)},sy=i._Relu=function(){return(sy=i._Relu=i.asm.Relu).apply(null,arguments)},M=i._Relu6=function(){return(M=i._Relu6=i.asm.Relu6).apply(null,arguments)},W=i._ResizeBilinear=function(){return(W=i._ResizeBilinear=i.asm.ResizeBilinear).apply(null,arguments)},ot=i._ResizeBilinearGrad=function(){return(ot=i._ResizeBilinearGrad=i.asm.ResizeBilinearGrad).apply(null,arguments)},kt=i._ResizeNearestNeighbor=function(){return(kt=i._ResizeNearestNeighbor=i.asm.ResizeNearestNeighbor).apply(null,arguments)},zt=i._ResizeNearestNeighborGrad=function(){return(zt=i._ResizeNearestNeighborGrad=i.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Ht=i._Reverse=function(){return(Ht=i._Reverse=i.asm.Reverse).apply(null,arguments)},Ct=i._RotateWithOffset=function(){return(Ct=i._RotateWithOffset=i.asm.RotateWithOffset).apply(null,arguments)},vt=i._Round=function(){return(vt=i._Round=i.asm.Round).apply(null,arguments)},ie=i._Rsqrt=function(){return(ie=i._Rsqrt=i.asm.Rsqrt).apply(null,arguments)},mr=i._ScatterNd=function(){return(mr=i._ScatterNd=i.asm.ScatterNd).apply(null,arguments)},fn=i._SearchSorted=function(){return(fn=i._SearchSorted=i.asm.SearchSorted).apply(null,arguments)},Jl=i._SelectV2=function(){return(Jl=i._SelectV2=i.asm.SelectV2).apply(null,arguments)},bp=i._Selu=function(){return(bp=i._Selu=i.asm.Selu).apply(null,arguments)},ay=i._Sigmoid=function(){return(ay=i._Sigmoid=i.asm.Sigmoid).apply(null,arguments)},Re=i._Sign=function(){return(Re=i._Sign=i.asm.Sign).apply(null,arguments)},Un=i._Sin=function(){return(Un=i._Sin=i.asm.Sin).apply(null,arguments)},tc=i._Sinh=function(){return(tc=i._Sinh=i.asm.Sinh).apply(null,arguments)},LR=i._Softmax=function(){return(LR=i._Softmax=i.asm.Softmax).apply(null,arguments)},BR=i._Softplus=function(){return(BR=i._Softplus=i.asm.Softplus).apply(null,arguments)},GR=i._SparseFillEmptyRows=function(){return(GR=i._SparseFillEmptyRows=i.asm.SparseFillEmptyRows).apply(null,arguments)},VR=i._SparseReshape=function(){return(VR=i._SparseReshape=i.asm.SparseReshape).apply(null,arguments)},UR=i._SparseSegmentReduction=function(){return(UR=i._SparseSegmentReduction=i.asm.SparseSegmentReduction).apply(null,arguments)},WR=i._SparseToDense=function(){return(WR=i._SparseToDense=i.asm.SparseToDense).apply(null,arguments)},zR=i._Sqrt=function(){return(zR=i._Sqrt=i.asm.Sqrt).apply(null,arguments)},HR=i._Square=function(){return(HR=i._Square=i.asm.Square).apply(null,arguments)},qR=i._SquaredDifference=function(){return(qR=i._SquaredDifference=i.asm.SquaredDifference).apply(null,arguments)},KR=i._Step=function(){return(KR=i._Step=i.asm.Step).apply(null,arguments)},jR=i._StridedSlice=function(){return(jR=i._StridedSlice=i.asm.StridedSlice).apply(null,arguments)},XR=i._Sub=function(){return(XR=i._Sub=i.asm.Sub).apply(null,arguments)},YR=i._Sum=function(){return(YR=i._Sum=i.asm.Sum).apply(null,arguments)},QR=i._Tan=function(){return(QR=i._Tan=i.asm.Tan).apply(null,arguments)},ZR=i._Tanh=function(){return(ZR=i._Tanh=i.asm.Tanh).apply(null,arguments)},JR=i._TensorScatterUpdate=function(){return(JR=i._TensorScatterUpdate=i.asm.TensorScatterUpdate).apply(null,arguments)},tF=i._Tile=function(){return(tF=i._Tile=i.asm.Tile).apply(null,arguments)},eF=i._TopK=function(){return(eF=i._TopK=i.asm.TopK).apply(null,arguments)},rF=i._Transform=function(){return(rF=i._Transform=i.asm.Transform).apply(null,arguments)},nF=i._Transpose=function(){return(nF=i._Transpose=i.asm.Transpose).apply(null,arguments)},oF=i.__FusedMatMul=function(){return(oF=i.__FusedMatMul=i.asm._FusedMatMul).apply(null,arguments)},sF=i._malloc=function(){return(sF=i._malloc=i.asm.malloc).apply(null,arguments)},aF=i._free=function(){return(aF=i._free=i.asm.free).apply(null,arguments)},iF=i.__emscripten_tls_init=function(){return(iF=i.__emscripten_tls_init=i.asm._emscripten_tls_init).apply(null,arguments)},ec=i._pthread_self=function(){return(ec=i._pthread_self=i.asm.pthread_self).apply(null,arguments)},uF=i.___errno_location=function(){return(uF=i.___errno_location=i.asm.__errno_location).apply(null,arguments)},Iv=i.__emscripten_thread_init=function(){return(Iv=i.__emscripten_thread_init=i.asm._emscripten_thread_init).apply(null,arguments)},pF=i.__emscripten_thread_crashed=function(){return(pF=i.__emscripten_thread_crashed=i.asm._emscripten_thread_crashed).apply(null,arguments)},lF=i._emscripten_main_thread_process_queued_calls=function(){return(lF=i._emscripten_main_thread_process_queued_calls=i.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},cF=i._emscripten_main_browser_thread_id=function(){return(cF=i._emscripten_main_browser_thread_id=i.asm.emscripten_main_browser_thread_id).apply(null,arguments)},Cv=i._emscripten_run_in_main_runtime_thread_js=function(){return(Cv=i._emscripten_run_in_main_runtime_thread_js=i.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},mF=i._emscripten_dispatch_to_thread_=function(){return(mF=i._emscripten_dispatch_to_thread_=i.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},Sv=i.__emscripten_proxy_execute_task_queue=function(){return(Sv=i.__emscripten_proxy_execute_task_queue=i.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},iy=i.__emscripten_thread_free_data=function(){return(iy=i.__emscripten_thread_free_data=i.asm._emscripten_thread_free_data).apply(null,arguments)},Tv=i.__emscripten_thread_exit=function(){return(Tv=i.__emscripten_thread_exit=i.asm._emscripten_thread_exit).apply(null,arguments)},Nv=i._emscripten_stack_set_limits=function(){return(Nv=i._emscripten_stack_set_limits=i.asm.emscripten_stack_set_limits).apply(null,arguments)},uy=i.stackSave=function(){return(uy=i.stackSave=i.asm.stackSave).apply(null,arguments)},rc=i.stackRestore=function(){return(rc=i.stackRestore=i.asm.stackRestore).apply(null,arguments)},nc=i.stackAlloc=function(){return(nc=i.stackAlloc=i.asm.stackAlloc).apply(null,arguments)},fF=i.dynCall_iijjiiii=function(){return(fF=i.dynCall_iijjiiii=i.asm.dynCall_iijjiiii).apply(null,arguments)},dF=i.dynCall_jiji=function(){return(dF=i.dynCall_jiji=i.asm.dynCall_jiji).apply(null,arguments)};i.keepRuntimeAlive=Uo,i.wasmMemory=Ft,i.cwrap=dg,i.ExitStatus=zo,i.PThread=mt;var oc;mn=function E(){oc||_v(),oc||(mn=E)};function _v(E){if(E=E||d,Gn>0)return;if(_){l(i),_e(),startWorker(i);return}if(Aa(),Gn>0)return;function O(){oc||(oc=!0,i.calledRun=!0,!cr&&(_e(),l(i),i.onRuntimeInitialized&&i.onRuntimeInitialized(),Rl()))}i.setStatus?(i.setStatus("Running..."),setTimeout(function(){setTimeout(function(){i.setStatus("")},1),O()},1)):O()}if(i.preInit)for(typeof i.preInit=="function"&&(i.preInit=[i.preInit]);i.preInit.length>0;)i.preInit.pop()();_v();var sc;m&&(sc={uncaughtException:process.listeners("uncaughtException").filter(function(E){return!m.uncaughtException.indexOf(E)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(E){return!m.unhandledRejection.indexOf(E)>-1})});var ac;if(typeof WasmBackendModule<"u")ac=WasmBackendModule;else if(typeof t<"u")ac=t;else throw new Error("Could not find wasm module in post.js");if(sc){var hF=ac._dispose;ac._dispose=function(){hF(),sc.uncaughtException.forEach(function(E){process.removeListener("uncaughtException",E)}),sc.unhandledRejection.forEach(function(E){process.removeListener("unhandledRejection",E)})}}return t.ready}})();typeof ih=="object"&&typeof Uw=="object"?Uw.exports=Vw:typeof define=="function"&&define.amd?define([],function(){return Vw}):typeof ih=="object"&&(ih.WasmBackendModuleThreadedSimd=Vw)});var QD=ce((ame,YD)=>{YD.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var ZD=ce((uh,zw)=>{var Ww=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),function(t){t=t||{};var e=typeof t<"u"?t:{},n,o;e.ready=new Promise(function(M,W){n=M,o=W});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},e),u=[],p="./this.program",i=(M,W)=>{throw W},l=typeof window=="object",c=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",f="";function d(M){return e.locateFile?e.locateFile(M,f):f+M}var g,h,x,v;function C(M){if(M instanceof Da)return;F("exiting due to exception: "+M)}if(m){var _=Bw(),$=Gw();c?f=$.dirname(f)+"/":f=__dirname+"/",g=(M,W)=>(M=Aa(M)?new URL(M):$.normalize(M),_.readFileSync(M,W?void 0:"utf8")),x=M=>{var W=g(M,!0);return W.buffer||(W=new Uint8Array(W)),W},h=(M,W,ot)=>{M=Aa(M)?new URL(M):$.normalize(M),_.readFile(M,function(kt,zt){kt?ot(kt):W(zt.buffer)})},process.argv.length>1&&(p=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function(M){if(!(M instanceof Da))throw M}),process.on("unhandledRejection",function(M){throw M}),i=(M,W)=>{if(Tl())throw process.exitCode=M,W;C(W),process.exit(M)},e.inspect=function(){return"[Emscripten Module object]"}}else(l||c)&&(c?f=self.location.href:typeof document<"u"&&document.currentScript&&(f=document.currentScript.src),r&&(f=r),f.indexOf("blob:")!==0?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",g=M=>{var W=new XMLHttpRequest;return W.open("GET",M,!1),W.send(null),W.responseText},c&&(x=M=>{var W=new XMLHttpRequest;return W.open("GET",M,!1),W.responseType="arraybuffer",W.send(null),new Uint8Array(W.response)}),h=(M,W,ot)=>{var kt=new XMLHttpRequest;kt.open("GET",M,!0),kt.responseType="arraybuffer",kt.onload=()=>{if(kt.status==200||kt.status==0&&kt.response){W(kt.response);return}ot()},kt.onerror=ot,kt.send(null)},v=M=>document.title=M);var D=e.print||console.log.bind(console),F=e.printErr||console.warn.bind(console);Object.assign(e,a),a=null,e.arguments&&(u=e.arguments),e.thisProgram&&(p=e.thisProgram),e.quit&&(i=e.quit);var P=4,L;e.wasmBinary&&(L=e.wasmBinary);var B=e.noExitRuntime||!0;typeof WebAssembly!="object"&&Bn("no native wasm support detected");var U,H=!1,tt;function ut(M,W){M||Bn(W)}var lt=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function $t(M,W,ot){W>>>=0;for(var kt=W+ot,zt=W;M[zt]&&!(zt>=kt);)++zt;if(zt-W>16&&M.buffer&&lt)return lt.decode(M.subarray(W,zt));for(var Ht="";W<zt;){var Ct=M[W++];if(!(Ct&128)){Ht+=String.fromCharCode(Ct);continue}var vt=M[W++]&63;if((Ct&224)==192){Ht+=String.fromCharCode((Ct&31)<<6|vt);continue}var ie=M[W++]&63;if((Ct&240)==224?Ct=(Ct&15)<<12|vt<<6|ie:Ct=(Ct&7)<<18|vt<<12|ie<<6|M[W++]&63,Ct<65536)Ht+=String.fromCharCode(Ct);else{var mr=Ct-65536;Ht+=String.fromCharCode(55296|mr>>10,56320|mr&1023)}}return Ht}function ct(M,W){return M>>>=0,M?$t(Jt,M,W):""}function Dt(M,W,ot,kt){if(ot>>>=0,!(kt>0))return 0;for(var zt=ot,Ht=ot+kt-1,Ct=0;Ct<M.length;++Ct){var vt=M.charCodeAt(Ct);if(vt>=55296&&vt<=57343){var ie=M.charCodeAt(++Ct);vt=65536+((vt&1023)<<10)|ie&1023}if(vt<=127){if(ot>=Ht)break;W[ot++>>>0]=vt}else if(vt<=2047){if(ot+1>=Ht)break;W[ot++>>>0]=192|vt>>6,W[ot++>>>0]=128|vt&63}else if(vt<=65535){if(ot+2>=Ht)break;W[ot++>>>0]=224|vt>>12,W[ot++>>>0]=128|vt>>6&63,W[ot++>>>0]=128|vt&63}else{if(ot+3>=Ht)break;W[ot++>>>0]=240|vt>>18,W[ot++>>>0]=128|vt>>12&63,W[ot++>>>0]=128|vt>>6&63,W[ot++>>>0]=128|vt&63}}return W[ot>>>0]=0,ot-zt}function Yt(M,W,ot){return Dt(M,Jt,W,ot)}var le,De,Jt,oe,Ft,br,cr,cn,cp;function mp(M){le=M,e.HEAP8=De=new Int8Array(M),e.HEAP16=oe=new Int16Array(M),e.HEAP32=br=new Int32Array(M),e.HEAPU8=Jt=new Uint8Array(M),e.HEAPU16=Ft=new Uint16Array(M),e.HEAPU32=cr=new Uint32Array(M),e.HEAPF32=cn=new Float32Array(M),e.HEAPF64=cp=new Float64Array(M)}var kh=e.INITIAL_MEMORY||16777216,vl,Il=[],Cl=[],Te=[],Sl=!1;function Tl(){return B}function Nl(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)kl(e.preRun.shift());mn(Il)}function Eh(){Sl=!0,mn(Cl)}function _l(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)$l(e.postRun.shift());mn(Te)}function kl(M){Il.unshift(M)}function El(M){Cl.unshift(M)}function $l(M){Te.unshift(M)}var Ne=0,$a=null,Ln=null;function Al(M){Ne++,e.monitorRunDependencies&&e.monitorRunDependencies(Ne)}function Dl(M){if(Ne--,e.monitorRunDependencies&&e.monitorRunDependencies(Ne),Ne==0&&($a!==null&&(clearInterval($a),$a=null),Ln)){var W=Ln;Ln=null,W()}}function Bn(M){e.onAbort&&e.onAbort(M),M="Aborted("+M+")",F(M),H=!0,tt=1,M+=". Build with -sASSERTIONS for more info.";var W=new WebAssembly.RuntimeError(M);throw o(W),W}var $h="data:application/octet-stream;base64,";function Uo(M){return M.startsWith($h)}function Aa(M){return M.startsWith("file://")}var _e;_e="tfjs-backend-wasm.wasm",Uo(_e)||(_e=d(_e));function Rl(M){try{if(M==_e&&L)return new Uint8Array(L);if(x)return x(M);throw"both async and sync fetching of the wasm failed"}catch(W){Bn(W)}}function Ah(){if(!L&&(l||c)){if(typeof fetch=="function"&&!Aa(_e))return fetch(_e,{credentials:"same-origin"}).then(function(M){if(!M.ok)throw"failed to load wasm binary file at '"+_e+"'";return M.arrayBuffer()}).catch(function(){return Rl(_e)});if(h)return new Promise(function(M,W){h(_e,function(ot){M(new Uint8Array(ot))},W)})}return Promise.resolve().then(function(){return Rl(_e)})}function Dh(){var M={env:fp,wasi_snapshot_preview1:fp};function W(Ct,vt){var ie=Ct.exports;e.asm=ie,U=e.asm.memory,mp(U.buffer),vl=e.asm.__indirect_function_table,El(e.asm.__wasm_call_ctors),Dl("wasm-instantiate")}Al("wasm-instantiate");function ot(Ct){W(Ct.instance)}function kt(Ct){return Ah().then(function(vt){return WebAssembly.instantiate(vt,M)}).then(function(vt){return vt}).then(Ct,function(vt){F("failed to asynchronously prepare wasm: "+vt),Bn(vt)})}function zt(){return!L&&typeof WebAssembly.instantiateStreaming=="function"&&!Uo(_e)&&!Aa(_e)&&!m&&typeof fetch=="function"?fetch(_e,{credentials:"same-origin"}).then(function(Ct){var vt=WebAssembly.instantiateStreaming(Ct,M);return vt.then(ot,function(ie){return F("wasm streaming compile failed: "+ie),F("falling back to ArrayBuffer instantiation"),kt(ot)})}):kt(ot)}if(e.instantiateWasm)try{var Ht=e.instantiateWasm(M,W);return Ht}catch(Ct){F("Module.instantiateWasm callback failed with error: "+Ct),o(Ct)}return zt().catch(o),{}}var yv,Gn;function Da(M){this.name="ExitStatus",this.message="Program terminated with exit("+M+")",this.status=M}function mn(M){for(;M.length>0;)M.shift()(e)}function Rh(){Bn("")}function Fl(){return 4294901760}function Wo(){return Fl()}function Fh(M,W,ot){Jt.copyWithin(M>>>0,W>>>0,W+ot>>>0)}function Ol(M){try{return U.grow(M-le.byteLength+65535>>>16),mp(U.buffer),1}catch{}}function Ra(M){var W=Jt.length;M=M>>>0;var ot=Fl();if(M>ot)return!1;let kt=(ie,mr)=>ie+(mr-ie%mr)%mr;for(var zt=1;zt<=4;zt*=2){var Ht=W*(1+.2/zt);Ht=Math.min(Ht,M+100663296);var Ct=Math.min(ot,kt(Math.max(M,Ht),65536)),vt=Ol(Ct);if(vt)return!0}return!1}var ke={varargs:void 0,get:function(){ke.varargs+=4;var M=br[ke.varargs-4>>>2];return M},getStr:function(M){var W=ct(M);return W}};function Pl(M){return 52}function Oh(M,W,ot,kt,zt){return 70}var Ph=[null,[],[]];function bv(M,W){var ot=Ph[M];W===0||W===10?((M===1?D:F)($t(ot,0)),ot.length=0):ot.push(W)}function wv(M,W,ot,kt){for(var zt=0,Ht=0;Ht<ot;Ht++){var Ct=cr[W>>>2],vt=cr[W+4>>>2];W+=8;for(var ie=0;ie<vt;ie++)bv(M,Jt[Ct+ie>>>0]);zt+=vt}return cr[kt>>>2]=zt,0}function Ml(M){var W=e["_"+M];return W}function zo(M,W){De.set(M,W>>>0)}function Mh(M,W,ot,kt,zt){var Ht={string:Re=>{var Un=0;if(Re!=null&&Re!==0){var tc=(Re.length<<2)+1;Un=yp(tc),Yt(Re,Un,tc)}return Un},array:Re=>{var Un=yp(Re.length);return zo(Re,Un),Un}};function Ct(Re){return W==="string"?ct(Re):W==="boolean"?!!Re:Re}var vt=Ml(M),ie=[],mr=0;if(kt)for(var fn=0;fn<kt.length;fn++){var Jl=Ht[ot[fn]];Jl?(mr===0&&(mr=Yl()),ie[fn]=Jl(kt[fn])):ie[fn]=kt[fn]}var bp=vt.apply(null,ie);function ay(Re){return mr!==0&&Ql(mr),Ct(Re)}return bp=ay(bp),bp}function Lh(M,W,ot,kt){ot=ot||[];var zt=ot.every(Ct=>Ct==="number"||Ct==="boolean"),Ht=W!=="string";return Ht&&zt&&!kt?Ml(M):function(){return Mh(M,W,ot,arguments,kt)}}var fp={abort:Rh,emscripten_get_heap_max:Wo,emscripten_memcpy_big:Fh,emscripten_resize_heap:Ra,fd_close:Pl,fd_seek:Oh,fd_write:wv},Bh=Dh(),Ll=e.___wasm_call_ctors=function(){return(Ll=e.___wasm_call_ctors=e.asm.__wasm_call_ctors).apply(null,arguments)},Bl=e._init=function(){return(Bl=e._init=e.asm.init).apply(null,arguments)},Gh=e._init_with_threads_count=function(){return(Gh=e._init_with_threads_count=e.asm.init_with_threads_count).apply(null,arguments)},Gl=e._get_threads_count=function(){return(Gl=e._get_threads_count=e.asm.get_threads_count).apply(null,arguments)},Vh=e._register_tensor=function(){return(Vh=e._register_tensor=e.asm.register_tensor).apply(null,arguments)},mt=e._dispose_data=function(){return(mt=e._dispose_data=e.asm.dispose_data).apply(null,arguments)},dp=e._dispose=function(){return(dp=e._dispose=e.asm.dispose).apply(null,arguments)},Uh=e._Abs=function(){return(Uh=e._Abs=e.asm.Abs).apply(null,arguments)},Vl=e._Acos=function(){return(Vl=e._Acos=e.asm.Acos).apply(null,arguments)},Fa=e._Acosh=function(){return(Fa=e._Acosh=e.asm.Acosh).apply(null,arguments)},Wh=e._Add=function(){return(Wh=e._Add=e.asm.Add).apply(null,arguments)},zh=e._AddN=function(){return(zh=e._AddN=e.asm.AddN).apply(null,arguments)},Hh=e._All=function(){return(Hh=e._All=e.asm.All).apply(null,arguments)},qh=e._Any=function(){return(qh=e._Any=e.asm.Any).apply(null,arguments)},Kh=e._ArgMax=function(){return(Kh=e._ArgMax=e.asm.ArgMax).apply(null,arguments)},Ul=e._ArgMin=function(){return(Ul=e._ArgMin=e.asm.ArgMin).apply(null,arguments)},Wl=e._Asin=function(){return(Wl=e._Asin=e.asm.Asin).apply(null,arguments)},jh=e._Asinh=function(){return(jh=e._Asinh=e.asm.Asinh).apply(null,arguments)},Xh=e._Atan=function(){return(Xh=e._Atan=e.asm.Atan).apply(null,arguments)},Yh=e._Atan2=function(){return(Yh=e._Atan2=e.asm.Atan2).apply(null,arguments)},hp=e._Atanh=function(){return(hp=e._Atanh=e.asm.Atanh).apply(null,arguments)},Qh=e._AvgPool=function(){return(Qh=e._AvgPool=e.asm.AvgPool).apply(null,arguments)},Zh=e._AvgPool3D=function(){return(Zh=e._AvgPool3D=e.asm.AvgPool3D).apply(null,arguments)},Jh=e._AvgPool3DGrad=function(){return(Jh=e._AvgPool3DGrad=e.asm.AvgPool3DGrad).apply(null,arguments)},Ho=e._AvgPoolGrad=function(){return(Ho=e._AvgPoolGrad=e.asm.AvgPoolGrad).apply(null,arguments)},tg=e._BatchMatMul=function(){return(tg=e._BatchMatMul=e.asm.BatchMatMul).apply(null,arguments)},eg=e._Bincount=function(){return(eg=e._Bincount=e.asm.Bincount).apply(null,arguments)},zl=e._BitwiseAnd=function(){return(zl=e._BitwiseAnd=e.asm.BitwiseAnd).apply(null,arguments)},rg=e._Ceil=function(){return(rg=e._Ceil=e.asm.Ceil).apply(null,arguments)},gp=e._ClipByValue=function(){return(gp=e._ClipByValue=e.asm.ClipByValue).apply(null,arguments)},ng=e._Conv2D=function(){return(ng=e._Conv2D=e.asm.Conv2D).apply(null,arguments)},og=e._Conv2DBackpropInput=function(){return(og=e._Conv2DBackpropInput=e.asm.Conv2DBackpropInput).apply(null,arguments)},sg=e._Conv3D=function(){return(sg=e._Conv3D=e.asm.Conv3D).apply(null,arguments)},Vn=e._Conv3DBackpropFilterV2=function(){return(Vn=e._Conv3DBackpropFilterV2=e.asm.Conv3DBackpropFilterV2).apply(null,arguments)},xp=e._Conv3DBackpropInputV2=function(){return(xp=e._Conv3DBackpropInputV2=e.asm.Conv3DBackpropInputV2).apply(null,arguments)},ag=e._Cos=function(){return(ag=e._Cos=e.asm.Cos).apply(null,arguments)},ig=e._Cosh=function(){return(ig=e._Cosh=e.asm.Cosh).apply(null,arguments)},ug=e._CropAndResize=function(){return(ug=e._CropAndResize=e.asm.CropAndResize).apply(null,arguments)},pg=e._Cumprod=function(){return(pg=e._Cumprod=e.asm.Cumprod).apply(null,arguments)},Hl=e._Cumsum=function(){return(Hl=e._Cumsum=e.asm.Cumsum).apply(null,arguments)},ql=e._DenseBincount=function(){return(ql=e._DenseBincount=e.asm.DenseBincount).apply(null,arguments)},lg=e._DepthToSpace=function(){return(lg=e._DepthToSpace=e.asm.DepthToSpace).apply(null,arguments)},cg=e._DepthwiseConv2dNative=function(){return(cg=e._DepthwiseConv2dNative=e.asm.DepthwiseConv2dNative).apply(null,arguments)},Kl=e._Diag=function(){return(Kl=e._Diag=e.asm.Diag).apply(null,arguments)},jl=e._Dilation2D=function(){return(jl=e._Dilation2D=e.asm.Dilation2D).apply(null,arguments)},mg=e._Dilation2DBackpropFilter=function(){return(mg=e._Dilation2DBackpropFilter=e.asm.Dilation2DBackpropFilter).apply(null,arguments)},fg=e._Dilation2DBackpropInput=function(){return(fg=e._Dilation2DBackpropInput=e.asm.Dilation2DBackpropInput).apply(null,arguments)},dg=e._Elu=function(){return(dg=e._Elu=e.asm.Elu).apply(null,arguments)},hg=e._EluGrad=function(){return(hg=e._EluGrad=e.asm.EluGrad).apply(null,arguments)},Xl=e._Equal=function(){return(Xl=e._Equal=e.asm.Equal).apply(null,arguments)},vv=e._Erf=function(){return(vv=e._Erf=e.asm.Erf).apply(null,arguments)},gg=e._Exp=function(){return(gg=e._Exp=e.asm.Exp).apply(null,arguments)},xg=e._Expm1=function(){return(xg=e._Expm1=e.asm.Expm1).apply(null,arguments)},yg=e._FlipLeftRight=function(){return(yg=e._FlipLeftRight=e.asm.FlipLeftRight).apply(null,arguments)},bg=e._Floor=function(){return(bg=e._Floor=e.asm.Floor).apply(null,arguments)},wg=e._FloorDiv=function(){return(wg=e._FloorDiv=e.asm.FloorDiv).apply(null,arguments)},vg=e._FusedBatchNorm=function(){return(vg=e._FusedBatchNorm=e.asm.FusedBatchNorm).apply(null,arguments)},Ig=e._FusedConv2D=function(){return(Ig=e._FusedConv2D=e.asm.FusedConv2D).apply(null,arguments)},Cg=e._FusedDepthwiseConv2D=function(){return(Cg=e._FusedDepthwiseConv2D=e.asm.FusedDepthwiseConv2D).apply(null,arguments)},Sg=e._Gather=function(){return(Sg=e._Gather=e.asm.Gather).apply(null,arguments)},Tg=e._GatherNd=function(){return(Tg=e._GatherNd=e.asm.GatherNd).apply(null,arguments)},Ng=e._Greater=function(){return(Ng=e._Greater=e.asm.Greater).apply(null,arguments)},_g=e._GreaterEqual=function(){return(_g=e._GreaterEqual=e.asm.GreaterEqual).apply(null,arguments)},kg=e._IsFinite=function(){return(kg=e._IsFinite=e.asm.IsFinite).apply(null,arguments)},Eg=e._IsInf=function(){return(Eg=e._IsInf=e.asm.IsInf).apply(null,arguments)},$g=e._IsNan=function(){return($g=e._IsNan=e.asm.IsNan).apply(null,arguments)},Ag=e._LRN=function(){return(Ag=e._LRN=e.asm.LRN).apply(null,arguments)},Dg=e._LRNGrad=function(){return(Dg=e._LRNGrad=e.asm.LRNGrad).apply(null,arguments)},Rg=e._LeakyRelu=function(){return(Rg=e._LeakyRelu=e.asm.LeakyRelu).apply(null,arguments)},Fg=e._Less=function(){return(Fg=e._Less=e.asm.Less).apply(null,arguments)},Og=e._LessEqual=function(){return(Og=e._LessEqual=e.asm.LessEqual).apply(null,arguments)},Pg=e._LinSpace=function(){return(Pg=e._LinSpace=e.asm.LinSpace).apply(null,arguments)},Mg=e._Log=function(){return(Mg=e._Log=e.asm.Log).apply(null,arguments)},Lg=e._Log1p=function(){return(Lg=e._Log1p=e.asm.Log1p).apply(null,arguments)},Bg=e._LogicalAnd=function(){return(Bg=e._LogicalAnd=e.asm.LogicalAnd).apply(null,arguments)},Gg=e._LogicalNot=function(){return(Gg=e._LogicalNot=e.asm.LogicalNot).apply(null,arguments)},Vg=e._LogicalOr=function(){return(Vg=e._LogicalOr=e.asm.LogicalOr).apply(null,arguments)},Ug=e._LogicalXor=function(){return(Ug=e._LogicalXor=e.asm.LogicalXor).apply(null,arguments)},Wg=e._Max=function(){return(Wg=e._Max=e.asm.Max).apply(null,arguments)},zg=e._MaxPool=function(){return(zg=e._MaxPool=e.asm.MaxPool).apply(null,arguments)},Hg=e._MaxPool3D=function(){return(Hg=e._MaxPool3D=e.asm.MaxPool3D).apply(null,arguments)},qg=e._MaxPool3DGrad=function(){return(qg=e._MaxPool3DGrad=e.asm.MaxPool3DGrad).apply(null,arguments)},Kg=e._MaxPoolGrad=function(){return(Kg=e._MaxPoolGrad=e.asm.MaxPoolGrad).apply(null,arguments)},jg=e._MaxPoolWithArgmax=function(){return(jg=e._MaxPoolWithArgmax=e.asm.MaxPoolWithArgmax).apply(null,arguments)},Xg=e._Maximum=function(){return(Xg=e._Maximum=e.asm.Maximum).apply(null,arguments)},Yg=e._Mean=function(){return(Yg=e._Mean=e.asm.Mean).apply(null,arguments)},Qg=e._Min=function(){return(Qg=e._Min=e.asm.Min).apply(null,arguments)},Zg=e._Minimum=function(){return(Zg=e._Minimum=e.asm.Minimum).apply(null,arguments)},Jg=e._MirrorPad=function(){return(Jg=e._MirrorPad=e.asm.MirrorPad).apply(null,arguments)},tx=e._Mod=function(){return(tx=e._Mod=e.asm.Mod).apply(null,arguments)},ex=e._Multinomial=function(){return(ex=e._Multinomial=e.asm.Multinomial).apply(null,arguments)},rx=e._Multiply=function(){return(rx=e._Multiply=e.asm.Multiply).apply(null,arguments)},nx=e._Neg=function(){return(nx=e._Neg=e.asm.Neg).apply(null,arguments)},ox=e._NonMaxSuppressionV3=function(){return(ox=e._NonMaxSuppressionV3=e.asm.NonMaxSuppressionV3).apply(null,arguments)},sx=e._NonMaxSuppressionV4=function(){return(sx=e._NonMaxSuppressionV4=e.asm.NonMaxSuppressionV4).apply(null,arguments)},ax=e._NonMaxSuppressionV5=function(){return(ax=e._NonMaxSuppressionV5=e.asm.NonMaxSuppressionV5).apply(null,arguments)},ix=e._NotEqual=function(){return(ix=e._NotEqual=e.asm.NotEqual).apply(null,arguments)},ux=e._OneHot=function(){return(ux=e._OneHot=e.asm.OneHot).apply(null,arguments)},px=e._PadV2=function(){return(px=e._PadV2=e.asm.PadV2).apply(null,arguments)},lx=e._Pow=function(){return(lx=e._Pow=e.asm.Pow).apply(null,arguments)},cx=e._Prelu=function(){return(cx=e._Prelu=e.asm.Prelu).apply(null,arguments)},mx=e._Prod=function(){return(mx=e._Prod=e.asm.Prod).apply(null,arguments)},fx=e._RealDiv=function(){return(fx=e._RealDiv=e.asm.RealDiv).apply(null,arguments)},dx=e._Reciprocal=function(){return(dx=e._Reciprocal=e.asm.Reciprocal).apply(null,arguments)},hx=e._Relu=function(){return(hx=e._Relu=e.asm.Relu).apply(null,arguments)},gx=e._Relu6=function(){return(gx=e._Relu6=e.asm.Relu6).apply(null,arguments)},xx=e._ResizeBilinear=function(){return(xx=e._ResizeBilinear=e.asm.ResizeBilinear).apply(null,arguments)},yx=e._ResizeBilinearGrad=function(){return(yx=e._ResizeBilinearGrad=e.asm.ResizeBilinearGrad).apply(null,arguments)},bx=e._ResizeNearestNeighbor=function(){return(bx=e._ResizeNearestNeighbor=e.asm.ResizeNearestNeighbor).apply(null,arguments)},wx=e._ResizeNearestNeighborGrad=function(){return(wx=e._ResizeNearestNeighborGrad=e.asm.ResizeNearestNeighborGrad).apply(null,arguments)},vx=e._Reverse=function(){return(vx=e._Reverse=e.asm.Reverse).apply(null,arguments)},Ix=e._RotateWithOffset=function(){return(Ix=e._RotateWithOffset=e.asm.RotateWithOffset).apply(null,arguments)},Cx=e._Round=function(){return(Cx=e._Round=e.asm.Round).apply(null,arguments)},Sx=e._Rsqrt=function(){return(Sx=e._Rsqrt=e.asm.Rsqrt).apply(null,arguments)},Tx=e._ScatterNd=function(){return(Tx=e._ScatterNd=e.asm.ScatterNd).apply(null,arguments)},Nx=e._SearchSorted=function(){return(Nx=e._SearchSorted=e.asm.SearchSorted).apply(null,arguments)},_x=e._SelectV2=function(){return(_x=e._SelectV2=e.asm.SelectV2).apply(null,arguments)},kx=e._Selu=function(){return(kx=e._Selu=e.asm.Selu).apply(null,arguments)},Ex=e._Sigmoid=function(){return(Ex=e._Sigmoid=e.asm.Sigmoid).apply(null,arguments)},$x=e._Sign=function(){return($x=e._Sign=e.asm.Sign).apply(null,arguments)},Ax=e._Sin=function(){return(Ax=e._Sin=e.asm.Sin).apply(null,arguments)},Dx=e._Sinh=function(){return(Dx=e._Sinh=e.asm.Sinh).apply(null,arguments)},Rx=e._Softmax=function(){return(Rx=e._Softmax=e.asm.Softmax).apply(null,arguments)},Fx=e._Softplus=function(){return(Fx=e._Softplus=e.asm.Softplus).apply(null,arguments)},Ox=e._SparseFillEmptyRows=function(){return(Ox=e._SparseFillEmptyRows=e.asm.SparseFillEmptyRows).apply(null,arguments)},Px=e._SparseReshape=function(){return(Px=e._SparseReshape=e.asm.SparseReshape).apply(null,arguments)},Mx=e._SparseSegmentReduction=function(){return(Mx=e._SparseSegmentReduction=e.asm.SparseSegmentReduction).apply(null,arguments)},Lx=e._SparseToDense=function(){return(Lx=e._SparseToDense=e.asm.SparseToDense).apply(null,arguments)},Bx=e._Sqrt=function(){return(Bx=e._Sqrt=e.asm.Sqrt).apply(null,arguments)},Gx=e._Square=function(){return(Gx=e._Square=e.asm.Square).apply(null,arguments)},Vx=e._SquaredDifference=function(){return(Vx=e._SquaredDifference=e.asm.SquaredDifference).apply(null,arguments)},Ux=e._Step=function(){return(Ux=e._Step=e.asm.Step).apply(null,arguments)},Wx=e._StridedSlice=function(){return(Wx=e._StridedSlice=e.asm.StridedSlice).apply(null,arguments)},zx=e._Sub=function(){return(zx=e._Sub=e.asm.Sub).apply(null,arguments)},Hx=e._Sum=function(){return(Hx=e._Sum=e.asm.Sum).apply(null,arguments)},qx=e._Tan=function(){return(qx=e._Tan=e.asm.Tan).apply(null,arguments)},Kx=e._Tanh=function(){return(Kx=e._Tanh=e.asm.Tanh).apply(null,arguments)},jx=e._TensorScatterUpdate=function(){return(jx=e._TensorScatterUpdate=e.asm.TensorScatterUpdate).apply(null,arguments)},Xx=e._Tile=function(){return(Xx=e._Tile=e.asm.Tile).apply(null,arguments)},Yx=e._TopK=function(){return(Yx=e._TopK=e.asm.TopK).apply(null,arguments)},Qx=e._Transform=function(){return(Qx=e._Transform=e.asm.Transform).apply(null,arguments)},Zx=e._Transpose=function(){return(Zx=e._Transpose=e.asm.Transpose).apply(null,arguments)},Jx=e.__FusedMatMul=function(){return(Jx=e.__FusedMatMul=e.asm._FusedMatMul).apply(null,arguments)},ty=e._malloc=function(){return(ty=e._malloc=e.asm.malloc).apply(null,arguments)},ey=e._free=function(){return(ey=e._free=e.asm.free).apply(null,arguments)},ry=e.___errno_location=function(){return(ry=e.___errno_location=e.asm.__errno_location).apply(null,arguments)},Yl=e.stackSave=function(){return(Yl=e.stackSave=e.asm.stackSave).apply(null,arguments)},Ql=e.stackRestore=function(){return(Ql=e.stackRestore=e.asm.stackRestore).apply(null,arguments)},yp=e.stackAlloc=function(){return(yp=e.stackAlloc=e.asm.stackAlloc).apply(null,arguments)},ny=e.dynCall_iijjiiii=function(){return(ny=e.dynCall_iijjiiii=e.asm.dynCall_iijjiiii).apply(null,arguments)},oy=e.dynCall_jiji=function(){return(oy=e.dynCall_jiji=e.asm.dynCall_jiji).apply(null,arguments)};e.cwrap=Lh;var Oa;Ln=function M(){Oa||Zl(),Oa||(Ln=M)};function Zl(M){if(M=M||u,Ne>0||(Nl(),Ne>0))return;function W(){Oa||(Oa=!0,e.calledRun=!0,!H&&(Eh(),n(e),e.onRuntimeInitialized&&e.onRuntimeInitialized(),_l()))}e.setStatus?(e.setStatus("Running..."),setTimeout(function(){setTimeout(function(){e.setStatus("")},1),W()},1)):W()}if(e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.pop()();Zl();var Pa;s&&(Pa={uncaughtException:process.listeners("uncaughtException").filter(function(M){return!s.uncaughtException.indexOf(M)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(M){return!s.unhandledRejection.indexOf(M)>-1})});var Ma;if(typeof t<"u")Ma=t;else if(typeof WasmBackendModuleThreadedSimd<"u")Ma=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(Pa){var sy=Ma._dispose;Ma._dispose=function(){sy(),Pa.uncaughtException.forEach(function(M){process.removeListener("uncaughtException",M)}),Pa.unhandledRejection.forEach(function(M){process.removeListener("unhandledRejection",M)})}}return t.ready}})();typeof uh=="object"&&typeof zw=="object"?zw.exports=Ww:typeof define=="function"&&define.amd?define([],function(){return Ww}):typeof uh=="object"&&(uh.WasmBackendModule=Ww)});var qo=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},hn=class{refCount(t){return er("refCount")}incRef(t){return er("incRef")}timerAvailable(){return!0}time(t){return er("time")}read(t){return er("read")}readSync(t){return er("readSync")}readToGPU(t,e){return er("readToGPU")}numDataIds(){return er("numDataIds")}disposeData(t,e){return er("disposeData")}write(t,e,n){return er("write")}move(t,e,n,o,s){return er("move")}createTensorFromGPUData(t,e,n){return er("createTensorFromGPUData")}memory(){return er("memory")}floatPrecision(){return er("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return er("dispose")}};function er(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function $v(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,ic(r,t,e)}function CF(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,n=0;for(;e>0;)n=Math.random()*e|0,e--,ic(r,e,n),ic(t,e,n)}function Ba(r,t,e){return Math.max(r,Math.min(t,e))}function SF(r){return r%2===0?r:r+1}function ic(r,t,e){let n=r[t];r[t]=r[e],r[e]=n}function TF(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function NF(r,t){let e=Math.random();return t*e+(1-e)*r}function _F(r,t){let e=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(t[n]);e+=o*o}return e}function N(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function qt(r,t,e=""){N(Ve(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function dr(r){N(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function gt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function kF(r){return r.length===0}function cy(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function Ve(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function gn(r){return r%1===0}function EF(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function $F(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function AF(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return $v(t),t}function jo(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function DF(r,t=o=>0,e,n){return new Promise((o,s)=>{let a=0,u=()=>{if(r()){o();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}n!=null?n(u,p):setTimeout(u,p)};u()})}function RF(r,t){let e=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let o=r.slice();return o[n]=t/e,o}function Wn(r,t){let e=t.length;return r=r==null?t.map((n,o)=>o):[].concat(r),N(r.every(n=>n>=-e&&n<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),N(r.every(n=>gn(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?e+n:n)}function my(r,t){let e=[],n=[],o=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||o?null:Wn(t,r).sort(),a=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[a]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[a]==null||s[a]>u)&&r[u]===1&&(e.push(r[u]),n.push(u)),s[a]<=u&&a++}r[u]!==1&&(e.push(r[u]),n.push(u))}return{newShape:e,keptDims:n}}function fy(r,t){return uc(r,t)}function uc(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function dy(r,t){for(let e=0;e<r.length;e++){let n=r[e];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${t} being uploaded contains ${n}.`)}}function hy(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function FF(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Ga(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function gy(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function Xo(r){return typeof r=="string"||r instanceof String}function Av(r){return typeof r=="boolean"}function Dv(r){return typeof r=="number"}function zn(r){return Array.isArray(r)?zn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Dv(r)?"float32":Xo(r)?"string":Av(r)?"bool":"float32"}function Va(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Ua(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function zr(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let n=t-3;n>=0;--n)e[n]=e[n+1]*r[n+1];return e}function Rv(r,t,e,n=!1){let o=new Array;if(t.length===1){let s=t[0]*(n?2:1);for(let a=0;a<s;a++)o[a]=e[r+a]}else{let s=t[0],a=t.slice(1),u=a.reduce((p,i)=>p*i)*(n?2:1);for(let p=0;p<s;p++)o[p]=Rv(r+p*u,a,e,n)}return o}function Ko(r,t,e=!1){if(r.length===0)return t[0];let n=r.reduce((o,s)=>o*s)*(e?2:1);if(n===0)return[];if(n!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return Rv(0,r,t,e)}function OF(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function vp(r,t){let e=Wa(r,t);for(let n=0;n<e.length;n++)e[n]=1;return e}function Wa(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function PF(r,t){let e=r.reduce((n,o)=>n*o,1);if(t==null||t==="float32")return Ko(r,new Float32Array(e));if(t==="int32")return Ko(r,new Int32Array(e));if(t==="bool")return Ko(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Bt(r){r.forEach(t=>{N(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function MF(r,t,e){if(t===0)return 0;if(t===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=e[o]*r[o];return n}function LF(r,t,e){if(t===0)return[];if(t===1)return[r];let n=new Array(t);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/e[o]),r-=n[o]*e[o];return n[n.length-1]=r,n}function Yo(r){return r&&r.then&&typeof r.then=="function"}var Fv="tfjsflags",Ip=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=GF,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,n){if(this.flagRegistry[t]={evaluationFn:e,setHook:n},this.urlFlags[t]!=null){let o=this.urlFlags[t];A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${o}.`),this.set(t,o)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Yo(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);Fv in t&&t[Fv].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=UF(o,s)})}};function GF(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...n)=>(VF(t,n[0],n[1]),n.join("="))),t}function VF(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function UF(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function A(){return xy}var xy=null;function Ov(r){xy=r}var yy;function by(){if(yy==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");yy=r}return yy}function WF(){let r=by();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Cp(r,t){let e=WF();if(e.has(r))return e.get(r);{let n=t();return e.set(r,n),e.get(r)}}var Qo="Abs",za="Acos",Ha="Acosh",Hr="Add",Zo="AddN",Jo="All",ts="Any",qa="ArgMax",Ka="ArgMin",ja="Asin",Xa="Asinh",Ya="Atan",Qa="Atanh",Za="Atan2",es="AvgPool",pc="AvgPoolGrad",Ja="AvgPool3D",lc="AvgPool3DGrad",rs="BatchMatMul",ti="BatchToSpaceND",ns="Bincount",Hn="BitwiseAnd";var ei="BroadcastArgs",xn="Cast",qn="Ceil",os="ClipByValue",Sp="Complex",cc="ComplexAbs",ri="Concat",ss="Conv2D",mc="Conv2DBackpropFilter",as="Conv2DBackpropInput",is="Conv3D",Tp="Conv3DBackpropFilterV2",us="Conv3DBackpropInputV2",ni="Cos",oi="Cosh",ps="Cumprod",ls="Cumsum",cs="CropAndResize",si="DenseBincount",ms="DepthToSpace",fs="DepthwiseConv2dNative",fc="DepthwiseConv2dNativeBackpropFilter",dc="DepthwiseConv2dNativeBackpropInput",ai="Diag",ds="Dilation2D",wy="Dilation2DBackpropInput",vy="Dilation2DBackpropFilter",Iy="Draw",ii="RealDiv",hc="Einsum",ui="Elu",Np="EluGrad",pi="Erf",Kn="Equal",jn="Exp",li="ExpandDims",Xn="Expm1",gc="FFT",ci="Fill",hs="FlipLeftRight",Yn="Floor",Qn="FloorDiv",gs="FusedBatchNorm",mi="GatherV2",xs="GatherNd",Zn="Greater",Jn="GreaterEqual",yn="Identity",xc="IFFT",yc="Imag",fi="IsFinite",di="IsInf",hi="IsNan",ys="LeakyRelu",to="Less",eo="LessEqual",bs="LinSpace",ro="Log",gi="Log1p",xi="LogicalAnd",yi="LogicalNot",bi="LogicalOr",Pv="LogicalXor";var ws="LRN",_p="LRNGrad";var vs="Max",no="Maximum",Is="MaxPool",bc="MaxPoolGrad",wi="MaxPool3D",wc="MaxPool3DGrad",vi="MaxPoolWithArgmax",Cs="Mean",Ss="Min",oo="Minimum",Ts="MirrorPad",Ii="Mod",Ns="Multinomial",so="Multiply",_s="Neg",ao="NotEqual",ks="NonMaxSuppressionV3",Es="NonMaxSuppressionV4",$s="NonMaxSuppressionV5",Ci="OnesLike",As="OneHot",Si="Pack",Ds="PadV2";var Ti="Pow",Rs="Prelu",io="Prod",vc="RaggedGather",Ic="RaggedRange",Cc="RaggedTensorToTensor",Ni="Range",kp="Real",_i="Reciprocal",ki="Relu",Ei="Reshape",Fs="ResizeNearestNeighbor",Ep="ResizeNearestNeighborGrad",Os="ResizeBilinear",$p="ResizeBilinearGrad",$i="Relu6",Ps="Reverse",Ai="Round",uo="Rsqrt",Ms="ScatterNd",Ls="TensorScatterUpdate",Bs="SearchSorted",Di="Select",Ri="Selu",Gs="Slice",Fi="Sin",Oi="Sinh",Pi="Sign",po="Sigmoid",Mi="Softplus",lo="Sqrt",Vs="Sum",Li="SpaceToBatchND",Bi="SplitV",Us="Softmax",Gi="SparseFillEmptyRows",Ws="SparseReshape",Vi="SparseSegmentMean",Ui="SparseSegmentSum",zs="SparseToDense",co="SquaredDifference",Sc="Square",Wi="StaticRegexReplace",Hs="StridedSlice",zi="StringNGrams",Hi="StringSplit",qi="StringToHashBucketFast",mo="Sub",Ki="Tan",ji="Tanh",bn="Tile",qs="TopK",Ks="Transform",qr="Transpose",Xi="Unique",Yi="Unpack",Tc="UnsortedSegmentSum";var Qi="ZerosLike",js="Step",Ap="FromPixels",Xs="RotateWithOffset",fo="_FusedMatMul",ho="FusedConv2D",go="FusedDepthwiseConv2D";function wn(...r){A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(...r)}function zF(...r){A().getBool("IS_TEST")||A().getBool("PROD")||console.log(...r)}var Nc=Cp("kernelRegistry",()=>new Map),HF=Cp("gradRegistry",()=>new Map);function Zi(r,t){let e=Lv(r,t);return Nc.get(e)}function Cy(r){return HF.get(r)}function Sy(r){let t=Nc.entries(),e=[];for(;;){let{done:n,value:o}=t.next();if(n)break;let[s,a]=o,[u]=s.split("_");u===r&&e.push(a)}return e}function _c(r){let{kernelName:t,backendName:e}=r,n=Lv(t,e);Nc.has(n)&&wn(`The kernel '${t}' for backend '${e}' is already registered`),Nc.set(n,r)}function Lv(r,t){return`${t}_${r}`}var b={};At(b,{arraysEqual:()=>Ve,arraysEqualWithNull:()=>cy,assert:()=>N,assertNonNegativeIntegerDimensions:()=>Bt,assertNonNull:()=>dr,assertShapesMatch:()=>qt,bytesFromStringArray:()=>gy,bytesPerElement:()=>Ga,checkConversionForErrors:()=>dy,clamp:()=>Ba,computeStrides:()=>zr,convertBackendValuesAndArrayBuffer:()=>OF,createScalarValue:()=>ZF,createShuffledIndices:()=>AF,decodeString:()=>ru,distSquared:()=>_F,encodeString:()=>ea,fetch:()=>tO,fingerPrint64:()=>QF,flatten:()=>vn,getArrayFromDType:()=>uc,getTypedArrayFromDType:()=>fy,hasEncodingLoss:()=>FF,hexToLong:()=>Dp,indexToLoc:()=>LF,inferDtype:()=>zn,inferFromImplicitShape:()=>RF,isBoolean:()=>Av,isFunction:()=>Va,isInt:()=>gn,isNumber:()=>Dv,isPromise:()=>Yo,isScalarShape:()=>kF,isString:()=>Xo,isTypedArray:()=>be,isValidDtype:()=>hy,locToIndex:()=>MF,makeOnesTypedArray:()=>vp,makeZerosNestedTypedArray:()=>PF,makeZerosTypedArray:()=>Wa,nearestDivisor:()=>Ua,nearestLargerEven:()=>SF,now:()=>ta,parseAxisParam:()=>Wn,randUniform:()=>NF,repeatedTry:()=>DF,rightPad:()=>jo,shuffle:()=>$v,shuffleCombo:()=>CF,sizeFromShape:()=>gt,sizeToSquarishShape:()=>$F,squeezeShape:()=>my,sum:()=>TF,swap:()=>ic,tanh:()=>EF,toNestedArray:()=>Ko,toTypedArray:()=>eu});function kc(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var ky=wp(Xv());var Js=ky.default||ky;function Dp(r){return Js.fromString(r,!0,16)}var Qv=Dp("c3a5c85c97cb3127"),Zs=Dp("b492b66fbe98f273"),Fe=Dp("9ae16a3b2f90404f");function _y(r){return r.xor(r.shru(47))}function Zv(r,t,e){let n=r.slice(t,t+e);return Js.fromBytes(Array.from(n),!0,!0)}function Gt(r,t){return Zv(r,t,8)}function Yv(r,t){return Zv(r,t,4)}function he(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function xo(r,t,e=Dp("9ddfea08eb382d69")){let n=r.xor(t).mul(e);n=n.xor(n.shru(47));let o=t.xor(n).mul(e);return o=o.xor(o.shru(47)),o=o.mul(e),o}function KF(r,t,e,n,o,s){o=o.add(r),s=he(s.add(o).add(n),21);let a=o;return o=o.add(t),o=o.add(e),s=s.add(he(o,44)),[o.add(n),s.add(a)]}function $c(r,t,e,n){return KF(Gt(r,t),Gt(r,t+8),Gt(r,t+16),Gt(r,t+24),e,n)}function jF(r,t=r.length){if(t>=8){let e=Fe.add(t*2),n=Gt(r,0).add(Fe),o=Gt(r,t-8),s=he(o,37).mul(e).add(n),a=he(n,25).add(o).mul(e);return xo(s,a,e)}if(t>=4){let e=Fe.add(t*2),n=Yv(r,0);return xo(n.shl(3).add(t),Yv(r,t-4),e)}if(t>0){let e=r[0],n=r[t>>1],o=r[t-1],s=e+(n<<8),a=t+(o<<2);return _y(Fe.mul(s).xor(Qv.mul(a))).mul(Fe)}return Fe}function XF(r,t=r.length){let e=Fe.add(t*2),n=Gt(r,0).mul(Zs),o=Gt(r,8),s=Gt(r,t-8).mul(e),a=Gt(r,t-16).mul(Fe);return xo(he(n.add(o),43).add(he(s,30)).add(a),n.add(he(o.add(Fe),18)).add(s),e)}function YF(r,t=r.length){let e=Fe.add(t*2),n=Gt(r,0).mul(Fe),o=Gt(r,8),s=Gt(r,t-8).mul(e),a=Gt(r,t-16).mul(Fe),u=he(n.add(o),43).add(he(s,30)).add(a),p=xo(u,n.add(he(o.add(Fe),18)).add(s),e),i=Gt(r,16).mul(e),l=Gt(r,24),c=u.add(Gt(r,t-32)).mul(e),m=p.add(Gt(r,t-24)).mul(e);return xo(he(i.add(l),43).add(he(c,30)).add(m),i.add(he(l.add(n),18)).add(c),e)}function QF(r,t=r.length){let e=Js.fromNumber(81,!0);if(t<=32)return t<=16?jF(r,t):XF(r,t);if(t<=64)return YF(r,t);let n=e,o=e.mul(Zs).add(113),s=_y(o.mul(Fe).add(113)).mul(Fe),a=[Js.UZERO,Js.UZERO],u=[Js.UZERO,Js.UZERO];n=n.mul(Fe).add(Gt(r,0));let p=0,i=(t-1>>6)*64,l=i+(t-1&63)-63;do n=he(n.add(o).add(a[0]).add(Gt(r,p+8)),37).mul(Zs),o=he(o.add(a[1]).add(Gt(r,p+48)),42).mul(Zs),n=n.xor(u[1]),o=o.add(a[0]).add(Gt(r,p+40)),s=he(s.add(u[0]),33).mul(Zs),a=$c(r,p,a[1].mul(Zs),n.add(u[0])),u=$c(r,p+32,s.add(u[1]),o.add(Gt(r,p+16))),[s,n]=[n,s],p+=64;while(p!==i);let c=Zs.add(s.and(255).shl(1));return p=l,u[0]=u[0].add(t-1&63),a[0]=a[0].add(u[0]),u[0]=u[0].add(a[0]),n=he(n.add(o).add(a[0]).add(Gt(r,p+8)),37).mul(c),o=he(o.add(a[1]).add(Gt(r,p+48)),42).mul(c),n=n.xor(u[1].mul(9)),o=o.add(a[0].mul(9).add(Gt(r,p+40))),s=he(s.add(u[0]),33).mul(c),a=$c(r,p,a[1].mul(c),n.add(u[0])),u=$c(r,p+32,s.add(u[1]),o.add(Gt(r,p+16))),[s,n]=[n,s],xo(xo(a[0],u[0],c).add(_y(o).mul(Qv)).add(s),xo(a[1],u[1],c).add(n),c)}function ZF(r,t){return t==="string"?ea(r):eu([r],t)}function JF(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function eu(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=vn(r)),A().getBool("DEBUG")&&dy(r,t),JF(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let n=0;n<e.length;++n)Math.round(r[n])!==0&&(e[n]=1);return e}else throw new Error(`Unknown data type ${t}`)}function ta(){return A().platform.now()}function tO(r,t){return A().platform.fetch(r,t)}function ea(r,t="utf-8"){return t=t||"utf-8",A().platform.encode(r,t)}function ru(r,t="utf-8"){return t=t||"utf-8",A().platform.decode(r,t)}function be(r){return A().platform.isTypedArray!=null?A().platform.isTypedArray(r):kc(r)}function vn(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Yo(r)||r==null||be(r)&&e)t.push(r);else if(Array.isArray(r)||be(r))for(let n=0;n<r.length;++n)vn(r[n],t,e);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)vn(r[o],t,e)}return t}var Ac=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Ey)}profileKernel(t,e,n){let o,s=()=>{o=n()},a,u=ta();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let i of o)i.dataSync();a=Promise.resolve({kernelMs:ta()-u})}if(A().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let i=0;i<o.length;i++){let l=o[i];l.data().then(c=>{eO(c,l.dtype,t)})}return{kernelName:t,outputs:o,inputs:e,timeMs:a.then(i=>i.kernelMs),extraInfo:a.then(i=>i.getExtraProfileInfo!=null?i.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:n,timeMs:o,inputs:s,extraInfo:a}=t;n.forEach(u=>{Promise.all([u.data(),o,a]).then(p=>{this.logger.logKernelProfile(e,u,p[0],p[1],s,p[2])})})}};function eO(r,t,e){if(t!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${e}'`),!0}return!1}var Ey=class{logKernelProfile(t,e,n,o,s,a){let u=typeof o=="number"?jo(`${o}ms`,9):o.error,p=jo(t,25),i=e.rank,l=e.size,c=jo(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${p}	%c${u}	%c${i}D ${c}	%c${l}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function Jv(r,t,e){let n={},o={};for(let p=0;p<t.length;p++)n[t[p].id]=!0;for(let p=0;p<r.length;p++){let i=r[p],l=i.inputs;for(let c in l){let m=l[c],f=!1;for(let d=0;d<t.length;d++)if(n[m.id]){i.outputs.forEach(g=>n[g.id]=!0),f=!0,o[i.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let i=r[p],l=i.inputs;for(let c=0;c<i.outputs.length;c++)if(s[i.outputs[c].id]){for(let m in l)s[l[m].id]=!0,a[i.id]=!0;break}}let u=[];for(let p=0;p<r.length;p++){let i=r[p];if(o[i.id]&&a[i.id]){let l={};for(let m in i.inputs){let f=i.inputs[m];n[f.id]&&(l[m]=f)}let c=Object.assign({},i);c.inputs=l,c.outputs=i.outputs,u.push(c)}}return u}function tI(r,t,e,n){for(let o=t.length-1;o>=0;o--){let s=t[o],a=[];if(s.outputs.forEach(p=>{let i=r[p.id];i!=null?a.push(i):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(a);for(let p in s.inputs){if(!(p in u))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(u)}.`);let i=e(()=>u[p]());if(i.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${i.dtype}'`);let l=s.inputs[p];if(!Ve(i.shape,l.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${i.shape}', which does not match the shape of the input '${l.shape}'`);if(r[l.id]==null)r[l.id]=i;else{let c=r[l.id];r[l.id]=n(c,i),c.dispose()}}}}var eI=20,Rp=3,$y=7;function rI(r,t,e,n){let o=zr(t),s=rO(r,t,e,o),a=t.length,u=Dc(r,t,e,o,s),p=["Tensor"];return n&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(u.map(i=>"    "+i).join(`
`)),p.join(`
`)}function rO(r,t,e,n){let o=gt(t),s=n[n.length-1],a=new Array(s).fill(0),u=t.length,p=e==="complex64"?Op(r):r;if(u>1)for(let i=0;i<o/s;i++){let l=i*s;for(let c=0;c<s;c++)a[c]=Math.max(a[c],Fp(p[l+c],0,e).length)}return a}function Fp(r,t,e){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed($y))} + ${parseFloat(r[1].toFixed($y))}j`:Xo(r)?n=`'${r}'`:e==="bool"?n=nI(r):n=parseFloat(r.toFixed($y)).toString(),jo(n,t)}function nI(r){return r===0?"false":"true"}function Dc(r,t,e,n,o,s=!0){let a=e==="complex64"?2:1,u=t[0],p=t.length;if(p===0){if(e==="complex64"){let g=Op(r);return[Fp(g[0],0,e)]}return e==="bool"?[nI(r[0])]:[r[0].toString()]}if(p===1){if(u>eI){let h=Rp*a,x=Array.from(r.slice(0,h)),v=Array.from(r.slice((u-Rp)*a,u*a));return e==="complex64"&&(x=Op(x),v=Op(v)),["["+x.map((C,_)=>Fp(C,o[_],e)).join(", ")+", ..., "+v.map((C,_)=>Fp(C,o[u-Rp+_],e)).join(", ")+"]"]}return["["+(e==="complex64"?Op(r):Array.from(r)).map((h,x)=>Fp(h,o[x],e)).join(", ")+"]"]}let i=t.slice(1),l=n.slice(1),c=n[0]*a,m=[];if(u>eI){for(let g=0;g<Rp;g++){let h=g*c,x=h+c;m.push(...Dc(r.slice(h,x),i,e,l,o,!1))}m.push("...");for(let g=u-Rp;g<u;g++){let h=g*c,x=h+c;m.push(...Dc(r.slice(h,x),i,e,l,o,g===u-1))}}else for(let g=0;g<u;g++){let h=g*c,x=h+c;m.push(...Dc(r.slice(h,x),i,e,l,o,g===u-1))}let f=p===2?",":"";m[0]="["+(u>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<p;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function Op(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var hr=class{constructor(t,e,n){if(this.dtype=e,this.shape=t.slice(),this.size=gt(t),n!=null){let o=n.length;N(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||uc(e,this.size),this.strides=zr(t)}set(t,...e){e.length===0&&(e=[0]),N(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let n=this.locToIndex(e);this.values[n]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let o of t){if(o<0||o>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let n=t[t.length-1];for(let o=0;o<t.length-1;++o)n+=this.strides[o]*t[o];return this.values[n]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let n=0;n<t.length-1;++n)e+=this.strides[n]*t[n];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let n=0;n<e.length-1;++n)e[n]=Math.floor(t/this.strides[n]),t-=e[n]*this.strides[n];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return Fr().makeTensor(this.values,this.shape,this.dtype)}},Fr=null,nu=null,nO=null;function oI(r){Fr=r}function sI(r){nu=r}function aI(r){nO=r}var Rt=class{constructor(t,e,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=gt(t),this.strides=zr(t),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return nu.buffer(this.shape,this.dtype,t)}bufferSync(){return nu.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return Ko(this.shape,t,this.dtype==="complex64")}arraySync(){return Ko(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=Fr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(n=>ru(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),Fr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=Fr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>ru(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await Fr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Fr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return nu.print(this,t)}clone(){return this.throwIfDisposed(),nu.clone(this)}toString(t=!1){let e=this.dataSync();return rI(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),nu.cast(this,t)}variable(t=!0,e,n){return this.throwIfDisposed(),Fr().makeVariable(this,t,e,n)}};Object.defineProperty(Rt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function k(){return Cp("Tensor",()=>Rt)}k();var In=class extends Rt{constructor(t,e,n,o){super(t.shape,t.dtype,t.dataId,o),this.trainable=e,this.name=n}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Ve(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);Fr().disposeTensor(this),this.dataId=t.dataId,Fr().incRef(this,null)}dispose(){Fr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(In,Symbol.hasInstance,{value:r=>r instanceof Rt&&r.assign!=null&&r.assign instanceof Function});var Ay;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Ay||(Ay={}));var Dy;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Dy||(Dy={}));var Ry;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Ry||(Ry={}));var Fy;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Fy||(Fy={}));var Oy;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Oy||(Oy={}));var oO={float32:Fy,int32:Dy,bool:Ry,complex64:Oy};function Ee(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return oO[r][t]}function ra(r){return Ee(r,"int32")}function Rc(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function Fc(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function dt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Ee(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function iI(r,t){N(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function Oc(r){let t=[];return uI(r,t,new Set),t}function uI(r,t,e){if(r==null)return;if(r instanceof Rt){t.push(r);return}if(!sO(r))return;let n=r;for(let o in n){let s=n[o];e.has(s)||(e.add(s),uI(s,t,e))}}function sO(r){return Array.isArray(r)||typeof r=="object"}function Py(r){return r.kernelName!=null}var Pc=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Pp=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new Pc}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let n=t[e];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,n=1){return t in this.registryFactory?(wn(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:n},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:n}=this.initializeBackend(t);if(!(n?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Ac(this.backendInstance),!0}setupRegisteredKernels(){Sy(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Sy(t).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let n=e.factory();if(n&&!(n instanceof hn)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(a=>o<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,wn(`Initialization of backend ${t} failed`),wn(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=n,{success:!0,asyncInit:!1}}catch(n){return wn(`Initialization of backend ${t} failed`),wn(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let n=t[e],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let n=this.state.tensorInfo.get(e),o=n.backend,s=this.readSync(e),a=o.refCount(e);o.disposeData(e,!0),n.backend=t,t.move(e,s,n.shape,n.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let n=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=t}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=e(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(t,e,n){t();try{let o=n();return e(),o}catch(o){throw e(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=S.runKernel(yn,{x:t}),n={x:t},o=a=>({x:()=>{let u="float32",p={x:a},i={dtype:u};return S.runKernel(xn,p,i)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[e],o,s,{}),e}runKernel(t,e,n){if(this.backendName==null&&this.backend,!(Zi(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,n){let o=this.backend.numDataIds(),s=0;n.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-e-s-a;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${t}'`)}runKernelFunc(t){let e,n=[],o=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let p,i=Py(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Py(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=Zi(d,this.backendName);N(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),u=()=>{let v=this.backend.numDataIds();p=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let C=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,v,C);let _=C.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(o){let $=this.getTensorsForGradient(d,g,_);n=this.saveTensorsForBackwardMode($)}return _}}else{let{forwardFunc:d}=t,g=h=>{o&&(n=h.map(x=>this.keep(this.clone(x))))};u=()=>{let h=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,g));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(i,h,x),x}}let{inputs:l,attrs:c}=t,m=Py(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=u():(f=this.profiler.profileKernel(i,l,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),o&&this.addTapeNode(i,l,e,m,n,c),this.state.profiling&&this.state.activeProfile.kernels.push({name:i,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(l).map(d=>l[d]!=null?l[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(t,e,n){let o=Cy(t);if(o!=null){let s=o.inputsToSave||[],a=o.outputsToSave||[],u;o.saveAllInputs?(N(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(e).map(i=>e[i])):u=s.map(i=>e[i]);let p=n.filter((i,l)=>a[l]);return u.concat(p)}return[]}makeTensor(t,e,n,o){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=t;n==="string"&&Xo(t[0])&&(s=t.map(p=>ea(p)));let a=o.write(s,e,n),u=new Rt(e,n,a,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let p=this.state.tensorInfo.get(a),i=gy(s);this.state.numBytes+=i-p.bytes,p.bytes=i}return u}makeTensorFromDataId(t,e,n,o){n=n||"float32";let s={dataId:t,shape:e,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(t,e){let{dataId:n,shape:o,dtype:s}=t,a=new Rt(o,s,n,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==t.dtype&&(t=t.cast(o));let s=new In(t,e,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let n=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(n=t.size*Ga(t.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:n})),t instanceof In||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let n=t.size*Ga(t.dtype);this.state.numBytes-=n}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,n,o,s,a){let u={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:n,saved:s},p=Cy(t);p!=null&&(o=p.gradFunc),o!=null&&(u.gradient=i=>(i=i.map((l,c)=>{if(l==null){let m=n[c],f=Wa(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return l}),o(i.length>1?i:i[0],s,a))),this.state.activeTape.push(u)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Oc(t),n=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!n.has(a.id)&&a.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(t,e,n,o=!1){if(N(e.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));N(s instanceof Rt,()=>"The result y returned by f() must be a tensor.");let a=Jv(this.state.activeTape,e,s);if(!o&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??iO(s.shape),tI(u,a,i=>this.tidy(i),uO);let p=e.map(i=>u[i.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(i=>{for(let l of i.saved)l.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return N(Va(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{N(e.every(u=>u instanceof Rt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};e.forEach((u,p)=>{o[p]=u});let s=(u,p)=>(n=t(...e,p),N(n.value instanceof Rt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),N(Va(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),a=(u,p)=>{let i=n.gradFunc(u,p),l=Array.isArray(i)?i:[i];N(l.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),N(l.every(m=>m instanceof Rt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let c={};return l.forEach((m,f)=>{c[f]=()=>m}),c};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:o})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=ta(),n=await this.backend.time(t);return n.wallMs=ta()-e,n}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new Pc;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Pp.nextTensorId=0;Pp.nextVariableId=0;function iO(r){let t=vp(gt(r),"float32");return S.makeTensor(t,r,"float32")}function My(){let r=by();if(r._tfengine==null){let t=new Ip(r);r._tfengine=new Pp(t)}return Ov(r._tfengine.ENV),oI(()=>r._tfengine),r._tfengine}var S=My();function uO(r,t){let e={a:r,b:t};return S.runKernel(Hr,e)}function Oe(r,t){let e=r;if(be(r))return t==="string"?[]:[r.length];if(Rc(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(Fc(r))return[r.buffer.size/(t==null?4:Ga(t))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(e)||be(e)&&t!=="string";)n.push(e.length),e=e[0];return Array.isArray(r)&&A().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&lI(r,n,[]),n}function lI(r,t,e){if(e=e||[],!Array.isArray(r)&&!be(r)){N(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}N(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),N(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let n=t.slice(1);for(let o=0;o<r.length;++o)lI(r[o],n,e.concat(o))}function pI(r,t,e,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${n}' must be ${r} tensor, but got ${t} tensor`)}}function w(r,t,e,n="numeric"){if(r instanceof k())return pI(n,r.dtype,t,e),r;let o=zn(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),pI(n,o,t,e),r==null||!be(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=Oe(r,o);!be(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?eu(r,o):vn(r,[],!0);return S.makeTensor(u,s,o)}function yo(r,t,e,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>w(s,`${t}[${a}]`,e,n))}var Ly="__op";function I(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],n=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Ly;let o=(...s)=>{S.startScope(e);try{let a=n(...s);return Yo(a)&&console.error("Cannot return a Promise inside of tidy."),S.endScope(a),a}catch(a){throw S.endScope(null),a}};return Object.defineProperty(o,"name",{value:e,configurable:!0}),o}function pO(r){let t=w(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return S.runKernel(cc,e)}else{let e={x:t};return S.runKernel(Qo,e)}}var ue=I({abs_:pO});function lO(r){let e={x:w(r,"x","acos")};return S.runKernel(za,e)}var Mc=I({acos_:lO});function cO(r){let e={x:w(r,"x","acosh")};return S.runKernel(Ha,e)}var Lc=I({acosh_:cO});function mO(r,t){let e=w(r,"a","add"),n=w(t,"b","add");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(Hr,o)}var Y=I({add_:mO});function fO(r){N(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),N(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((o,s)=>w(o,`tensors${s}`,"addN")),e=t[0];t.forEach(o=>{if(o.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(o=>{if(!Ve(o.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let n=t;return S.runKernel(Zo,n)}var cI=I({addN_:fO});function dO(r,t=null,e=!1){let o={x:w(r,"x","all","bool")},s={axis:t,keepDims:e};return S.runKernel(Jo,o,s)}var Bc=I({all_:dO});function hO(r,t=null,e=!1){let o={x:w(r,"x","any","bool")},s={axis:t,keepDims:e};return S.runKernel(ts,o,s)}var Gc=I({any_:hO});function gO(r,t=0){let n={x:w(r,"x","argMax")},o={axis:t};return S.runKernel(qa,n,o)}var Vc=I({argMax_:gO});function xO(r,t=0){let n={x:w(r,"x","argMin")},o={axis:t};return S.runKernel(Ka,n,o)}var Uc=I({argMin_:xO});function yO(r){let e={x:w(r,"x","asin")};return S.runKernel(ja,e)}var Wc=I({asin_:yO});function bO(r){let e={x:w(r,"x","asinh")};return S.runKernel(Xa,e)}var zc=I({asinh_:bO});function wO(r){let e={x:w(r,"x","atan")};return S.runKernel(Ya,e)}var Hc=I({atan_:wO});function vO(r,t){let e=w(r,"a","atan2"),n=w(t,"b","atan2");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(Za,o)}var qc=I({atan2_:vO});function IO(r){let e={x:w(r,"x","atanh")};return S.runKernel(Qa,e)}var Kc=I({atanh_:IO});function CO(r,t){let e=w(r,"x","cast");if(!hy(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:e},o={dtype:t};return S.runKernel(xn,n,o)}var st=I({cast_:CO});function SO(r,t,e,n,o="NHWC",s){let a=r[3],u=[...t,a],p=fI(o);return oa(r,u,e,s,n,null,null,p)}function Gy(r,t,e,n,o,s,a="channelsLast"){let[u,p]=Mp(t),i;if(a==="channelsLast")i=[u,p,r[3],r[3]];else if(a==="channelsFirst")i=[u,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return oa(r,i,e,n,o,s,!1,a)}function TO(r,t,e,n,o,s,a="NDHWC"){let[u,p,i]=By(t),l,c;if(a==="NDHWC")c="channelsLast",l=[u,p,i,r[4],r[4]];else if(a==="NCDHW")c="channelsFirst",l=[u,p,i,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return mI(r,l,e,n,o,!1,c,s)}function oa(r,t,e,n,o,s,a=!1,u="channelsLast"){let[p,i,l,c]=[-1,-1,-1,-1];if(u==="channelsLast")[p,i,l,c]=r;else if(u==="channelsFirst")[p,c,i,l]=r;else throw new Error(`Unknown dataFormat ${u}`);let[m,f,,d]=t,[g,h]=Mp(e),[x,v]=Mp(n),C=ou(m,x),_=ou(f,v),{padInfo:$,outHeight:D,outWidth:F}=kO(o,i,l,g,h,C,_,s,u),P=a?d*c:d,L;return u==="channelsFirst"?L=[p,P,D,F]:u==="channelsLast"&&(L=[p,D,F,P]),{batchSize:p,dataFormat:u,inHeight:i,inWidth:l,inChannels:c,outHeight:D,outWidth:F,outChannels:P,padInfo:$,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:C,effectiveFilterWidth:_,dilationHeight:x,dilationWidth:v,inShape:r,outShape:L,filterShape:t}}function mI(r,t,e,n,o,s=!1,a="channelsLast",u){let[p,i,l,c,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,i,l,c,m]=r;else if(a==="channelsFirst")[p,m,i,l,c]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=t,[x,v,C]=By(e),[_,$,D]=By(n),F=ou(f,_),P=ou(d,$),L=ou(g,D),{padInfo:B,outDepth:U,outHeight:H,outWidth:tt}=EO(o,i,l,c,x,v,C,F,P,L,u),ut=s?h*m:h,lt;return a==="channelsFirst"?lt=[p,ut,U,H,tt]:a==="channelsLast"&&(lt=[p,U,H,tt,ut]),{batchSize:p,dataFormat:a,inDepth:i,inHeight:l,inWidth:c,inChannels:m,outDepth:U,outHeight:H,outWidth:tt,outChannels:ut,padInfo:B,strideDepth:x,strideHeight:v,strideWidth:C,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:F,effectiveFilterHeight:P,effectiveFilterWidth:L,dilationDepth:_,dilationHeight:$,dilationWidth:D,inShape:r,outShape:lt,filterShape:t}}function NO(r,t,e,n,o){n==null&&(n=Vy(r,t,e));let s=r[0],a=r[1],u=Lp((s-t+2*n)/e+1,o),p=Lp((a-t+2*n)/e+1,o);return[u,p]}function _O(r,t,e,n,o,s){o==null&&(o=Vy(r,t[0],n[0]));let a=[0,0,0,e];for(let u=0;u<3;u++)r[u]+2*o>=t[u]&&(a[u]=Lp((r[u]-t[u]+2*o)/n[u]+1,s));return a}function Vy(r,t,e,n=1){let o=ou(t,n);return Math.floor((r[0]*(e-1)-e+o)/2)}function Mp(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function By(r){return typeof r=="number"?[r,r,r]:r}function ou(r,t){return t<=1?r:r+(r-1)*(t-1)}function kO(r,t,e,n,o,s,a,u,p){let i,l,c;if(typeof r=="number"){i={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=NO([t,e],s,n,r,u);l=f[0],c=f[1]}else if(r==="same"){l=Math.ceil(t/n),c=Math.ceil(e/o);let m=Math.max(0,(l-1)*n+s-t),f=Math.max(0,(c-1)*o+a-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;i={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")i={top:0,bottom:0,left:0,right:0,type:"VALID"},l=Math.ceil((t-s+1)/n),c=Math.ceil((e-a+1)/o);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],g=p==="channelsLast"?r[2][1]:r[3][1];i={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},l=Lp((t-s+m+f)/n+1,u),c=Lp((e-a+d+g)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:i,outHeight:l,outWidth:c}}function EO(r,t,e,n,o,s,a,u,p,i,l){let c,m,f,d;if(r==="valid"&&(r=0),typeof r=="number"){c={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=_O([t,e,n,1],[u,p,i],1,[o,s,a],r,l);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(t/o),f=Math.ceil(e/s),d=Math.ceil(n/a);let g=(m-1)*o+u-t,h=(f-1)*s+p-e,x=(d-1)*a+i-n,v=Math.floor(g/2),C=g-v,_=Math.floor(h/2),$=h-_,D=Math.floor(x/2),F=x-D;c={top:_,bottom:$,left:D,right:F,front:v,back:C,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outDepth:m,outHeight:f,outWidth:d}}function Lp(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function na(r){let[t,e,n]=Mp(r);return t===1&&e===1&&n===1}function $e(r,t){return na(r)||na(t)}function Kr(r){return Mp(r).every(t=>t>0)}function fI(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function te(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")N(gn(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(n=>{n.forEach(o=>{N(gn(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function $O(r,t){let n={x:w(r,"x","reshape","string_or_numeric")},o={shape:t};return S.runKernel(Ei,n,o)}var R=I({reshape_:$O});function AO(r,t,e,n,o){let s=w(r,"x","avgPool","float32"),a=1;N($e(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let u=s,p=!1;s.rank===3&&(p=!0,u=R(s,[1,s.shape[0],s.shape[1],s.shape[2]])),N(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),te("avgPool",n,o);let i={x:u},l={filterSize:t,strides:e,pad:n,dimRoundingMode:o},c=S.runKernel(es,i,l);return c=st(c,s.dtype),p?R(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var su=I({avgPool_:AO});function DO(r,t,e,n,o,s="NDHWC"){let a=w(r,"x","avgPool3d","float32"),u=a,p=!1;a.rank===4&&(p=!0,u=R(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),N(u.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${u.rank}.`),N(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),N(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),te("avgPool3d",n,o);let i={x:u},l={filterSize:t,strides:e,pad:n,dimRoundingMode:o,dataFormat:s},c=S.runKernel(Ja,i,l);return c=st(c,u.dtype),p?R(c,[c.shape[1],c.shape[2],c.shape[3],c.shape[4]]):c}var dI=I({avgPool3d_:DO});function RO(r){let e={x:w(r,"x","clone","string_or_numeric")};return S.runKernel(yn,e)}var or=I({clone_:RO});function FO(r,t=0){N(r.length>=1,()=>"Pass at least one tensor to concat");let e=yo(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return or(e[0]);let n=e,o={axis:t};return S.runKernel(ri,n,o)}var Ot=I({concat_:FO});function OO(r,t,e=!1,n=!1){let o=w(r,"a","matMul"),s=w(t,"b","matMul");[o,s]=dt(o,s);let a={a:o,b:s},u={transposeA:e,transposeB:n};return S.runKernel(rs,a,u)}var It=I({matMul_:OO});function PO(r,t){let e=w(r,"a","mul"),n=w(t,"b","mul");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(so,o)}var V=I({mul_:PO});function MO(r){let e={x:w(r,"x","sigmoid","float32")};return S.runKernel(po,e)}var Cr=I({sigmoid_:MO});function LO(r,t,e){let n=w(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:t,size:e};return S.runKernel(Gs,o,s)}var yt=I({slice_:LO});function BO(r){let e={x:w(r,"x","tanh","float32")};return S.runKernel(ji,e)}var sa=I({tanh_:BO});function GO(r,t,e,n,o,s){let a=w(r,"forgetBias","basicLSTMCell"),u=w(t,"lstmKernel","basicLSTMCell"),p=w(e,"lstmBias","basicLSTMCell"),i=w(n,"data","basicLSTMCell"),l=w(o,"c","basicLSTMCell"),c=w(s,"h","basicLSTMCell"),m=Ot([i,c],1),f=It(m,u),d=Y(f,p),g=d.shape[0],h=d.shape[1]/4,x=[g,h],v=yt(d,[0,0],x),C=yt(d,[0,h],x),_=yt(d,[0,h*2],x),$=yt(d,[0,h*3],x),D=Y(V(Cr(v),sa(C)),V(l,Cr(Y(a,_)))),F=V(sa(D),Cr($));return[D,F]}var hI=I({basicLSTMCell_:GO});function VO(r,t,e){let n=w(r,"x","batchToSpaceND"),o=t.reduce((u,p)=>u*p);N(n.rank>=1+t.length,()=>`input rank is ${n.rank} but should be > than blockShape.length ${t.length}`),N(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),N(n.shape[0]%o===0,()=>`input tensor batch is ${n.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${o}`);let s={x:n},a={blockShape:t,crops:e};return S.runKernel(ti,s,a)}var au=I({batchToSpaceND_:VO});function gI(r){let t;return r.rank===0||r.rank===1?t=R(r,[1,1,1,r.size]):r.rank===2?t=R(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=R(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function UO(r,t,e,n,o,s){s==null&&(s=.001);let a=w(r,"x","batchNorm"),u=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;n!=null&&(l=w(n,"offset","batchNorm")),N(u.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),N(l==null||u.rank===l.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),N(i==null||u.rank===i.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:gI(a),scale:i,offset:l,mean:u,variance:p},f={varianceEpsilon:s},d=S.runKernel(gs,m,f);return R(d,a.shape)}var Xr=I({batchNorm_:UO});function WO(r,t,e,n,o,s){let a=w(r,"x","batchNorm"),u=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),N(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),N(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${u.rank}.`),N(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),i!=null&&N(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${i.rank}.`),l!=null&&N(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${l.rank}.`),Xr(a,u,p,l,i,s)}var xI=I({batchNorm2d_:WO});function zO(r,t,e,n,o,s){let a=w(r,"x","batchNorm"),u=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),N(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),N(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${u.rank}.`),N(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),i!=null&&N(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${i.rank}.`),l!=null&&N(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${l.rank}.`),Xr(a,u,p,l,i,s)}var yI=I({batchNorm3d_:zO});function HO(r,t,e,n,o,s){let a=w(r,"x","batchNorm"),u=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let l;return n!=null&&(l=w(n,"offset","batchNorm")),N(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),N(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${u.rank}.`),N(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),i!=null&&N(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${i.rank}.`),l!=null&&N(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${l.rank}.`),Xr(a,u,p,l,i,s)}var bI=I({batchNorm4d_:HO});function qO(r,t,e){let n=w(r,"x","bincount"),o=w(t,"weights","bincount");N(n.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${n.dtype}`),N(e>=0,()=>`size must be non-negative, but got ${e}.`),N(o.size===n.size||o.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${n.shape}, weights shape: ${o.shape}.`);let s={x:n,weights:o},a={size:e};return S.runKernel(ns,s,a)}var jc=I({bincount_:qO});function KO(r,t){let e=w(r,"x","bitwiseAnd"),n=w(t,"y","bitwiseAnd");if(!Ve(e.shape,n.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${e.shape}, y: ${n.shape}`);if(e.dtype!=="int32"||n.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${e.dtype} and type of y: ${n.dtype}`);let o={a:e,b:n};return S.runKernel(Hn,o)}var wI=I({bitwiseAnd_:KO});function jO(r,t){let e=w(r,"s0","broadcastArgs","int32"),n=w(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(n.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${n.rank}`);let o={s0:e,s1:n};return S.runKernel(ei,o)}var vI=I({broadcastArgs_:jO});function XO(r,t){let e=w(r,"broadcastTo","x"),n=e.shape;if(Bt(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let i=e.shape.slice();for(;i.length<t.length;)i.unshift(1);e=R(e,i)}let o=e.shape,s=Array.from(t);for(let i=t.length-1;i>=0;i--)if(o[i]===t[i])s[i]=1;else if(e.shape[i]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${t}].`);if(s.map((i,l)=>i>1?l:-1).filter(i=>i>=0).length===0)return or(e);let u={x:e},p={reps:s};return S.runKernel(bn,u,p)}var Yr=I({broadcastTo_:XO});function xt(r,t="float32",e){return t=t||"float32",Bt(r),new hr(r,t,e)}function YO(r){let e={x:w(r,"x","ceil","float32")};return S.runKernel(qn,e)}var Xc=I({ceil_:YO});function Qr(r,t,e){Bt(r),e=e||zn(t);let n={shape:r,value:t,dtype:e};return S.runKernel(ci,{},n)}function QO(r,t,e){let n=w(r,"x","clipByValue");if(N(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Qr(n.shape,t,n.dtype);let o={x:n},s={clipValueMin:t,clipValueMax:e};return S.runKernel(os,o,s)}var Yc=I({clipByValue_:QO});function ZO(r,t){let e=w(r,"real","complex"),n=w(t,"imag","complex");qt(e.shape,n.shape,`real and imag shapes, ${e.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:e,imag:n};return S.runKernel(Sp,o)}var Ue=I({complex_:ZO});function JO(r){return Ot(r,0)}var II=I({concat1d_:JO});function tP(r,t){return Ot(r,t)}var CI=I({concat2d_:tP});function eP(r,t){return Ot(r,t)}var SI=I({concat3d_:eP});function rP(r,t){return Ot(r,t)}var TI=I({concat4d_:rP});function nP(r,t,e,n,o="NHWC",s=[1,1],a){let u=w(r,"x","conv2d","float32"),p=w(t,"filter","conv2d","float32"),i=u,l=!1;u.rank===3&&(l=!0,i=R(u,[1,u.shape[0],u.shape[1],u.shape[2]])),N(i.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${i.rank}.`),N(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),te("conv2d",n,a);let c=o==="NHWC"?i.shape[3]:i.shape[1];N(c===p.shape[2],()=>`Error in conv2d: depth of input (${c}) must match input depth for filter ${p.shape[2]}.`),N($e(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),N(Kr(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),N(Kr(e),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:i,filter:p},f={strides:e,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=S.runKernel(ss,m,f);return l?R(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Zr=I({conv2d_:nP});function oP(r,t,e,n,o="NWC",s=1,a){let u=w(r,"x","conv1d"),p=w(t,"filter","conv1d"),i=u,l=!1;u.rank===2&&(l=!0,i=R(u,[1,u.shape[0],u.shape[1]])),N(i.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${i.rank}.`),N(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),te("conv1d",n,a),N(i.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${i.shape[2]}) must match input depth for filter ${p.shape[1]}.`),N($e(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),N(Kr(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),N(Kr(e),()=>"Error in conv1D: Stride should be larger than 0."),N(o==="NWC",()=>`Error in conv1d: got dataFormat of ${o} but only NWC is currently supported.`);let c=R(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=R(i,[i.shape[0],1,i.shape[1],i.shape[2]]),h=Zr(m,c,[1,e],n,"NHWC",[1,s],a);return l?R(h,[h.shape[2],h.shape[3]]):R(h,[h.shape[0],h.shape[2],h.shape[3]])}var Qc=I({conv1d_:oP});function sP(r,t,e,n,o,s="NHWC",a){N(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let u=r,p=t,i=!1;t.rank===3&&(i=!0,p=R(t,[1,t.shape[0],t.shape[1],t.shape[2]]),u=[1,r[0],r[1],r[2]]),N(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),N(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),N(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let l=s==="NHWC"?u[3]:u[1],c=s==="NHWC"?p.shape[3]:p.shape[1];N(l===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${l}) must match input depth for filter ${e.shape[2]}.`),N(c===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${c}) must match output depth for filter ${e.shape[3]}.`),te("conv2dDerInput",o,a);let m={dy:p,filter:e},f={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,inputShape:u},d=S.runKernel(as,m,f);return i?R(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Zc=I({conv2DBackpropInput_:sP});function aP(r,t,e,n,o,s){let a=w(r,"x","conv2dTranspose"),u=w(t,"filter","conv2dTranspose");return Zc(e,a,u,n,o,"NHWC",s)}var Jc=I({conv2dTranspose_:aP});function iP(r,t,e,n,o="NDHWC",s=[1,1,1]){let a=w(r,"x","conv3d"),u=w(t,"filter","conv3d"),p=a,i=!1;a.rank===4&&(i=!0,p=R(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),N(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),N(u.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${u.rank}.`),N(p.shape[4]===u.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${u.shape[3]}.`),N($e(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),N(o==="NDHWC",()=>`Error in conv3d: got dataFormat of ${o} but only NDHWC is currently supported.`),N(Kr(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),N(Kr(e),()=>"Error in conv3D: Strides should be larger than 0.");let l={x:p,filter:u},c={strides:e,pad:n,dataFormat:o,dilations:s},m=S.runKernel(is,l,c);return i?R(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var NI=I({conv3d_:iP});function uP(r,t,e,n,o){N(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,u=!1;t.rank===4&&(u=!0,a=R(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],i=a.shape[4];N(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),N(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),N(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),N(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),N(i===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${i}) must match output depth for filter ${e.shape[4]}.`);let l={dy:a,filter:e},c={pad:o,strides:n,inputShape:s},m=S.runKernel(us,l,c);return u?R(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var _I=I({conv3DBackpropInput_:uP});function pP(r,t,e,n,o){let s=w(r,"x","conv3dTranspose"),a=w(t,"filter","conv3dTranspose");return _I(e,s,a,n,o)}var kI=I({conv3dTranspose_:pP});function lP(r){let e={x:w(r,"x","cos","float32")};return S.runKernel(ni,e)}var tm=I({cos_:lP});function cP(r){let e={x:w(r,"x","cosh","float32")};return S.runKernel(oi,e)}var em=I({cosh_:cP});function mP(r,t=0,e=!1,n=!1){let s={x:w(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:n};return S.runKernel(ps,s,a)}var rm=I({cumprod_:mP});function fP(r,t=0,e=!1,n=!1){let s={x:w(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:n};return S.runKernel(ls,s,a)}var nm=I({cumsum_:fP});function dP(r,t,e,n=!1){let o=w(r,"x","denseBincount"),s=w(t,"weights","denseBincount");N(o.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${o.dtype}`),N(o.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${o.rank}.`),N(e>=0,()=>`size must be non-negative, but got ${e}.`),N(s.size===o.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${o.shape}, weights shape: ${s.shape}.`);let a={x:o,weights:s},u={size:e,binaryOutput:n};return S.runKernel(si,a,u)}var EI=I({denseBincount_:dP});function hP(r,t,e="NHWC"){let n=w(r,"x","depthToSpace","float32"),o=e==="NHWC"?n.shape[1]:n.shape[2],s=e==="NHWC"?n.shape[2]:n.shape[3],a=e==="NHWC"?n.shape[3]:n.shape[1];N(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),N(o*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${o} and ${t}  for depthToSpace with input shape
    ${n.shape}`),N(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${n.shape}`),N(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${n.shape}`);let u={x:n},p={blockSize:t,dataFormat:e};return S.runKernel(ms,u,p)}var om=I({depthToSpace_:hP});function gP(r,t,e,n,o="NHWC",s=[1,1],a){let u=w(r,"x","depthwiseConv2d","float32"),p=w(t,"filter","depthwiseConv2d","float32"),i=u,l=!1;u.rank===3&&(l=!0,i=R(u,[1,u.shape[0],u.shape[1],u.shape[2]])),N(i.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${i.rank}.`),N(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let c=o==="NHWC"?i.shape[3]:i.shape[1];N(c===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${c}) must match the inChannels dimension in filter ${p.shape[2]}.`),te("depthwiseConv2d",n,a);let m={x:i,filter:p},f={strides:e,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=S.runKernel(fs,m,f);return l?R(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var bo=I({depthwiseConv2d_:gP});function xP(r){let e={x:w(r,"x","diag")};return S.runKernel(ai,e)}var $I=I({diag_:xP});function yP(r,t,e,n,o=[1,1],s="NHWC"){let a=w(r,"x","dilation2d"),u=w(t,"filter","dilation2d");N(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),N(u.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${u.rank}.`),N(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,i=!1;a.rank===3&&(p=R(a,[1,a.shape[0],a.shape[1],a.shape[2]]),i=!0),N(p.shape[3]===u.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${p.shape[3]} vs ${u.shape[2]}`);let l={x:p,filter:u},c={strides:e,pad:n,dilations:o},m=S.runKernel(ds,l,c);return i?R(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var sm=I({dilation2d_:yP});function bP(r,t){let e=w(r,"a","floorDiv"),n=w(t,"b","floorDiv");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(Qn,o)}var iu=I({floorDiv_:bP});function wP(r,t){let e=w(r,"a","div"),n=w(t,"b","div");if([e,n]=dt(e,n),e.dtype==="int32"&&n.dtype==="int32")return iu(e,n);let o={a:e,b:n},s={};return S.runKernel(ii,o,s)}var bt=I({div_:wP});var Sr={};At(Sr,{assertAndGetBroadcastShape:()=>Nt,getBroadcastDims:()=>AI,getReductionAxes:()=>am});function AI(r,t){let e=r.length,n=[];for(let o=0;o<e;o++){let s=e-1-o,a=r[s]||1;(t[t.length-1-o]||1)>1&&a===1&&n.unshift(s)}return n}function am(r,t){let e=[];for(let n=0;n<t.length;n++){let o=r[r.length-n-1],s=t.length-n-1,a=t[s];(o==null||o===1&&a>1)&&e.unshift(s)}return e}function Nt(r,t){let e=Math.max(r.length,t.length),n=new Array(e);for(let o=0;o<e;o++){let s=r[r.length-o-1];s==null&&(s=1);let a=t[t.length-o-1];if(a==null&&(a=1),s===1)n[e-o-1]=a;else if(a===1)n[e-o-1]=s;else if(s!==a){let u=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(u)}else n[e-o-1]=s}return n}function vP(r,t){let e=w(r,"a","equal","string_or_numeric"),n=w(t,"b","equal","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(Kn,o)}var uu=I({equal_:vP});function IP(r,t,e){let n=w(t,"a","where"),o=w(e,"b","where"),s=w(r,"condition","where","bool"),a=Nt(Nt(s.shape,n.shape),o.shape),u=Yr(s,a),p=Yr(n,a),i=Yr(o,a),l={condition:u,t:p,e:i};return S.runKernel(Di,l)}var We=I({where_:IP});function CP(r){let e={x:w(r,"x","zerosLike")};return S.runKernel(Qi,e)}var ee=I({zerosLike_:CP});function SP(r,t){let e=w(r,"a","div"),n=w(t,"b","div");[e,n]=dt(e,n);let o=bt(e,n),s=ee(o),a=uu(n,s);return We(a,s,o)}var im=I({divNoNan_:SP});function TP(r,t){let e=w(r,"t1","dot"),n=w(t,"t2","dot");N((e.rank===1||e.rank===2)&&(n.rank===1||n.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${n.rank}.`);let o=e.rank===1?e.size:e.shape[1],s=n.rank===1?n.size:n.shape[0];if(N(o===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${o} and ${s}.`),e.rank===1&&n.rank===1){let a=R(e,[1,-1]),u=R(n,[-1,1]),p=It(a,u);return R(p,[])}else if(e.rank===1&&n.rank===2){let a=R(e,[1,-1]),u=R(n,[n.shape[0],n.shape[1]]),p=It(a,u);return R(p,[p.size])}else if(e.rank===2&&n.rank===1){let a=R(n,[-1,1]),u=It(e,a);return R(u,[u.size])}else{let a=R(n,[n.shape[0],n.shape[1]]);return It(e,a)}}var um=I({dot_:TP});function NP(r,...t){let e=t.map((o,s)=>w(o,`tensors${s}`,"einsum")),n={equation:r};return S.runKernel(hc,e,n)}var wo=I({einsum_:NP});function _P(r){let e={x:w(r,"x","elu","float32")};return S.runKernel(ui,e)}var pu=I({elu_:_P});function kP(r,t){let e=w(r,"x","ensureShape","string_or_numeric");if(!cy(e.shape,t))throw new Error(`EnsureShape: Shape of tensor ${e.shape} is not compatible with expected shape ${t}`);return r}var DI=I({ensureShape_:kP});function EP(r){let t=w(r,"x","erf");N(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=st(t,"float32"));let e={x:t};return S.runKernel(pi,e)}var pm=I({erf_:EP});function Uy(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function RI(r,t,e){let n=r.length+t.length,o=[],s=0,a=0;for(let u=0;u<n;u++)e.indexOf(u)===-1?o.push(r[s++]):o.push(t[a++]);return o}function $P(r,t){let e=[],n=r.length;for(let s=0;s<n;s++)t.indexOf(s)===-1&&e.push(r[s]);let o=t.map(s=>r[s]);return[e,o]}function Cn(r,t){let e=t.map(n=>1);return RI(r,e,t)}function AP(r,t,e){N(Uy(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function DP(r,t){if(Uy(r,t))return null;let e=[];for(let n=0;n<t;++n)r.indexOf(n)===-1&&e.push(n);return r.forEach(n=>e.push(n)),e}function RP(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function FP(r,t){let e=[];for(let n=t-r;n<t;++n)e.push(n);return e}function PP(r,t=null,e=!1){let o={x:w(r,"x","max")},s={reductionIndices:t,keepDims:e};return S.runKernel(vs,o,s)}var Tr=I({max_:PP});function MP(r,t=null,e=!1){let o={x:w(r,"x","min")},s={axis:t,keepDims:e};return S.runKernel(Ss,o,s)}var aa=I({min_:MP});function LP(r,t){let e=w(r,"base","pow"),n=w(t,"exp","pow");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(Ti,o)}var Or=I({pow_:LP});function Pe(r,t,e,n){if(n==null)n=zn(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Fc(r)||Rc(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return S.backend.createTensorFromGPUData(r,t||e,n)}if(!be(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Bt(t);let o=gt(t),s=gt(e);N(o===s,()=>`Based on the provided shape, [${t}], the tensor should have ${o} values but has ${s}`);for(let a=0;a<e.length;++a){let u=e[a],p=a===e.length-1?u!==gt(t.slice(a)):!0;N(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!be(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=n!=="string"?eu(r,n):vn(r,[],!0),S.makeTensor(r,t,n)}function rt(r,t){if((be(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&be(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Pe(r,[],[],t)}function BP(r){let e={x:w(r,"x","sqrt","float32")};return S.runKernel(lo,e)}var Ae=I({sqrt_:BP});function GP(r){let t=w(r,"x","square"),e={};return S.runKernel("Square",{x:t},e)}var pe=I({square_:GP});function VP(r,t=null,e=!1){let n=w(r,"x","sum");n.dtype==="bool"&&(n=st(n,"int32"));let o={x:n},s={axis:t,keepDims:e};return S.runKernel(Vs,o,s)}var St=I({sum_:VP});function UP(r,t="euclidean",e=null,n=!1){r=w(r,"x","norm");let o=FI(r,t,e),s=o.shape;if(n){let a=Wn(e,r.shape);s=Cn(o.shape,a)}return R(o,s)}function FI(r,t,e=null){if(r.rank===0)return ue(r);if(r.rank!==1&&e===null)return FI(R(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return St(ue(r),e);if(t===1/0)return Tr(ue(r),e);if(t===-1/0)return aa(ue(r),e);if(t==="euclidean"||t===2)return Ae(St(Or(ue(r),rt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Tr(St(ue(r),e[0]),e[1]-1);if(t===1/0)return Tr(St(ue(r),e[1]),e[0]);if(t===-1/0)return aa(St(ue(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Ae(St(pe(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Sn=I({norm_:UP});function WP(r,t=null,e=!1){return Sn(r,"euclidean",t,e)}var lm=I({euclideanNorm_:WP});function zP(r){let e={x:w(r,"x","exp")};return S.runKernel(jn,e)}var sr=I({exp_:zP});function HP(r,t=0){let e=w(r,"x","expandDims","string_or_numeric");N(t<=e.rank,()=>"Axis must be <= rank of the tensor");let n={input:e},o={dim:t};return S.runKernel(li,n,o)}var gr=I({expandDims_:HP});function qP(r){let e={x:w(r,"x","expm1")};return S.runKernel(Xn,e)}var cm=I({expm1_:qP});function KP(r,t){let e=w(r,"x","tile","string_or_numeric");N(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let n={x:e},o={reps:t};return S.runKernel(bn,n,o)}var Jr=I({tile_:KP});function jP(r,t,e,n="float32"){t==null&&(t=r);let o=xt([r,t],n),s=r<=t?r:t;for(let u=0;u<s;++u)o.set(1,u,u);let a=R(o.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return Jr(gr(a,0),[e[0],1,1]);if(e.length===2)return Jr(gr(gr(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return Jr(gr(gr(gr(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var mm=I({eye_:jP});function XP(r){let e={x:w(r,"x","floor","float32")};return S.runKernel(Yn,e)}var lu=I({floor_:XP});function YP(r,t,e=0,n=0){let o=w(r,"x","gather"),s=w(t,"indices","gather","int32"),a={x:o,indices:s},u={axis:e,batchDims:n};return S.runKernel(mi,a,u)}var cu=I({gather_:YP});function QP(r,t){let e=w(r,"a","greater","string_or_numeric"),n=w(t,"b","greater","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(Zn,o)}var Tn=I({greater_:QP});function ZP(r,t){let e=w(r,"a","greaterEqual","string_or_numeric"),n=w(t,"b","greaterEqual","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(Jn,o)}var mu=I({greaterEqual_:ZP});function JP(r){let e={input:w(r,"input","imag")};return S.runKernel(yc,e)}var vo=I({imag_:JP});function tM(r){let e={x:w(r,"x","isFinite")};return S.runKernel(fi,e)}var fm=I({isFinite_:tM});function eM(r){let e={x:w(r,"x","isInf")};return S.runKernel(di,e)}var dm=I({isInf_:eM});function rM(r){let e={x:w(r,"x","isNaN")};return S.runKernel(hi,e)}var hm=I({isNaN_:rM});function nM(r,t=.2){let n={x:w(r,"x","leakyRelu")},o={alpha:t};return S.runKernel(ys,n,o)}var fu=I({leakyRelu_:nM});function oM(r,t){let e=w(r,"a","less","string_or_numeric"),n=w(t,"b","less","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(to,o)}var ia=I({less_:oM});function sM(r,t){let e=w(r,"a","lessEqual","string_or_numeric"),n=w(t,"b","lessEqual","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(eo,o)}var Io=I({lessEqual_:sM});function OI(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let n={start:r,stop:t,num:e};return S.runKernel(bs,{},n)}function aM(r,t=5,e=1,n=1,o=.5){let s=w(r,"x","localResponseNormalization");N(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),N(gn(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,u=!1;s.rank===3&&(u=!0,a=R(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},i={depthRadius:t,bias:e,alpha:n,beta:o},l=S.runKernel(ws,p,i);return u?R(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var gm=I({localResponseNormalization_:aM});function iM(r){let e={x:w(r,"x","log","float32")};return S.runKernel(ro,e)}var Pr=I({log_:iM});function uM(r){let e={x:w(r,"x","log1p")};return S.runKernel(gi,e)}var du=I({log1p_:uM});function Wy(r,t){N(Va(r),()=>"The f passed in variableGrads(f) must be a function"),N(t==null||Array.isArray(t)&&t.every(i=>i instanceof In),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let i in S.registeredVariables)t.push(S.registeredVariables[i])}let n=e?t.filter(i=>!i.trainable):null,o=t.length;t=t.filter(i=>i.trainable),N(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:a,grads:u}=S.gradients(r,t,null,s);N(u.some(i=>i!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),N(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let p={};return t.forEach((i,l)=>{u[l]!=null&&(p[i.name]=u[l])}),n?.forEach(i=>p[i.name]=null),{value:a,grads:p}}function Me(r){return S.customGrad(r)}function pM(r){let e={x:w(r,"x","neg")};return S.runKernel(_s,e)}var me=I({neg_:pM});function lM(r){let e={x:w(r,"x","softplus")};return S.runKernel(Mi,e)}var hu=I({softplus_:lM});function cM(r){let t=w(r,"x","logSigmoid");return Me(n=>({value:me(hu(me(n))),gradFunc:a=>V(a,Cr(me(n)))}))(t)}var xm=I({logSigmoid_:cM});function mM(r,t){let e=w(r,"a","sub"),n=w(t,"b","sub");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(mo,o)}var et=I({sub_:mM});function fM(r,t=-1){let e=w(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Me((o,s)=>{let u=Tr(o,t,!0),p=et(o,u),i=et(st(p,"float32"),Pr(St(sr(p),t,!0)));return s([i]),{value:i,gradFunc:(c,m)=>{let[f]=m,d=!0,g=sr(f);return et(c,V(St(c,t,d),g))}}})(e)}var ym=I({logSoftmax_:fM});function dM(r,t=null,e=!1){let n=w(r,"x","logSumExp"),o=Wn(t,n.shape),s=Tr(n,o,!0),a=et(n,s),u=sr(a),p=St(u,o),i=Pr(p),l=Y(R(s,i.shape),i);if(e){let c=Cn(l.shape,o);return R(l,c)}return l}var gu=I({logSumExp_:dM});function hM(r,t){let e=w(r,"a","logicalAnd","bool"),n=w(t,"b","logicalAnd","bool");Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(xi,o)}var Nn=I({logicalAnd_:hM});function gM(r){let e={x:w(r,"x","logicalNot","bool")};return S.runKernel(yi,e)}var xu=I({logicalNot_:gM});function xM(r,t){let e=w(r,"a","logicalOr","bool"),n=w(t,"b","logicalOr","bool");Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(bi,o)}var yu=I({logicalOr_:xM});function yM(r,t){let e=w(r,"a","logicalXor","bool"),n=w(t,"b","logicalXor","bool");return Nt(e.shape,n.shape),Nn(yu(r,t),xu(Nn(r,t)))}var bm=I({logicalXor_:yM});var wm=2147483648;function bM(r,t,e="left"){let n=w(r,"sortedSequence","searchSorted"),o=w(t,"values","searchSorted"),s=n.shape[n.shape.length-1],a=o.shape[o.shape.length-1],u=R(n,[-1,s]),p=R(o,[-1,a]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(gt(p.shape)>=wm)throw new Error(`values tensor size must less than ${wm}`);if(u.shape[1]>=wm)throw new Error(`trailing dim_size must less than ${wm} for int32 output type, was ${u.shape[1]}`);let i={sortedSequence:u,values:p},l={side:e};return S.runKernel(Bs,i,l)}var Bp=I({searchSorted_:bM});function PI(r,t){return Bp(r,t,"left")}function wM(r,t,e,n,o){let s=w(r,"x","maxPool"),a=1,u=s,p=!1;s.rank===3&&(p=!0,u=R(s,[1,s.shape[0],s.shape[1],s.shape[2]])),N(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),N($e(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),te("maxPool",n,o);let i={x:u},l={filterSize:t,strides:e,pad:n,dimRoundingMode:o},c=S.runKernel(Is,i,l);return p?R(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var bu=I({maxPool_:wM});function vM(r,t=[1,1,1],e,n,o,s="NDHWC"){let a=w(r,"x","maxPool3d"),u=a,p=!1;a.rank===4&&(p=!0,u=R(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),N(u.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${u.rank}.`),N(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),te("maxPool3d",n,o);let i={x:u},l={filterSize:t,strides:e,pad:n,dimRoundingMode:o,dataFormat:s},c=S.runKernel(wi,i,l);return p?R(c,[c.shape[1],c.shape[2],c.shape[3],c.shape[4]]):c}var MI=I({maxPool3d_:vM});function IM(r,t,e,n,o=!1){let a={x:w(r,"x","maxPoolWithArgmax")},u={filterSize:t,strides:e,pad:n,includeBatchInIndex:o},p=S.runKernel(vi,a,u);return{result:p[0],indexes:p[1]}}var LI=I({maxPoolWithArgmax_:IM});function CM(r,t){let e=w(r,"a","maximum"),n=w(t,"b","maximum");[e,n]=dt(e,n),e.dtype==="bool"&&(e=st(e,"int32"),n=st(n,"int32")),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(no,o)}var wu=I({maximum_:CM});function SM(r,t=null,e=!1){let o={x:w(r,"x","mean")},s={axis:t,keepDims:e};return S.runKernel(Cs,o,s)}var _n=I({mean_:SM});function Nr(r,t="float32"){if(Bt(r),t==="complex64"){let n=Nr(r,"float32"),o=Nr(r,"float32");return Ue(n,o)}let e=Wa(gt(r),t);return S.makeTensor(e,r,t)}function tn(r,t="float32"){if(Bt(r),t==="complex64"){let n=tn(r,"float32"),o=Nr(r,"float32");return Ue(n,o)}let e=vp(gt(r),t);return S.makeTensor(e,r,t)}function BI(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let n=w(r,"x","meshgrid",r instanceof Rt?r.dtype:"float32");if(t===void 0)return[n];let o=w(t,"y","meshgrid",t instanceof Rt?t.dtype:"float32"),s=gt(n.shape),a=gt(o.shape);return e==="xy"?(n=R(n,[1,-1]),o=R(o,[-1,1]),[It(tn([a,1],n.dtype),n),It(o,tn([1,s],o.dtype))]):(n=R(n,[-1,1]),o=R(o,[1,-1]),[It(n,tn([1,a],n.dtype)),It(tn([s,1],o.dtype),o)])}function TM(r,t){let e=w(r,"a","minimum"),n=w(t,"b","minimum");[e,n]=dt(e,n),e.dtype==="bool"&&(e=st(e,"int32"),n=st(n,"int32")),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(oo,o)}var kn=I({minimum_:TM});function NM(r,t,e){N(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let n=w(r,"x","mirrorPad");if(n.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");N(t.length===n.rank,()=>`Padding doesn't match input. Must be ${n.rank}. Got ${t.length}.`);let o=e==="reflect"?1:0;for(let u=0;u<n.rank;u++)N(t[u].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),N(t[u][0]>=0&&t[u][0]<=n.shape[u]-o&&t[u][1]>=0&&t[u][1]<=n.shape[u]-o,()=>`Padding in dimension ${u} cannot be greater than or equal to ${n.shape[u]-o} or less than 0 for input of shape ${n.shape}`);let s={paddings:t,mode:e},a={x:n};return S.runKernel(Ts,a,s)}var vm=I({mirrorPad_:NM});function _M(r,t){let e=w(r,"a","mod"),n=w(t,"b","mod");[e,n]=dt(e,n);let o={a:e,b:n};return S.runKernel(Ii,o)}var Im=I({mod_:_M});function kM(r,t=null,e=!1){r=w(r,"x","moments");let n=Wn(t,r.shape),o=_n(r,n,e),s=o.shape;e||(s=Cn(o.shape,n));let a=pe(et(st(r,"float32"),R(o,s))),u=_n(a,n,e);return{mean:o,variance:u}}var GI=I({moments_:kM});function EM(r,t,e,n){let o=w(t,"data","multiRNNCell"),s=yo(e,"c","multiRNNCell"),a=yo(n,"h","multiRNNCell"),u=o,p=[];for(let c=0;c<r.length;c++){let m=r[c](u,s[c],a[c]);p.push(m[0]),p.push(m[1]),u=m[1]}let i=[],l=[];for(let c=0;c<p.length;c+=2)i.push(p[c]),l.push(p[c+1]);return[i,l]}var VI=I({multiRNNCell_:EM});function $M(r,t,e,n=!1){let o=w(r,"logits","multinomial"),s=o.size,a=o.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?R(o,[1,-1]):o},i={numSamples:t,seed:e,normalized:n},l=S.runKernel(Ns,p,i);return a===1?R(l,[l.size]):l}var UI=I({multinomial_:$M});function AM(r,t){let e=w(r,"a","notEqual","string_or_numeric"),n=w(t,"b","notEqual","string_or_numeric");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n};return S.runKernel(ao,o)}var vu=I({notEqual_:AM});function DM(r,t,e=1,n=0,o="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:w(r,"indices","oneHot","int32")},u={dtype:o,depth:t,onValue:e,offValue:n};return S.runKernel(As,a,u)}var ua=I({oneHot_:DM});function RM(r){let e={x:w(r,"x","onesLike")};return S.runKernel(Ci,e)}var Cm=I({onesLike_:RM});function FM(r,t){let e=w(r,"v1","outerProduct"),n=w(t,"v2","outerProduct");N(e.rank===1&&n.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${n.rank}.`);let o=R(e,[-1,1]),s=R(n,[1,-1]);return It(o,s)}var WI=I({outerProduct_:FM});function OM(r,t,e=0){let n=w(r,"x","pad");if(n.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let o={paddings:t,constantValue:e},s={x:n};return S.runKernel(Ds,s,o)}var _r=I({pad_:OM});function PM(r,t,e=0){return N(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),_r(r,[t],e)}var zI=I({pad1d_:PM});function MM(r,t,e=0){return N(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_r(r,t,e)}var HI=I({pad2d_:MM});function LM(r,t,e=0){return N(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_r(r,t,e)}var qI=I({pad3d_:LM});function BM(r,t,e=0){return N(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_r(r,t,e)}var KI=I({pad4d_:BM});function GM(r,t,e){let n=w(r,"x","spaceToBatchND");N(n.rank>=1+t.length,()=>`input rank ${n.rank} should be > than [blockShape] ${t.length}`),N(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),N(n.shape.reduce((a,u,p)=>p>0&&p<=t.length?a&&(u+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${n.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let o={x:n},s={blockShape:t,paddings:e};return S.runKernel(Li,o,s)}var Iu=I({spaceToBatchND_:GM});function VM(r,t,e,n,o,s,a){o==null&&(o=[1,1]),s==null&&(s=1),n===0&&(n="valid");let u=w(r,"x","maxPool"),p=u,i=!1;u.rank===3&&(i=!0,p=R(u,[1,u.shape[0],u.shape[1],u.shape[2]])),N($e(s,o),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${o}'`);let l=Gy(p.shape,t,s,o,n),c=[l.dilationHeight,l.dilationWidth],m;n==="same"?m=WM([l.filterHeight,l.filterWidth],c):m=[[0,0],[0,0]];let f=c[0]===1&&c[1]===1,[d,g]=UM([l.inHeight,l.inWidth],c,m),h=f?n:"valid",x=f?p:Iu(p,c,d),C=(e==="avg"?()=>su(x,t,s,h,a):()=>bu(x,t,s,h,a))(),_=f?C:au(C,c,g);return i?R(_,[_.shape[1],_.shape[2],_.shape[3]]):_}function UM(r,t,e){let n=e.map(l=>l[0]),o=e.map(l=>l[1]),s=r.concat(n,o),a=t.map((l,c)=>(l-s[c]%l)%l),u=o.map((l,c)=>l+a[c]),p=t.map((l,c)=>[n[c],u[c]]),i=t.map((l,c)=>[0,a[c]]);return[p,i]}function WM(r,t){let n=r.map((a,u)=>a+(a-1)*(t[u]-1)).map(a=>a-1),o=n.map(a=>Math.floor(a/2)),s=n.map((a,u)=>a-o[u]);return n.map((a,u)=>[o[u],s[u]])}var Sm=I({pool_:VM});function zM(r,t){let e=w(r,"x","prelu"),n=w(t,"alpha","prelu"),o={x:e,alpha:n};return S.runKernel(Rs,o)}var Cu=I({prelu_:zM});function Tm(r,t=!1){console.log(r.toString(t))}function HM(r,t=null,e=!1){let n=w(r,"x","prod");n.dtype==="bool"&&(n=st(n,"int32"));let o={x:n},s={axis:t,keepDims:e};return S.runKernel(io,o,s)}var Nm=I({prod_:HM});function qM(r,t,e,n){let o=r.map((l,c)=>w(l,`tensors${c}`,"raggedGather","int32")),s=w(t,"paramsDenseValues","raggedGather"),a=w(e,"indices","raggedGather","int32"),u={paramsNestedSplits:o,paramsDenseValues:s,indices:a},p={outputRaggedRank:n},i=S.runKernel(vc,u,p);return{outputNestedSplits:i.slice(0,i.length-1),outputDenseValues:i[i.length-1]}}var jI=I({raggedGather_:qM});function KM(r,t,e){let n=w(r,"starts","raggedRange"),o=w(t,"limits","raggedRange",n.dtype),s=w(e,"deltas","raggedRange",n.dtype),a={starts:n,limits:o,deltas:s},u=S.runKernel(Ic,a);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}var XI=I({raggedRange_:KM});function jM(r,t,e,n,o){let s=w(r,"shape","raggedTensorToTensor","int32"),a=w(t,"values","raggedTensorToTensor"),u=w(e,"defaultValue","raggedTensorToTensor",a.dtype),p=n.map((c,m)=>w(c,`tensors${m}`,"raggedTensorToTensor","int32")),i={shape:s,values:a,defaultValue:u,rowPartitionTensors:p},l={rowPartitionTypes:o};return S.runKernel(Cc,i,l)}var YI=I({raggedTensorToTensor_:jM});function XM(r,t,e){Bt(r);let n=gt(r),o=null;if(e==null||e==="float32")o=new Float32Array(n);else if(e==="int32")o=new Int32Array(n);else if(e==="bool")o=new Uint8Array(n);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<n;s++)o[s]=t();return S.makeTensor(o,r,e)}var QI=I({rand_:XM});var $m=wp(dC());var la=class{constructor(t,e,n,o,s){this.mean=t,this.stdDev=e,this.dtype=n,this.nextVal=NaN,this.truncated=o,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=$m.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let o=this.nextVal;return this.nextVal=NaN,o}let t,e,n=!1;for(;!n;){let o,s,a;do o=2*this.random()-1,s=2*this.random()-1,a=o*o+s*s;while(a>=1||a===0);let u=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*o*u,e=this.mean+this.stdDev*s*u,(!this.truncated||this.isValidTruncated(t))&&(n=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},km=class{constructor(t,e,n,o){this.alpha=t,this.beta=1/e,this.dtype=n;let s=o||Math.random();this.randu=$m.alea(s.toString()),this.randn=new la(0,1,n,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,n,o,s,a;for(;;){do o=this.randn.nextValue(),a=1+this.c*o;while(a<=0);if(a*=a*a,t=o*o,e=1-.331*t*t,n=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<n)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},Em=class{constructor(t=0,e=1,n,o){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=n,o==null&&(o=Math.random()),typeof o=="number"&&(o=o.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=$m.alea(o)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function nL(r,t,e=1,n="float32",o){if(Bt(r),e==null&&(e=1),n==null&&(n="float32"),n!=="float32"&&n!=="int32")throw new Error(`Unsupported data type ${n}`);let s=new km(t,e,n,o),a=xt(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var hC=I({randomGamma_:nL});function oL(r,t=0,e=1,n,o){if(Bt(r),n!=null&&n==="bool")throw new Error(`Unsupported data type ${n}`);let s=new la(t,e,n,!1,o),a=xt(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var Am=I({randomNormal_:oL});function sL(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Am(r,0,1,t,e)}var gC=I({randomStandardNormal_:sL});function aL(r,t=0,e=1,n="float32",o){Bt(r);let s=xt(r,n),a=new Em(t,e,null,o);for(let u=0;u<s.values.length;u++)s.values[u]=a.nextValue();return s.toTensor()}var Su=I({randomUniform_:aL});function iL(r,t,e,n){return Su(r,t,e,"int32",n)}var xC=I({randomUniformInt_:iL});function Co(r,t,e=1,n="float32"){if(e===0)throw new Error("Cannot have a step of zero");let o={start:r,stop:t,step:e,dtype:n};return S.runKernel(Ni,{},o)}function uL(r){let e={input:w(r,"input","real")};return S.runKernel(kp,e)}var En=I({real_:uL});function pL(r){let e={x:w(r,"x","reciprocal")};return S.runKernel(_i,e)}var Dm=I({reciprocal_:pL});function lL(r){let e={x:w(r,"x","relu")};return S.runKernel(ki,e)}var en=I({relu_:lL});function cL(r){let e={x:w(r,"x","relu6")};return S.runKernel($i,e)}var Tu=I({relu6_:cL});function mL(r,t){let n={x:w(r,"x","reverse")},o={dims:t};return S.runKernel(Ps,n,o)}var ze=I({reverse_:mL});function fL(r){let t=w(r,"x","reverse");return N(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),ze(t,0)}var yC=I({reverse1d_:fL});function dL(r,t){let e=w(r,"x","reverse");return N(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),ze(e,t)}var bC=I({reverse2d_:dL});function hL(r,t){let e=w(r,"x","reverse");return N(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),ze(e,t)}var wC=I({reverse3d_:hL});function gL(r,t){let e=w(r,"x","reverse");return N(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),ze(e,t)}var vC=I({reverse4d_:gL});function xL(r){let e={x:w(r,"x","round")};return S.runKernel(Ai,e)}var Nu=I({round_:xL});function yL(r){let e={x:w(r,"x","rsqrt","float32")};return S.runKernel(uo,e)}var Rm=I({rsqrt_:yL});function bL(r){let e={x:w(r,"x","selu")};return S.runKernel(Ri,e)}var Fm=I({selu_:bL});function wL(r,t,e,n,o,s=[1,1],a="NHWC"){let u=w(r,"x","separableConv2d"),p=w(t,"depthwiseFilter","separableConv2d"),i=w(e,"pointwiseFilter","separableConv2d"),l=u,c=!1;if(u.rank===3&&(c=!0,l=R(u,[1,u.shape[0],u.shape[1],u.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");N(l.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${l.rank}.`),N(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),N(i.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),N(i.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${i.shape[0]}.`),N(i.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${i.shape[1]}.`);let m=p.shape[2],f=p.shape[3];N(i.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${i.shape[2]}.`);let d=bo(l,p,n,o,a,s),h=Zr(d,i,1,"valid",a);return c?R(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var Om=I({separableConv2d_:wL});async function vL(r,t){let e=w(r,"x","setdiff1d"),n=w(t,"y","setdiff1d");N(e.dtype===n.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${n.dtype}).`),N(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),N(n.rank===1,()=>`y should be 1D tensor, but got y (${n.shape}).`);let o=await e.data(),s=await n.data(),a=new Set(s),u=0;for(let l=0;l<o.length;l++)a.has(o[l])||u++;let p=new hr([u],e.dtype),i=new hr([u],"int32");for(let l=0,c=0;l<o.length;l++)a.has(o[l])||(p.values[c]=o[l],i.values[c]=l,c++);return[p.toTensor(),i.toTensor()]}var IC=vL;function IL(r){let e={x:w(r,"x","sign")};return S.runKernel(Pi,e)}var Pm=I({sign_:IL});function CL(r){let e={x:w(r,"x","sin","float32")};return S.runKernel(Fi,e)}var Mm=I({sin_:CL});function SL(r){let e={x:w(r,"x","sinh")};return S.runKernel(Oi,e)}var Lm=I({sinh_:SL});function TL(r,t,e){let n=w(r,"x","slice1d");return N(n.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${n.rank} tensor`),yt(n,[t],[e])}var CC=I({slice1d_:TL});function NL(r,t,e){let n=w(r,"x","slice2d");return N(n.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${n.rank} tensor`),yt(n,t,e)}var SC=I({slice2d_:NL});function _L(r,t,e){let n=w(r,"x","slice3d");return N(n.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${n.rank} tensor`),yt(n,t,e)}var TC=I({slice3d_:_L});function kL(r,t,e){let n=w(r,"x","slice4d");return N(n.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${n.rank} tensor`),yt(n,t,e)}var NC=I({slice4d_:kL});function EL(r,t=-1){let e=w(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let n={logits:e},o={dim:t};return S.runKernel(Us,n,o)}var Bm=I({softmax_:EL});function $L(r){N(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return S.runKernel(gc,t)}var So=I({fft_:$L});function AL(r){N(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return S.runKernel(xc,t)}var $n=I({ifft_:AL});function DL(r){let t=r.shape[r.shape.length-1],e=r.size/t,n;if(t<=2){let o=R(r,[e,t]);n=$n(o)}else{let o=[e,2*(t-1)],s=R(En(r),[e,t]),a=R(vo(r),[e,t]),u=ze(yt(s,[0,1],[e,t-2]),1),p=V(ze(yt(a,[0,1],[e,t-2]),1),rt(-1)),i=Ot([s,u],1),l=Ot([a,p],1),c=R(Ue(i,l),[o[0],o[1]]);n=$n(c)}if(n=En(n),r.rank===3&&r.shape[0]!==0){let o=n,s=r.shape[0];n=R(n,[s,n.shape[0]/s,n.shape[1]]),o.dispose()}return n}var _u=I({irfft_:DL});function RL(r,t,e=0){let o={x:w(r,"x","split")},s={numOrSizeSplits:t,axis:e};return S.runKernel(Bi,o,s)}var Mr=I({split_:RL});function FL(r,t){N(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],n=r.size/e,o;if(t!=null&&t<e){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=t,o=yt(r,d,g),e=t}else if(t!=null&&t>e){let d=r.shape.map(g=>g);d[r.shape.length-1]=t-e,o=Ot([r,Nr(d)],r.shape.length-1),e=t}else o=r;let s=ee(o),a=R(Ue(o,s),[n,e]),u=So(a),p=Math.floor(e/2)+1,i=En(u),l=vo(u),c=Mr(i,[p,e-p],i.shape.length-1),m=Mr(l,[p,e-p],l.shape.length-1),f=o.shape.slice();return f[o.shape.length-1]=p,R(Ue(c[0],m[0]),f)}var To=I({rfft_:FL});function OL(r,t){let e=w(r,"a","squaredDifference"),n=w(t,"b","squaredDifference");[e,n]=dt(e,n),Nt(e.shape,n.shape);let o={a:e,b:n},s={};return S.runKernel(co,o,s)}var ku=I({squaredDifference_:OL});function PL(r,t){let e=w(r,"x","squeeze","string_or_numeric");return R(e,my(e.shape,t).newShape)}var No=I({squeeze_:PL});function ML(r,t=0){let e=yo(r,"tensors","stack","string_or_numeric");N(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&N(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let n=e,o={axis:t};return S.runKernel(Si,n,o)}var we=I({stack_:ML});function LL(r,t=0){let n={x:w(r,"x","step")},o={alpha:t};return S.runKernel(js,n,o)}var Eu=I({step_:LL});function BL(r,t,e,n,o=0,s=0,a=0,u=0,p=0){let l={x:w(r,"x","stridedSlice","string_or_numeric")},c={begin:t,end:e,strides:n,beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:p};return S.runKernel(Hs,l,c)}var Gm=I({stridedSlice_:BL});function GL(r){let e={x:w(r,"x","tan","float32")};return S.runKernel(Ki,e)}var Vm=I({tan_:GL});function ve(r,t,e){let n=Oe(r,e);return Pe(r,t,n,e)}function ge(r,t){dr(r);let e=Oe(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Pe(r,null,e,t)}function _o(r,t,e){if(dr(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let n=Oe(r,e);if(n.length!==2&&n.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(n.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Pe(r,t,n,e)}function Um(r,t,e){if(dr(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let n=Oe(r,e);if(n.length!==3&&n.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(n.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Pe(r,t,n,e)}function _C(r,t,e){if(dr(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let n=Oe(r,e);if(n.length!==4&&n.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(n.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Pe(r,t,n,e)}function kC(r,t,e){if(dr(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let n=Oe(r,e);if(n.length!==5&&n.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(n.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Pe(r,t,n,e)}function EC(r,t,e){if(dr(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let n=Oe(r,e);if(n.length!==6&&n.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(n.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||n,Pe(r,t,n,e)}var ko={};At(ko,{calculateShapes:()=>$C,validateInput:()=>$u,validateUpdateShape:()=>Yy});function Yy(r,t,e){let n=t.rank>1?t.shape[t.rank-1]:1,o=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(e.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(e.rank-o))throw new Error(s+` Output shape length < ${n+(e.rank-o)}`);if(e.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let a=0;a<o;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-o;++a)if(e.shape[a+o]!==r[a+n])throw new Error(s+` updates.shape[${a+o}] (${e.shape[a+o]}) != shape[${a+o}] (${r[a+o]})`)}function $u(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Yy(e,t,r)}function $C(r,t,e){let n=t.shape.length,o=n>1?t.shape[n-1]:1,s=e.length,a=1;for(let c=o;c<s;++c)a*=e[c];let u=o<1?1:o,p=gt(t.shape)/u,i=[...zr(e.slice(0,o)),1],l=gt(e);return{sliceRank:o,numUpdates:p,sliceSize:a,strides:i,outputSize:l}}function VL(r,t,e){let n=w(r,"tensor","tensorScatterupdate"),o=w(t,"indices","tensorScatterupdate","int32"),s=w(e,"updates","tensorScatterupdate");if($u(s,o,n.shape),n.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${n.dtype} and ${s.dtype}.`);let a={tensor:n,indices:o,updates:s},u={};return S.runKernel(Ls,a,u)}var AC=I({tensorScatterUpdate_:VL});function UL(r,t=1,e=!0){let n=w(r,"x","topk");if(n.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let o=n.shape[n.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>o)throw new Error(`'k' passed to topk() must be <= the last dimension (${o}) but got ${t}`);let s={x:n},a={k:t,sorted:e},[u,p]=S.runKernel(qs,s,a);return{values:u,indices:p}}var Wm=I({topk_:UL});function WL(r,t=0,e=1,n,o){if(Bt(r),n!=null&&n==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new la(t,e,n,!0,o),a=xt(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var DC=I({truncatedNormal_:WL});function zL(r,t=0){let e=w(r,"x","unique","string_or_numeric");N(e.rank>0,()=>"The input tensor must be at least 1D");let n={x:e},o={axis:t},[s,a]=S.runKernel(Xi,n,o);return{values:s,indices:a}}var zm=I({unique_:zL});function HL(r,t,e){let n=w(r,"x","unsortedSegmentSum"),o=w(t,"segmentIds","unsortedSegmentSum","int32");N(gn(e),()=>"numSegments must be of dtype int");let s={x:n,segmentIds:o},a={numSegments:e};return S.runKernel(Tc,s,a)}var Hm=I({unsortedSegmentSum_:HL});function qL(r,t=0){let e=w(r,"x","unstack","string_or_numeric");N(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let n={value:e},o={axis:t};return S.runKernel(Yi,n,o)}var He=I({unstack_:qL});function RC(r,t){return Bp(r,t,"right")}function FC(r,t=!0,e,n){return S.makeVariable(r,t,e,n)}function qm(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let n=xt(r,"int32"),o=xt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=n.indexToLoc(e[s]),u=s*r.length;o.values.set(a,u)}return o.toTensor()}async function KL(r){let t=w(r,"condition","whereAsync","bool"),e=await t.data(),n=qm(t.shape,e);return r!==t&&t.dispose(),n}var Km=KL;async function jL(r,t,e){let n=w(r,"tensor","boolMask"),o=w(t,"mask","boolMask","bool"),s=e??0,a=o.rank,u=n.shape;N(a>0,()=>"mask cannot be scalar"),qt(u.slice(s,s+a),o.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let g=s;g<s+a;g++)p*=u[g];let i=u.slice(0,s).concat([p],u.slice(s+a)),l=R(n,i),c=R(o,[-1]),m=await Km(c),f=No(m,[1]),d=cu(l,f,s);return r!==n&&n.dispose(),t!==o&&o.dispose(),f.dispose(),l.dispose(),c.dispose(),m.dispose(),d}var XL=jL;function OC(r){A().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}aI(OC);function kr(){return S}function pt(r,t){return S.tidy(r,t)}function Zt(r){Oc(r).forEach(e=>e.dispose())}function qe(r){return S.keep(r)}function YL(r){return S.setBackend(r)}function QL(){return S.ready()}function Qy(){return S.backendName}function jm(r,t,e=1){return S.registerBackend(r,t,e)}function PC(){return S.backend}function ZL(r,t,e){let n=w(r,"x","transpose");if(t==null&&(t=n.shape.map((a,u)=>u).reverse()),N(n.rank===t.length,()=>`Error in transpose: rank of input ${n.rank} must match length of perm ${t}.`),t.forEach(a=>{N(a>=0&&a<n.rank,()=>`All entries in 'perm' must be between 0 and ${n.rank-1} but got ${t}`)}),n.rank<=1)return n.clone();let o={x:n},s={perm:t};return n.dtype==="complex64"?pt(()=>{let a=En(n),u=vo(n);return a=S.runKernel(qr,{x:a},s),u=S.runKernel(qr,{x:u},s),e&&(u=me(u)),Ue(a,u)}):S.runKernel(qr,o,s)}var Eo=I({transpose_:ZL});function JL(r,t,e,n,o=!0){let s=w(r,"v","movingAverage"),a=w(t,"x","movingAverage"),u=w(e,"decay","movingAverage");iI(s,a),N(Ve(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=rt(1),i=et(p,u),l=V(et(a,s),i);if(o){N(n!=null,()=>"When using zeroDebias: true, step is required.");let c=w(n,"step","movingAverage");l=bt(l,et(p,Or(u,c)))}return Y(s,l)}var t3=I({movingAverage_:JL});function e3(r,t,e){Bt(e);let n=w(r,"indices","scatterND","int32"),o=w(t,"updates","scatterND");$u(o,n,e);let s={indices:n,updates:o},a={shape:e};return S.runKernel(Ms,s,a)}var r3=I({scatterND_:e3});function MC(r,t,e,n){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let o=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===o))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${o}]`);if(t.dtype!==n.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function o3(r,t,e,n=0){Bt(e);let o=w(r,"sparseIndices","sparseToDense","int32"),s=w(t,"sparseValues","sparseToDense","string_or_numeric"),a=w(n,"defaultValue","sparseToDense",s.dtype);MC(o,s,e,a);let u={sparseIndices:o,sparseValues:s,defaultValue:a},p={outputShape:e};return S.runKernel(zs,u,p)}var s3=I({sparseToDense_:o3});function a3(r,t){let e=w(t,"indices","gatherND","int32"),o={params:w(r,"x","gatherND","string_or_numeric"),indices:e};return S.runKernel(xs,o)}var i3=I({gatherND_:a3});function LC(r,t){if(t==null)return r.shape.slice();if(Ve(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let n=0;n<r.shape.length;n++)t[n]==null&&r.shape[n]!=null?e.push(r.shape[n]):e.push(t[n]);return e}return t}function u3(r,t,e,n){let o=w(r,"x","dropout");if(N(o.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${o.dtype} tensor instead.`),N(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Rt?o.clone():o;let s=LC(o,e),a=1-t,u=bt(lu(Y(Su(s,0,1,"float32",n),a)),a);return V(o,u)}var p3=I({dropout_:u3});function Zy(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Gp(r,t,e){let n=1-r%2,o=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+n-1);o[s]=t-e*Math.cos(a)}return ge(o,"float32")}async function l3(r,t,e=1){let n=w(r,"predictions","inTopK"),o=w(t,"targets","inTopK");N(n.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${n.rank}`),N(n.rank-1===o.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${n.rank} and targets rank ${o.rank}`),qt(n.shape.slice(0,n.shape.length-1),o.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=n.shape[n.shape.length-1];N(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await n.data(),u=await o.data(),[p,i]=[a.length/s,s],l=fy("bool",p);for(let c=0;c<p;c++){let m=c*i,f=a.subarray(m,m+i),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),l[c]=0;for(let g=0;g<e;g++)if(d[g].index===u[c]){l[c]=1;break}}return r!==n&&n.dispose(),t!==o&&o.dispose(),ve(l,o.shape,"bool")}var c3=l3;var Jy={};At(Jy,{conv2d:()=>GC,depthwiseConv2d:()=>WC,matMul:()=>zC});function m3(r,t,e,n,o,s="NHWC",a){let u=r;r.rank===3&&(u=R(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=R(t,[1,t.shape[0],t.shape[1],t.shape[2]])),N(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),N(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),N(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let i=s==="NHWC"?u.shape[3]:u.shape[1],l=s==="NHWC"?p.shape[3]:p.shape[1];N(i===e[2],()=>`Error in conv2dDerFilter: depth of input ${i}) must match input depth in filter (${e[2]}.`),N(l===e[3],()=>`Error in conv2dDerFilter: depth of dy (${l}) must match output depth for filter (${e[3]}).`),te("conv2dDerFilter",o,a);let c={x:u,dy:p},m={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,filterShape:e};return S.runKernel(mc,c,m)}var BC=I({conv2DBackpropFilter_:m3});function ca(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return V(r,Eu(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function ma(r,t){let e=t,n=am(r.shape,t.shape);return n.length>0&&(e=St(e,n)),R(e,r.shape)}function fa(r,t,e,n){if(t==="linear")return r;if(t==="relu")return en(r);if(t==="elu")return pu(r);if(t==="relu6")return Tu(r);if(t==="prelu")return Cu(r,e);if(t==="leakyrelu")return fu(r,n);if(t==="sigmoid")return Cr(r);throw new Error(`Unknown fused activation ${t}.`)}var da=(r,t)=>!(r>0)||t==="linear";function f3({x:r,filter:t,strides:e,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:p="linear",preluActivationWeights:i,leakyreluAlpha:l}){if(p=p||"linear",da(S.state.gradientDepth,p)===!1){N(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let D=Zr(r,t,e,n,o,s,a);return u!=null&&(D=Y(D,u)),fa(D,p,i,l)}let c=w(r,"x","conv2d","float32"),m=w(t,"filter","conv2d","float32"),f=c,d=!1;c.rank===3&&(d=!0,f=R(c,[1,c.shape[0],c.shape[1],c.shape[2]])),N(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),N(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),te("fused conv2d",n,a);let g=o==="NHWC"?f.shape[3]:f.shape[1];N(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),N($e(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=oa(f.shape,m.shape,e,s,n,a),x;u!=null&&(x=w(u,"bias","fused conv2d"),[x]=dt(x,c),o==="NHWC"?Nt(h.outShape,x.shape):(N(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),N(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let v;if(i!=null){let D=i.shape;if(N(D.length<=1||D.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${D.length}.`),D.length===1)N(D[0]===1||D[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${D}) is not compatible with the number of output channels (${h.outChannels}).`);else if(D.length===3)try{Nt(D,h.outShape)}catch{let P=`Error in fused conv2d: PReLU activation weights (${D}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(P)}v=w(i,"prelu weights","fused conv2d")}let C=(D,F)=>{N(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[P,L,B,U]=F,H=ca(D,B,p);N(na(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let tt=Zc(L.shape,H,P,e,n),ut=BC(L,H,P.shape,e,n),lt=[tt,ut];if(U!=null){let $t=ma(U,H);lt.push($t)}return lt},_={x:f,filter:m,bias:x,preluActivationWeights:v},$={strides:e,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:l};return u==null?Me((F,P,L)=>{let B=S.runKernel(ho,_,$);return L([P,F,B]),d&&(B=R(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:C}})(f,m):Me((F,P,L,B)=>{let U=S.runKernel(ho,_,$);return B([P,F,U,L]),d&&(U=R(U,[U.shape[1],U.shape[2],U.shape[3]])),{value:U,gradFunc:C}})(f,m,x)}var GC=I({fusedConv2d_:f3});function d3(r,t,e,n,o,s=[1,1],a){let u=r;r.rank===3&&(u=R(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=R(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let i={x:u,dy:p},l={strides:n,pad:o,dimRoundingMode:a,dilations:s,filterShape:e};return S.runKernel(fc,i,l)}var VC=I({depthwiseConv2dNativeBackpropFilter_:d3});function h3(r,t,e,n,o,s=[1,1],a){let u=t,p=!1;t.rank===3&&(p=!0,u=R(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let i={dy:u,filter:e},l={strides:n,pad:o,dimRoundingMode:a,dilations:s,inputShape:r},c=S.runKernel(dc,i,l);return p?R(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var UC=I({depthwiseConv2dNativeBackpropInput_:h3});function g3({x:r,filter:t,strides:e,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:p="linear",preluActivationWeights:i,leakyreluAlpha:l}){if(da(S.state.gradientDepth,p)===!1){let $=bo(r,t,e,n,o,s,a);return u!=null&&($=Y($,u)),fa($,p,i,l)}let c=w(r,"x","depthwiseConv2d","float32"),m=w(t,"filter","depthwiseConv2d","float32"),f=c,d=!1;c.rank===3&&(d=!0,f=R(c,[1,c.shape[0],c.shape[1],c.shape[2]])),N(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),N(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),N(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),N($e(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),te("fused depthwiseConv2d",n,a);let g=oa(f.shape,m.shape,e,s,n,a,!0),h;u!=null&&(h=w(u,"bias","fused conv2d"),[h]=dt(h,c),Nt(g.outShape,h.shape));let x;i!=null&&(x=w(i,"prelu weights","fused depthwiseConv2d"));let v=($,D)=>{N(na(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[F,P,L,B]=D,U=ca($,L,p),H=UC(P.shape,U,F,e,n,s,a),tt=VC(P,U,F.shape,e,n,s,a);if(B!=null){let ut=ma(h,U);return[H,tt,ut]}return[H,tt]},C={x:f,filter:m,bias:h,preluActivationWeights:x},_={strides:e,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:l};return u==null?Me((D,F,P)=>{let L=S.runKernel(go,C,_);return P([F,D,L]),d&&(L=R(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:v}})(f,m):Me((D,F,P,L)=>{let B=S.runKernel(go,C,_);return L([F,D,B,P]),d&&(B=R(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:v}})(f,m,h)}var WC=I({fusedDepthwiseConv2d_:g3});function x3({a:r,b:t,transposeA:e=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:u=.2}){if(da(S.state.gradientDepth,s)===!1){let U=It(r,t,e,n);return o!=null&&(U=Y(U,o)),fa(U,s,a,u)}let p=w(r,"a","fused matMul"),i=w(t,"b","fused matMul");[p,i]=dt(p,i);let l=e?p.shape[p.rank-2]:p.shape[p.rank-1],c=n?i.shape[i.rank-1]:i.shape[i.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=n?i.shape[i.rank-2]:i.shape[i.rank-1],d=p.shape.slice(0,-2),g=i.shape.slice(0,-2),h=gt(d),x=gt(g);N(l===c,()=>`Error in fused matMul: inner shapes (${l}) and (${c}) of Tensors with shapes ${p.shape} and ${i.shape} and transposeA=${e} and transposeB=${n} must match.`);let C=Nt(p.shape.slice(0,-2),i.shape.slice(0,-2)).concat([m,f]),_=e?R(p,[h,l,m]):R(p,[h,m,l]),$=n?R(i,[x,f,c]):R(i,[x,c,f]),D;o!=null&&(D=w(o,"bias","fused matMul"),[D]=dt(D,p),Nt(C,D.shape));let F;a!=null&&(F=w(a,"prelu weights","fused matMul"));let P=(U,H)=>{let[tt,ut,lt,$t]=H,ct=ca(R(U,lt.shape),lt,s),Dt,Yt;if(!e&&!n?(Dt=It(ct,ut,!1,!0),Yt=It(tt,ct,!0,!1)):!e&&n?(Dt=It(ct,ut,!1,!1),Yt=It(ct,tt,!0,!1)):e&&!n?(Dt=It(ut,ct,!1,!0),Yt=It(tt,ct,!1,!1)):(Dt=It(ut,ct,!0,!0),Yt=It(ct,tt,!0,!0)),o!=null){let le=ma($t,ct);return[Dt,Yt,le]}else return[Dt,Yt]},L={a:_,b:$,bias:D,preluActivationWeights:F},B={transposeA:e,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?Me((H,tt,ut)=>{let lt=S.runKernel(fo,L,B);return ut([H,tt,lt]),{value:R(lt,C),gradFunc:P}})(_,$):Me((H,tt,ut,lt)=>{let $t=S.runKernel(fo,L,B);return lt([H,tt,$t,ut]),{value:R($t,C),gradFunc:P}})(_,$,D)}var zC=I({fusedMatMul_:x3});function y3(r){return Gp(r,.54,.46)}var HC=I({hammingWindow_:y3});function b3(r){return Gp(r,.5,.5)}var Xm=I({hannWindow_:b3});function w3(r,t,e,n=!1,o=0){let s=0,a=[];for(;s+t<=r.size;)a.push(yt(r,s,t)),s+=e;if(n)for(;s<r.size;){let u=s+t-r.size,p=Ot([yt(r,s,t-u),Qr([u],o)]);a.push(p),s+=e}return a.length===0?_o([],[0,t]):R(Ot(a),[a.length,t])}var Ym=I({frame_:w3});function v3(r,t,e,n,o=Xm){n==null&&(n=Zy(t));let s=Ym(r,t,e),a=V(s,o(t));return To(a,n)}var qC=I({stft_:v3});function I3(r,t,e,n,o="bilinear",s=0){let a=w(r,"image","cropAndResize"),u=w(t,"boxes","cropAndResize","float32"),p=w(e,"boxInd","cropAndResize","int32"),i=u.shape[0];N(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),N(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${i},4] but had shape ${u.shape}.`),N(p.rank===1&&p.shape[0]===i,()=>`Error in cropAndResize: boxInd must be have size [${i}] but had shape ${u.shape}.`),N(n.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${n.length}.`),N(n[0]>=1&&n[1]>=1,()=>`cropSize must be atleast [1,1], but was ${n}`),N(o==="bilinear"||o==="nearest",()=>`method must be bilinear or nearest, but was ${o}`);let l={image:a,boxes:u,boxInd:p},c={method:o,extrapolationValue:s,cropSize:n};return S.runKernel(cs,l,c)}var KC=I({cropAndResize_:I3});function C3(r){let t=w(r,"image","flipLeftRight","float32");N(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return S.runKernel(hs,e,{})}var jC=I({flipLeftRight_:C3});function S3(r){let t=w(r,"image","grayscaleToRGB"),e=t.rank-1,n=t.shape[e];N(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),N(n===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${n}.`);let o=new Array(t.rank);return o.fill(1,0,e),o[e]=3,Jr(t,o)}var XC=I({grayscaleToRGB_:S3});function T3(r){let t=w(r,"image","RGBToGrayscale"),e=t.rank-1,n=t.shape[e];N(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),N(n===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${n}.`);let o=t.dtype,s=st(t,"float32"),a=ge([.2989,.587,.114]),u;switch(t.rank){case 2:u=wo("ij,j->i",s,a);break;case 3:u=wo("ijk,k->ij",s,a);break;case 4:u=wo("ijkl,l->ijk",s,a);break;case 5:u=wo("ijklm,m->ijkl",s,a);break;case 6:u=wo("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return u=gr(u,-1),st(u,o)}var YC=I({rgbToGrayscale_:T3});function N3(r,t,e=0,n=.5){let o=w(r,"image","rotateWithOffset","float32");N(o.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${o.rank}.`);let s={image:o},a={radians:t,fillValue:e,center:n};return S.runKernel(Xs,s,a)}var QC=I({rotateWithOffset_:N3});function Er(r,t,e,n,o,s){n==null&&(n=.5),o==null&&(o=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),N(0<=n&&n<=1,()=>`iouThreshold must be in [0, 1], but was '${n}'`),N(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),N(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),N(t.rank===1,()=>"scores must be a 1D tensor"),N(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),N(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:n,scoreThreshold:o,softNmsSigma:s}}function _3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppression","float32"),a=w(t,"scores","nonMaxSuppression","float32"),u=Er(s,a,e,n,o);e=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let p={maxOutputSize:e,iouThreshold:n,scoreThreshold:o};return S.runKernel(ks,{boxes:s,scores:a},p)}var ZC=I({nonMaxSuppression_:_3});function JC(r,t,e){let n=k3(r,t,e),o=n<0?-(n+1):n;r.splice(o,0,t)}function k3(r,t,e){return $3(r,t,e||E3)}function E3(r,t){return r>t?1:r<t?-1:0}function $3(r,t,e){let n=0,o=r.length,s=0,a=!1;for(;n<o;){s=n+(o-n>>>1);let u=e(t,r[s]);u>0?n=s+1:(o=s,a=!u)}return a?n:-n-1}function Qm(r,t,e,n,o){return tb(r,t,e,n,o,0)}function Zm(r,t,e,n,o,s){return tb(r,t,e,n,o,0,!1,s,!0)}function Jm(r,t,e,n,o,s){return tb(r,t,e,n,o,s,!0)}function tb(r,t,e,n,o,s,a=!1,u=!1,p=!1){let i=[];for(let h=0;h<t.length;h++)t[h]>o&&i.push({score:t[h],boxIndex:h,suppressBeginIndex:0});i.sort(tS);let l=s>0?-.5/s:0,c=[],m=[];for(;c.length<e&&i.length>0;){let h=i.pop(),{score:x,boxIndex:v,suppressBeginIndex:C}=h;if(x<o)break;let _=!1;for(let $=c.length-1;$>=C;--$){let D=A3(r,v,c[$]);if(D>=n){_=!0;break}if(h.score=h.score*D3(n,l,D),h.score<=o)break}h.suppressBeginIndex=c.length,_||(h.score===x?(c.push(v),m.push(h.score)):h.score>o&&JC(i,h,tS))}let f=c.length,d=e-f;u&&d>0&&(c.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:c};return a&&(g.selectedScores=m),p&&(g.validOutputs=f),g}function A3(r,t,e){let n=r.subarray(t*4,t*4+4),o=r.subarray(e*4,e*4+4),s=Math.min(n[0],n[2]),a=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),p=Math.max(n[1],n[3]),i=Math.min(o[0],o[2]),l=Math.min(o[1],o[3]),c=Math.max(o[0],o[2]),m=Math.max(o[1],o[3]),f=(u-s)*(p-a),d=(c-i)*(m-l);if(f<=0||d<=0)return 0;let g=Math.max(s,i),h=Math.max(a,l),x=Math.min(u,c),v=Math.min(p,m),C=Math.max(x-g,0)*Math.max(v-h,0);return C/(f+d-C)}function D3(r,t,e){let n=Math.exp(t*e*e);return e<=r?n:0}function tS(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function R3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppressionAsync"),a=w(t,"scores","nonMaxSuppressionAsync"),u=Er(s,a,e,n,o);e=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),i=p[0],l=p[1],{selectedIndices:c}=Qm(i,l,e,n,o);return s!==r&&s.dispose(),a!==t&&a.dispose(),ge(c,"int32")}var eS=R3;function F3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppression"),u=w(t,"scores","nonMaxSuppression"),p=Er(a,u,e,n,o,s);e=p.maxOutputSize,n=p.iouThreshold,o=p.scoreThreshold,s=p.softNmsSigma;let i={boxes:a,scores:u},l={maxOutputSize:e,iouThreshold:n,scoreThreshold:o,softNmsSigma:s},c=S.runKernel($s,i,l);return{selectedIndices:c[0],selectedScores:c[1]}}var rS=I({nonMaxSuppressionWithScore_:F3});async function O3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(t,"scores","nonMaxSuppressionAsync"),p=Er(a,u,e,n,o,s);e=p.maxOutputSize,n=p.iouThreshold,o=p.scoreThreshold,s=p.softNmsSigma;let i=await Promise.all([a.data(),u.data()]),l=i[0],c=i[1],{selectedIndices:m,selectedScores:f}=Jm(l,c,e,n,o,s);return a!==r&&a.dispose(),u!==t&&u.dispose(),{selectedIndices:ge(m,"int32"),selectedScores:ge(f)}}var nS=O3;function P3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppression"),u=w(t,"scores","nonMaxSuppression"),p=Er(a,u,e,n,o,null),i=p.maxOutputSize,l=p.iouThreshold,c=p.scoreThreshold,m={boxes:a,scores:u},f={maxOutputSize:i,iouThreshold:l,scoreThreshold:c,padToMaxOutputSize:s},d=S.runKernel(Es,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var oS=I({nonMaxSuppressionPadded_:P3});async function M3(r,t,e,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(t,"scores","nonMaxSuppressionAsync"),p=Er(a,u,e,n,o,null),i=p.maxOutputSize,l=p.iouThreshold,c=p.scoreThreshold,[m,f]=await Promise.all([a.data(),u.data()]),{selectedIndices:d,validOutputs:g}=Zm(m,f,i,l,c,s);return a!==r&&a.dispose(),u!==t&&u.dispose(),{selectedIndices:ge(d,"int32"),validOutputs:rt(g,"int32")}}var sS=M3;function L3(r,t,e=!1,n=!1){let o=w(r,"images","resizeBilinear");N(o.rank===3||o.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${o.rank}.`),N(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),N(n===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=R(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=t,u={images:s},p={alignCorners:e,halfPixelCenters:n,size:t},i=S.runKernel(Os,u,p);return a?R(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var tf=I({resizeBilinear_:L3});function B3(r,t,e=!1,n=!1){let o=w(r,"images","resizeNearestNeighbor");N(o.rank===3||o.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${o.rank}.`),N(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),N(o.dtype==="float32"||o.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),N(n===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=R(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=t,u={images:s},p={alignCorners:e,halfPixelCenters:n,size:t},i=S.runKernel(Fs,u,p);return a?R(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var ef=I({resizeNearestNeighbor_:B3});function G3(r,t="binary",e=!1,n=.5){let o=w(r,"image","threshold"),s=.2989,a=.587,u=.114,p=o.shape[0]*o.shape[1],i=V(ge([n]),255),l,c,m,f;if(N(o.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${o.rank}.`),N(o.shape[2]===3||o.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${o.shape[2]}.`),N(o.dtype==="int32"||o.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${o.dtype}.`),N(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),o.shape[2]===3){[l,c,m]=Mr(o,[1,1,1],-1);let h=V(l,s),x=V(c,a),v=V(m,u);f=Y(Y(h,x),v)}else f=r;if(t==="otsu"){let h=jc(st(Nu(f),"int32"),ve([]),256);i=V3(h,p)}let d=e?Io(f,i):Tn(f,i);return st(V(d,255),"int32")}function V3(r,t){let e=ge([-1]),n=ge([0]),o=ge([0]),s,a,u,p,i,l;for(let c=0;c<r.size-1;c++){s=yt(r,0,c+1),a=yt(r,c+1),i=bt(St(s),t),l=bt(St(a),t);let m=St(V(s,Co(0,s.size)));u=bt(m,St(s));let f=Qr(a.shape,s.size),d=Y(Co(0,a.size),f),g=V(a,d);p=bt(St(g),St(a));let h=et(u,p),x=et(u,p),v=V(i,l);o=V(V(v,h),x);let C=Tn(o,n);n=We(C,o,n),e=We(C,ge([c]),e)}return e}var aS=I({threshold_:G3});function U3(r,t,e="nearest",n="constant",o=0,s){let a=w(r,"image","transform","float32"),u=w(t,"transforms","transform","float32");N(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),N(u.rank===2&&(u.shape[0]===a.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),N(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:u},i={interpolation:e,fillMode:n,fillValue:o,outputShape:s};return S.runKernel(Ks,p,i)}var iS=I({transform_:U3});function W3(r,t,e){let n=w(r,"a","bandPart");N(n.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${n.rank}.`);let o=n.shape,[s,a]=n.shape.slice(-2),u,p;typeof t=="number"?(N(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),N(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),u=w(t<0?s:t,"numLower","bandPart")):(N(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),u=We(ia(t,0),s,kn(t,s))),typeof e=="number"?(N(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),N(e<=a,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`),p=w(e<0?a:e,"numUpper","bandPart")):(N(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),p=We(ia(e,0),a,kn(e,a)));let i=R(Co(0,s,1,"int32"),[-1,1]),l=Co(0,a,1,"int32"),c=et(i,l),m=Nn(Io(c,u),mu(c,me(p))),f=Nr([s,a],n.dtype);return R(we(He(R(n,[-1,s,a])).map(d=>We(m,d,f))),o)}var uS=I({bandPart_:W3});function z3(r){let t;if(Array.isArray(r)){t=!1,N(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let o=r[0].shape[0];for(let s=1;s<r.length;++s)N(r[s].shape[0]===o,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${o})`)}else t=!0,r=Mr(r,r.shape[0],0).map(o=>No(o,[0]));N(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],n=r;for(let o=0;o<r.length;++o)e.push(S.tidy(()=>{let s=n[o];if(o>0)for(let a=0;a<o;++a){let u=V(St(V(e[a],s)),e[a]);s=et(s,u)}return bt(s,Sn(s,"euclidean"))}));return t?we(e,0):e}var pS=I({gramSchmidt_:z3});function H3(r,t=!1){if(N(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return lS(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,i)=>p*i),n=He(R(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),o=[],s=[];n.forEach(p=>{let[i,l]=lS(p,t);o.push(i),s.push(l)});let a=R(we(o,0),r.shape),u=R(we(s,0),r.shape);return[a,u]}}function lS(r,t=!1){return S.tidy(()=>{N(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],n=r.shape[1],o=mm(e),s=or(r),a=_o([[1]],[1,1]),u=or(a),p=e>=n?n:e;for(let i=0;i<p;++i){let l=s,c=u,m=o;[u,s,o]=S.tidy(()=>{let f=yt(s,[i,i],[e-i,1]),d=Sn(f),g=yt(s,[i,i],[1,1]),h=We(Tn(g,0),_o([[-1]]),_o([[1]])),x=et(g,V(h,d)),v=bt(f,x);v.shape[0]===1?u=or(a):u=Ot([a,yt(v,[1,0],[v.shape[0]-1,v.shape[1]])],0);let C=me(bt(It(h,x),d)),_=yt(s,[i,0],[e-i,n]),$=V(C,u),D=Eo(u);if(i===0)s=et(_,It($,It(D,_)));else{let L=et(_,It($,It(D,_)));s=Ot([yt(s,[0,0],[i,n]),L],0)}let F=Eo($),P=yt(o,[0,i],[e,o.shape[1]-i]);if(i===0)o=et(P,It(It(P,u),F));else{let L=et(P,It(It(P,u),F));o=Ot([yt(o,[0,0],[e,i]),L],1)}return[u,s,o]}),Zt([l,c,m])}return!t&&e>n&&(o=yt(o,[0,0],[e,n]),s=yt(s,[0,0],[n,n])),[o,s]})}var cS=I({qr_:H3});var Kt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Kt||(Kt={}));function q3(r,t,e=Kt.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"losses","computeWeightedLoss"),o=null;t!=null&&(o=w(t,"weights","computeWeightedLoss"));let s=o==null?n:V(n,o);if(e===Kt.NONE)return s;if(e===Kt.SUM)return St(s);if(e===Kt.MEAN){if(o==null)return _n(s);{let a=n.size/o.size,u=bt(St(s),St(o));return a>1?bt(u,rt(a)):u}}if(e===Kt.SUM_BY_NONZERO_WEIGHTS){if(o==null)return bt(St(s),rt(n.size));{let a=V(o,tn(n.shape)),u=st(St(vu(a,rt(0))),"float32");return bt(St(s),u)}}throw Error(`Unknown reduction: ${e}`)}var Ie=I({computeWeightedLoss_:q3});function K3(r,t,e,n=Kt.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","absoluteDifference"),s=w(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=w(e,"weights","absoluteDifference")),qt(o.shape,s.shape,"Error in absoluteDifference: ");let u=ue(et(o,s));return Ie(u,a,n)}var mS=I({absoluteDifference_:K3});function j3(r,t,e,n,o=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","cosineDistance"),a=w(t,"predictions","cosineDistance"),u=null;n!=null&&(u=w(n,"weights","cosineDistance")),qt(s.shape,a.shape,"Error in cosineDistance: ");let p=rt(1),i=et(p,St(V(s,a),e,!0));return Ie(i,u,o)}var fS=I({cosineDistance_:j3});function X3(r,t,e,n=Kt.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","hingeLoss"),s=w(t,"predictions","hingeLoss"),a=null;e!=null&&(a=w(e,"weights","hingeLoss")),qt(o.shape,s.shape,"Error in hingeLoss: ");let u=rt(1);o=et(V(rt(2),o),u);let p=en(et(u,V(o,s)));return Ie(p,a,n)}var dS=I({hingeLoss_:X3});function Y3(r,t,e,n=1,o=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","huberLoss"),a=w(t,"predictions","huberLoss"),u=null;e!=null&&(u=w(e,"weights","huberLoss")),qt(s.shape,a.shape,"Error in huberLoss: ");let p=rt(n),i=ue(et(a,s)),l=kn(i,p),c=et(i,l),m=Y(V(rt(.5),pe(l)),V(p,c));return Ie(m,u,o)}var hS=I({huberLoss_:Y3});function Q3(r,t,e,n=1e-7,o=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","logLoss"),a=w(t,"predictions","logLoss"),u=null;e!=null&&(u=w(e,"weights","logLoss")),qt(s.shape,a.shape,"Error in logLoss: ");let p=rt(1),i=rt(n),l=me(V(s,Pr(Y(a,i)))),c=V(et(p,s),Pr(Y(et(p,a),i))),m=et(l,c);return Ie(m,u,o)}var gS=I({logLoss_:Q3});function Z3(r,t,e,n=Kt.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","meanSquaredError"),s=w(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=w(e,"weights","meanSquaredError")),qt(o.shape,s.shape,"Error in meanSquaredError: ");let u=ku(o,s);return Ie(u,a,n)}var xS=I({meanSquaredError_:Z3});function J3(r,t){let e=w(r,"labels","sigmoidCrossEntropyWithLogits"),n=w(t,"logits","sigmoidCrossEntropyWithLogits");qt(e.shape,n.shape,"Error in sigmoidCrossEntropyWithLogits: ");let o=en(n),s=V(n,e),a=du(sr(me(ue(n))));return Y(et(o,s),a)}function tB(r,t,e,n=0,o=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"multiClassLabels","sigmoidCrossEntropy"),a=w(t,"logits","sigmoidCrossEntropy"),u=null;if(e!=null&&(u=w(e,"weights","sigmoidCrossEntropy")),qt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),n>0){let i=rt(n),l=rt(1),c=rt(.5);s=Y(V(s,et(l,i)),V(c,i))}let p=J3(s,a);return Ie(p,u,o)}var yS=I({sigmoidCrossEntropy_:tB});function eB(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return Me((o,s,a)=>{let p=gu(s,[e],!0),i=et(st(s,"float32"),p);a([o,i]);let l=me(V(i,o));return{value:St(l,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=Cn(f.shape,[e]);return[V(R(f,x),et(st(g,"float32"),sr(h))),V(R(f,x),et(sr(h),st(g,"float32")))]}}})(r,t)}function rB(r,t,e,n=0,o=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"onehotLabels","softmaxCrossEntropy"),a=w(t,"logits","softmaxCrossEntropy"),u=null;if(e!=null&&(u=w(e,"weights","softmaxCrossEntropy")),qt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),n>0){let i=rt(n),l=rt(1),c=rt(s.shape[1]);s=Y(V(s,et(l,i)),bt(i,c))}let p=eB(s,a);return Ie(p,u,o)}var bS=I({softmaxCrossEntropy_:rB});function nB(r,t,e,n){let o=w(r,"indices","sparseFillEmptyRows","int32"),s=w(t,"values","sparseFillEmptyRows"),a=w(e,"denseShape","sparseFillEmptyRows","int32"),u=w(n,"defaultValue","sparseFillEmptyRows",s.dtype);if(o.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${o.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(u.rank!==0)throw new Error(`Default value should be a scalar but received shape ${u.shape}`);let p={indices:o,values:s,denseShape:a,defaultValue:u},i=S.runKernel(Gi,p);return{outputIndices:i[0],outputValues:i[1],emptyRowIndicator:i[2],reverseIndexMap:i[3]}}var wS=I({sparseFillEmptyRows_:nB});function oB(r,t,e){let n=w(r,"inputIndices","sparseReshape","int32"),o=w(t,"inputShape","sparseReshape","int32"),s=w(e,"newShape","sparseReshape","int32");if(n.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${n.shape}`);if(o.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${o.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:n,inputShape:o,newShape:s},u=S.runKernel(Ws,a);return{outputIndices:u[0],outputShape:u[1]}}var vS=I({sparseReshape_:oB});function sB(r,t,e){let n=w(r,"data","sparseSegmentMean"),o=w(t,"indices","sparseSegmentMean","int32"),s=w(e,"segmentIds","sparseSegmentMean","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return S.runKernel(Vi,a)}var IS=I({sparseSegmentMean_:sB});function aB(r,t,e){let n=w(r,"data","sparseSegmentSum"),o=w(t,"indices","sparseSegmentSum","int32"),s=w(e,"segmentIds","sparseSegmentSum","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return S.runKernel(Ui,a)}var CS=I({sparseSegmentSum_:aB});function iB(r,t,e,n,o,s,a,u){let p=w(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let i=w(t,"dataSplits","stringNGrams");if(i.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let l={separator:e,nGramWidths:n,leftPad:o,rightPad:s,padWidth:a,preserveShortSequences:u},c={data:p,dataSplits:i},m=S.runKernel(zi,c,l);return{nGrams:m[0],nGramsSplits:m[1]}}var SS=I({stringNGrams_:iB});function uB(r,t,e=!0){let n=w(r,"input","stringSplit","string"),o=w(t,"delimiter","stringSplit","string");if(n.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${n.shape}`);if(o.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${o.shape}`);let s={skipEmpty:e},a={input:n,delimiter:o},u=S.runKernel(Hi,a,s);return{indices:u[0],values:u[1],shape:u[2]}}var TS=I({stringSplit_:uB});function pB(r,t){let e=w(r,"input","stringToHashBucketFast","string"),n={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let o={input:e};return S.runKernel(qi,o,n)}var NS=I({stringToHashBucketFast_:pB});function lB(r,t,e,n=!0){let o=w(r,"input","staticRegexReplace","string"),s={pattern:t,rewrite:e,replaceGlobal:n};return S.runKernel(Wi,{x:o},s)}var _S=I({staticRegexReplace_:lB});var cB={fft:So,ifft:$n,rfft:To,irfft:_u},mB={hammingWindow:HC,hannWindow:Xm,frame:Ym,stft:qC},kS={flipLeftRight:jC,grayscaleToRGB:XC,resizeNearestNeighbor:ef,resizeBilinear:tf,rgbToGrayscale:YC,rotateWithOffset:QC,cropAndResize:KC,nonMaxSuppression:ZC,nonMaxSuppressionAsync:eS,nonMaxSuppressionWithScore:rS,nonMaxSuppressionWithScoreAsync:nS,nonMaxSuppressionPadded:oS,nonMaxSuppressionPaddedAsync:sS,threshold:aS,transform:iS},fB={bandPart:uS,gramSchmidt:pS,qr:cS},dB={absoluteDifference:mS,computeWeightedLoss:Ie,cosineDistance:fS,hingeLoss:dS,huberLoss:hS,logLoss:gS,meanSquaredError:xS,sigmoidCrossEntropy:yS,softmaxCrossEntropy:bS},hB={sparseFillEmptyRows:wS,sparseReshape:vS,sparseSegmentMean:IS,sparseSegmentSum:CS},gB={stringNGrams:SS,stringSplit:TS,stringToHashBucketFast:NS,staticRegexReplace:_S};k().prototype.abs=function(){return this.throwIfDisposed(),ue(this)};k().prototype.acos=function(){return this.throwIfDisposed(),Mc(this)};k().prototype.acosh=function(){return this.throwIfDisposed(),Lc(this)};k().prototype.add=function(r){return this.throwIfDisposed(),Y(this,r)};k().prototype.all=function(r,t){return this.throwIfDisposed(),Bc(this,r,t)};k().prototype.any=function(r,t){return this.throwIfDisposed(),Gc(this,r,t)};k().prototype.argMax=function(r){return this.throwIfDisposed(),Vc(this,r)};k().prototype.argMin=function(r){return this.throwIfDisposed(),Uc(this,r)};k().prototype.asScalar=function(){return this.throwIfDisposed(),N(this.size===1,()=>"The array must have only 1 element."),R(this,[])};k().prototype.asType=function(r){return this.throwIfDisposed(),st(this,r)};k().prototype.as1D=function(){return this.throwIfDisposed(),R(this,[this.size])};k().prototype.as2D=function(r,t){return this.throwIfDisposed(),R(this,[r,t])};k().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),R(this,[r,t,e])};k().prototype.as4D=function(r,t,e,n){return this.throwIfDisposed(),R(this,[r,t,e,n])};k().prototype.as5D=function(r,t,e,n,o){return this.throwIfDisposed(),R(this,[r,t,e,n,o])};k().prototype.asin=function(){return this.throwIfDisposed(),Wc(this)};k().prototype.asinh=function(){return this.throwIfDisposed(),zc(this)};k().prototype.atan=function(){return this.throwIfDisposed(),Hc(this)};k().prototype.atan2=function(r){return this.throwIfDisposed(),qc(this,r)};k().prototype.atanh=function(){return this.throwIfDisposed(),Kc(this)};k().prototype.avgPool=function(r,t,e,n){return this.throwIfDisposed(),su(this,r,t,e,n)};k().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),au(this,r,t)};k().prototype.batchNorm=function(r,t,e,n,o){return this.throwIfDisposed(),Xr(this,r,t,e,n,o)};k().prototype.broadcastTo=function(r){return this.throwIfDisposed(),Yr(this,r)};k().prototype.cast=function(r){return this.throwIfDisposed(),st(this,r)};k().prototype.ceil=function(){return this.throwIfDisposed(),Xc(this)};k().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),Yc(this,r,t)};k().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Rt&&(r=[r]),Ot([this,...r],t)};k().prototype.conv1d=function(r,t,e,n,o,s){return this.throwIfDisposed(),Qc(this,r,t,e,n,o,s)};k().prototype.conv2dTranspose=function(r,t,e,n,o){return this.throwIfDisposed(),Jc(this,r,t,e,n,o)};k().prototype.conv2d=function(r,t,e,n,o,s){return this.throwIfDisposed(),Zr(this,r,t,e,n,o,s)};k().prototype.cos=function(){return this.throwIfDisposed(),tm(this)};k().prototype.cosh=function(){return this.throwIfDisposed(),em(this)};k().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),rm(this,r,t,e)};k().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),nm(this,r,t,e)};k().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),om(this,r,t)};k().prototype.depthwiseConv2d=function(r,t,e,n,o,s){return this.throwIfDisposed(),bo(this,r,t,e,n,o,s)};k().prototype.dilation2d=function(r,t,e,n,o){return this.throwIfDisposed(),sm(this,r,t,e,n,o)};k().prototype.divNoNan=function(r){return this.throwIfDisposed(),im(this,r)};k().prototype.div=function(r){return this.throwIfDisposed(),bt(this,r)};k().prototype.dot=function(r){return this.throwIfDisposed(),um(this,r)};k().prototype.elu=function(){return this.throwIfDisposed(),pu(this)};k().prototype.equal=function(r){return this.throwIfDisposed(),uu(this,r)};k().prototype.erf=function(){return this.throwIfDisposed(),pm(this)};k().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),lm(this,r,t)};k().prototype.exp=function(){return this.throwIfDisposed(),sr(this)};k().prototype.expandDims=function(r){return this.throwIfDisposed(),gr(this,r)};k().prototype.expm1=function(){return this.throwIfDisposed(),cm(this)};k().prototype.fft=function(){return this.throwIfDisposed(),So(this)};k().prototype.flatten=function(){return this.throwIfDisposed(),R(this,[this.size])};k().prototype.floor=function(){return this.throwIfDisposed(),lu(this)};k().prototype.floorDiv=function(r){return this.throwIfDisposed(),iu(this,r)};k().prototype.gather=function(r,t,e){return this.throwIfDisposed(),cu(this,r,t,e)};k().prototype.greaterEqual=function(r){return this.throwIfDisposed(),mu(this,r)};k().prototype.greater=function(r){return this.throwIfDisposed(),Tn(this,r)};k().prototype.ifft=function(){return this.throwIfDisposed(),$n(this)};k().prototype.irfft=function(){return this.throwIfDisposed(),_u(this)};k().prototype.isFinite=function(){return this.throwIfDisposed(),fm(this)};k().prototype.isInf=function(){return this.throwIfDisposed(),dm(this)};k().prototype.isNaN=function(){return this.throwIfDisposed(),hm(this)};k().prototype.leakyRelu=function(r){return this.throwIfDisposed(),fu(this,r)};k().prototype.lessEqual=function(r){return this.throwIfDisposed(),Io(this,r)};k().prototype.less=function(r){return this.throwIfDisposed(),ia(this,r)};k().prototype.localResponseNormalization=function(r,t,e,n){return this.throwIfDisposed(),gm(this,r,t,e,n)};k().prototype.logSigmoid=function(){return this.throwIfDisposed(),xm(this)};k().prototype.logSoftmax=function(r){return this.throwIfDisposed(),ym(this,r)};k().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),gu(this,r,t)};k().prototype.log=function(){return this.throwIfDisposed(),Pr(this)};k().prototype.log1p=function(){return this.throwIfDisposed(),du(this)};k().prototype.logicalAnd=function(r){return this.throwIfDisposed(),Nn(this,r)};k().prototype.logicalNot=function(){return this.throwIfDisposed(),xu(this)};k().prototype.logicalOr=function(r){return this.throwIfDisposed(),yu(this,r)};k().prototype.logicalXor=function(r){return this.throwIfDisposed(),bm(this,r)};k().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),It(this,r,t,e)};k().prototype.maxPool=function(r,t,e,n){return this.throwIfDisposed(),bu(this,r,t,e,n)};k().prototype.max=function(r,t){return this.throwIfDisposed(),Tr(this,r,t)};k().prototype.maximum=function(r){return this.throwIfDisposed(),wu(this,r)};k().prototype.mean=function(r,t){return this.throwIfDisposed(),_n(this,r,t)};k().prototype.min=function(r,t){return this.throwIfDisposed(),aa(this,r,t)};k().prototype.minimum=function(r){return this.throwIfDisposed(),kn(this,r)};k().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),vm(this,r,t)};k().prototype.mod=function(r){return this.throwIfDisposed(),Im(this,r)};k().prototype.mul=function(r){return this.throwIfDisposed(),V(this,r)};k().prototype.neg=function(){return this.throwIfDisposed(),me(this)};k().prototype.norm=function(r,t,e){return this.throwIfDisposed(),Sn(this,r,t,e)};k().prototype.notEqual=function(r){return this.throwIfDisposed(),vu(this,r)};k().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),ua(this,r,t,e)};k().prototype.onesLike=function(){return this.throwIfDisposed(),Cm(this)};k().prototype.pad=function(r,t){return this.throwIfDisposed(),_r(this,r,t)};k().prototype.pool=function(r,t,e,n,o,s){return this.throwIfDisposed(),Sm(this,r,t,e,n,o,s)};k().prototype.pow=function(r){return this.throwIfDisposed(),Or(this,r)};k().prototype.prelu=function(r){return this.throwIfDisposed(),Cu(this,r)};k().prototype.prod=function(r,t){return this.throwIfDisposed(),Nm(this,r,t)};k().prototype.reciprocal=function(){return this.throwIfDisposed(),Dm(this)};k().prototype.relu=function(){return this.throwIfDisposed(),en(this)};k().prototype.relu6=function(){return this.throwIfDisposed(),Tu(this)};k().prototype.reshapeAs=function(r){return this.throwIfDisposed(),R(this,r.shape)};k().prototype.reshape=function(r){return this.throwIfDisposed(),R(this,r)};k().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),tf(this,r,t,e)};k().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),ef(this,r,t,e)};k().prototype.reverse=function(r){return this.throwIfDisposed(),ze(this,r)};k().prototype.rfft=function(){return this.throwIfDisposed(),To(this)};k().prototype.round=function(){return this.throwIfDisposed(),Nu(this)};k().prototype.rsqrt=function(){return this.throwIfDisposed(),Rm(this)};k().prototype.selu=function(){return this.throwIfDisposed(),Fm(this)};k().prototype.separableConv2d=function(r,t,e,n,o,s){return this.throwIfDisposed(),Om(this,r,t,e,n,o,s)};k().prototype.sigmoid=function(){return this.throwIfDisposed(),Cr(this)};k().prototype.sign=function(){return this.throwIfDisposed(),Pm(this)};k().prototype.sin=function(){return this.throwIfDisposed(),Mm(this)};k().prototype.sinh=function(){return this.throwIfDisposed(),Lm(this)};k().prototype.slice=function(r,t){return this.throwIfDisposed(),yt(this,r,t)};k().prototype.softmax=function(r){return this.throwIfDisposed(),Bm(this,r)};k().prototype.softplus=function(){return this.throwIfDisposed(),hu(this)};k().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),Iu(this,r,t)};k().prototype.split=function(r,t){return this.throwIfDisposed(),Mr(this,r,t)};k().prototype.sqrt=function(){return this.throwIfDisposed(),Ae(this)};k().prototype.square=function(){return this.throwIfDisposed(),pe(this)};k().prototype.squaredDifference=function(r){return this.throwIfDisposed(),ku(this,r)};k().prototype.squeeze=function(r){return this.throwIfDisposed(),No(this,r)};k().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Rt?[this,r]:[this,...r];return we(e,t)};k().prototype.step=function(r){return this.throwIfDisposed(),Eu(this,r)};k().prototype.stridedSlice=function(r,t,e,n,o,s,a,u){return this.throwIfDisposed(),Gm(this,r,t,e,n,o,s,a,u)};k().prototype.sub=function(r){return this.throwIfDisposed(),et(this,r)};k().prototype.sum=function(r,t){return this.throwIfDisposed(),St(this,r,t)};k().prototype.tan=function(){return this.throwIfDisposed(),Vm(this)};k().prototype.tanh=function(){return this.throwIfDisposed(),sa(this)};k().prototype.tile=function(r){return this.throwIfDisposed(),Jr(this,r)};k().prototype.toBool=function(){return this.throwIfDisposed(),st(this,"bool")};k().prototype.toFloat=function(){return this.throwIfDisposed(),st(this,"float32")};k().prototype.toInt=function(){return this.throwIfDisposed(),st(this,"int32")};k().prototype.topk=function(r,t){return this.throwIfDisposed(),Wm(this,r,t)};k().prototype.transpose=function(r){return this.throwIfDisposed(),Eo(this,r)};k().prototype.unique=function(r){return this.throwIfDisposed(),zm(this,r)};k().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),Hm(this,r,t)};k().prototype.unstack=function(r){return this.throwIfDisposed(),He(this,r)};k().prototype.where=function(r,t){return this.throwIfDisposed(),We(r,this,t)};k().prototype.zerosLike=function(){return this.throwIfDisposed(),ee(this)};var $o={};At($o,{isBrowser:()=>rb,isMobile:()=>bB,mockIsMobile:()=>yB});function xB(){return typeof navigator<"u"&&navigator!=null}var eb;function yB(r){eb=r}function bB(r){if(eb!==void 0)return eb;if(r||xB()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function rb(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Ke=A();Ke.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Ke.registerFlag("IS_BROWSER",()=>rb());Ke.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Ke.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Ke.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Ke.registerFlag("PROD",()=>!1);Ke.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Ke.getBool("DEBUG"));Ke.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Ke.registerFlag("IS_TEST",()=>!1);Ke.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Ke.getBool("DEBUG"));Ke.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Ke.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Ke.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);var An={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Ce=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(n=>be(n)?n.buffer:n),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let n=0;n<t.length;n++){let o=t[n];n!==t.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+o.byteLength;this.shards.push({buffer:o,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let n=this.findShardForByte(t);if(n===-1)throw new Error(`Could not find start shard for byte ${t}`);let o=e-t,s=new ArrayBuffer(o),a=new Uint8Array(s),u=0;for(let p=n;p<this.shards.length;p++){let i=this.shards[p],c=t+u-i.start,m=u,d=Math.min(e,i.end)-i.start,g=new Uint8Array(i.buffer,c,d-c);if(a.set(g,m),u+=g.length,e<i.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(o){return t<o.start?-1:t>=o.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=wB(this.shards,e);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function wB(r,t){let e=0,n=r.length;for(;e<=n;){let o=Math.floor((n-e)/2)+e,s=t(r[o]);if(s===0)return o;s<0?n=o:e=o+1}return-1}var Ao=4;async function AS(r,t){let e=[],n=[],o=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<o.length;++a){let u=o[a],p=Array.isArray(r)?r[a].tensor:r[u];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${u}': ${p.dtype}`);let i={name:u,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let l=new Promise(async c=>{let m=await p.bytes(),f=m.reduce((h,x)=>h+x.length,0)+Ao*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],v=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(v,g),g+=Ao,d.set(x,g),g+=x.length}c(d)});n.push(l)}else n.push(p.data());t!=null&&(i.group=t),e.push(i)}let s=await Promise.all(n);return{data:CB(s),specs:e}}function rf(r,t){let e=new Ce(r),n={},o=0;for(let s of t){let a=vB(s,(u,p)=>e.slice(o+u,o+p));n[s.name]=DS(s,e.slice(o,o+a)),o+=a}return n}function vB(r,t){let e=gt(r.shape),n;if("quantization"in r){let o=r.quantization;n=An[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<e;s++)o+=Ao+new Uint32Array(t(o,o+Ao))[0];return o}else n=An[r.dtype];return e*n}async function IB(r,t){let e=gt(r.shape),n;if("quantization"in r){let o=r.quantization;n=An[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<e;s++)o+=Ao+new Uint32Array(await t(o,o+Ao))[0];return o}else n=An[r.dtype];return e*n}function DS(r,t){let e=r.name,n=r.dtype,o=r.shape,s=gt(o),a,u=0;if("quantization"in r){let p=r.quantization;if(p.dtype==="uint8"||p.dtype==="uint16"){if(!("min"in p&&"scale"in p))throw new Error(`Weight ${r.name} with quantization ${p.dtype} doesn't have corresponding metadata min and scale.`)}else if(p.dtype==="float16"){if(n!=="float32")throw new Error(`Weight ${r.name} is quantized with ${p.dtype} which only supports weights of type float32 not ${n}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${p.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let i=An[p.dtype],l=p.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(n==="float32")if(p.dtype==="uint8"||p.dtype==="uint16"){a=new Float32Array(l.length);for(let c=0;c<l.length;c++){let m=l[c];a[c]=m*p.scale+p.min}}else if(p.dtype==="float16")a=_B()(l);else throw new Error(`Unsupported quantization type ${p.dtype} for weight type float32.`);else if(n==="int32"){if(p.dtype!=="uint8"&&p.dtype!=="uint16")throw new Error(`Unsupported quantization type ${p.dtype} for weight type int32.`);a=new Int32Array(l.length);for(let c=0;c<l.length;c++){let m=l[c];a[c]=Math.round(m*p.scale+p.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${n}`);u+=s*i}else if(n==="string"){let p=gt(r.shape);a=[];for(let i=0;i<p;i++){let l=new Uint32Array(t.slice(u,u+Ao))[0];u+=Ao;let c=new Uint8Array(t.slice(u,u+l));a.push(c),u+=l}}else{let p=An[n];if(n==="float32")a=new Float32Array(t);else if(n==="int32")a=new Int32Array(t);else if(n==="bool")a=new Uint8Array(t);else if(n==="complex64"){a=new Float32Array(t);let i=new Float32Array(a.length/2),l=new Float32Array(a.length/2);for(let d=0;d<i.length;d++)i[d]=a[d*2],l[d]=a[d*2+1];let c=ve(i,o,"float32"),m=ve(l,o,"float32"),f=Ue(c,m);return c.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${e}': ${n}`);u+=s*p}return ve(a,o,n)}async function ES(r,t,e){let n=new Uint8Array(t);for(;n.byteLength<e;){let{done:o,value:s}=await r.read();if(o&&s==null){let u=e-n.byteLength;throw new Error(`Reader is done but ${u} bytes are still expected`)}let a=new Uint8Array(n.length+s.byteLength);a.set(n,0),a.set(new Uint8Array(s),n.length),n=a}return n.buffer}async function nf(r,t){let e={},n=r.getReader(),o=new ArrayBuffer(0);for(let s of t){let a=await IB(s,async(i,l)=>(o=await ES(n,o,l),o.slice(i,l)));o=await ES(n,o,a);let u=o.slice(0,a);o=o.slice(a);let p=DS(s,u);if(e[s.name]=p,Qy()==="webgpu"){let i=PC();"uploadToGPU"in i&&gt(p.shape)>=A().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&i.uploadToGPU(p.dataId)}}return e}function CB(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let n=new Uint8Array(t),o=0;return e.forEach(s=>{n.set(new Uint8Array(s.buffer),o),o+=s.byteLength}),n.buffer}var nb=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function $S(r){return nb?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function RS(r){if(nb)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let n=0,o=t.length;n<o;n++)e+=String.fromCharCode(t[n]);return btoa(e)}function FS(r){if(nb){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<t.length;++n)e.set([t.charCodeAt(n)],n);return e.buffer}function OS(r){return Ce.join(r)}function ob(r){let t="/";for(r=r.trim();r.endsWith(t);)r=r.slice(0,r.length-1);let e=r.split(t);return e[e.length-1]}function of(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function sb(r,t,e){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=t,n.weightData=e}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function Au(r,t){let e,n;return r.weightsManifest!=null&&([e,n]=await t(r.weightsManifest)),sb(r,e,n)}function rn(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:$S(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:$S(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Ce(r.weightData).byteLength}}function Vp(r){let t=[];for(let e of r)t.push(...e.weights);return t}function SB(){let r=e=>{let n=e<<13,o=0;for(;!(n&8388608);)o-=8388608,n<<=1;return n&=-8388609,o+=947912704,n|o},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function TB(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function NB(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function _B(){let r=SB(),t=TB(),e=NB();return n=>{let o=new ArrayBuffer(4*n.length),s=new Uint32Array(o);for(let a=0;a<n.length;a++){let u=n[a],p=r[e[u>>10]+(u&1023)]+t[u>>10];s[a]=p}return new Float32Array(o)}}var fe=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,n){let o=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let u=a(t,n);u!==null&&o.push(u)}),o}},PS=r=>fe.registerSaveRouter(r),MS=r=>fe.registerLoadRouter(r),LS=r=>fe.getSaveHandlers(r),BS=(r,t)=>fe.getLoadHandlers(r,t);var ab="tensorflowjs",ib=1,ha="models_store",Do="model_info_store";function GS(){if(!A().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function ub(r){let t=r.result;t.createObjectStore(ha,{keyPath:"modelPath"}),t.createObjectStore(Do,{keyPath:"modelPath"})}var nn=class{constructor(t){if(this.indexedDB=GS(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((n,o)=>{let s=this.indexedDB.open(ab,ib);s.onupgradeneeded=()=>ub(s),s.onsuccess=()=>{let a=s.result;if(e==null){let u=a.transaction(ha,"readonly"),i=u.objectStore(ha).get(this.modelPath);i.onsuccess=()=>{if(i.result==null)return a.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(i.result.modelArtifacts)},i.onerror=l=>(a.close(),o(i.error)),u.oncomplete=()=>a.close()}else{e.weightData=Ce.join(e.weightData);let u=rn(e),p=a.transaction(Do,"readwrite"),i=p.objectStore(Do),l;try{l=i.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(m){return o(m)}let c;l.onsuccess=()=>{c=a.transaction(ha,"readwrite");let m=c.objectStore(ha),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:u})}catch(d){return o(d)}f.onsuccess=()=>n({modelArtifactsInfo:u}),f.onerror=d=>{i=p.objectStore(Do);let g=i.delete(this.modelPath);g.onsuccess=()=>(a.close(),o(f.error)),g.onerror=h=>(a.close(),o(f.error))}},l.onerror=m=>(a.close(),o(l.error)),p.oncomplete=()=>{c==null?a.close():c.oncomplete=()=>a.close()}}},s.onerror=a=>o(s.error)})}};nn.URL_SCHEME="indexeddb://";var VS=r=>A().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(nn.URL_SCHEME)?kB(r.slice(nn.URL_SCHEME.length)):null;fe.registerSaveRouter(VS);fe.registerLoadRouter(VS);function kB(r){return new nn(r)}function EB(r){return r.startsWith(nn.URL_SCHEME)?r.slice(nn.URL_SCHEME.length):r}var sf=class{constructor(){this.indexedDB=GS()}async listModels(){return new Promise((t,e)=>{let n=this.indexedDB.open(ab,ib);n.onupgradeneeded=()=>ub(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(Do,"readonly"),u=s.objectStore(Do).getAll();u.onsuccess=()=>{let p={};for(let i of u.result)p[i.modelPath]=i.modelArtifactsInfo;t(p)},u.onerror=p=>(o.close(),e(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>e(n.error)})}async removeModel(t){return t=EB(t),new Promise((e,n)=>{let o=this.indexedDB.open(ab,ib);o.onupgradeneeded=()=>ub(o),o.onsuccess=()=>{let s=o.result,a=s.transaction(Do,"readwrite"),u=a.objectStore(Do),p=u.get(t),i;p.onsuccess=()=>{if(p.result==null)return s.close(),n(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let l=u.delete(t),c=()=>{i=s.transaction(ha,"readwrite");let f=i.objectStore(ha).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>n(p.error)};l.onsuccess=c,l.onerror=m=>(c(),s.close(),n(p.error))}},p.onerror=l=>(s.close(),n(p.error)),a.oncomplete=()=>{i==null?s.close():i.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};var Dn="/",Du="tensorflowjs_models",US="info",$B="model_topology",AB="weight_specs",DB="weight_data",RB="model_metadata";function WS(r){return{info:[Du,r,US].join(Dn),topology:[Du,r,$B].join(Dn),weightSpecs:[Du,r,AB].join(Dn),weightData:[Du,r,DB].join(Dn),modelMetadata:[Du,r,RB].join(Dn)}}function zS(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function FB(r){let t=r.split(Dn);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Dn)}function OB(r){return r.startsWith(on.URL_SCHEME)?r.slice(on.URL_SCHEME.length):r}var on=class{constructor(t){if(!A().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=WS(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),n=JSON.stringify(t.weightSpecs),o=rn(t),s=Ce.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,RS(s));let a={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:o}}catch{throw zS(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);e.format=u.format,e.generatedBy=u.generatedBy,e.convertedBy=u.convertedBy,u.signature!=null&&(e.signature=u.signature),u.userDefinedMetadata!=null&&(e.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(e.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(e.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(e.trainingConfig=u.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=FS(a),e}};on.URL_SCHEME="localstorage://";var HS=r=>A().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(on.URL_SCHEME)?PB(r.slice(on.URL_SCHEME.length)):null;fe.registerSaveRouter(HS);fe.registerLoadRouter(HS);function PB(r){return new on(r)}var af=class{constructor(){N(A().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),N(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=Du+Dn,n=Dn+US;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(e)&&s.endsWith(n)){let a=FB(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=OB(t);let e=WS(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let n=JSON.parse(this.LS.getItem(e.info));return zS(e),n}};var Ru="://",Lr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){N(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Ru)&&(t=t.slice(0,t.indexOf(Ru))),N(t.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();N(n.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),n.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function uf(r){if(r.indexOf(Ru)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Lr.getSchemes().join(",")}`);return{scheme:r.split(Ru)[0],path:r.split(Ru)[1]}}async function qS(r,t,e=!1){N(r!==t,()=>`Old path and new path are the same: '${r}'`);let n=fe.getLoadHandlers(r);N(n.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),N(n.length<2,()=>`Copying failed because more than one (${n.length}) load handlers for source URL ${r}.`);let o=n[0],s=fe.getSaveHandlers(t);N(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),N(s.length<2,()=>`Copying failed because more than one (${n.length}) save handlers for destination URL ${t}.`);let a=s[0],u=uf(r).scheme,p=uf(r).path,i=u===uf(r).scheme,l=await o.load();e&&i&&await Lr.getManager(u).removeModel(p);let c=await a.save(l);return e&&!i&&await Lr.getManager(u).removeModel(p),c.modelArtifactsInfo}async function KS(){let r=Lr.getSchemes(),t={};for(let e of r){let n=await Lr.getManager(e).listModels();for(let o in n){let s=e+Ru+o;t[s]=n[o]}}return t}async function jS(r){let t=uf(r);return Lr.getManager(t.scheme).removeModel(t.path)}async function XS(r,t){return qS(r,t,!1)}async function YS(r,t){return qS(r,t,!0)}var pb=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!A().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return kc(t)}};if(A().get("IS_BROWSER")){A().setPlatform("browser",new pb);try{Lr.registerManager(on.URL_SCHEME,new af)}catch{}try{Lr.registerManager(nn.URL_SCHEME,new sf)}catch{}}var MB={importFetch:()=>QS()},lb;var cb=class{constructor(){this.util=ZS(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return A().global.fetch!=null?A().global.fetch(t,e):(lb==null&&(lb=MB.importFetch()),lb(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};A().get("IS_NODE")&&!A().get("IS_BROWSER")&&A().setPlatform("node",new cb);My();var LB={buffer:xt,cast:st,clone:or,print:Tm};sI(LB);var BB=new Map,GB=new Map,pf=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},mb=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function JS(r,t,e){N(r.className!=null,()=>"Class being registered does not have the static className property defined."),N(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),N(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let n=e,o=t+">"+n;return mb.register(r),BB.set(o,r),GB.set(r,o),r}var Le=class extends pf{minimize(t,e=!1,n){let{value:o,grads:s}=this.computeGradients(t,n);if(n!=null){let a=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(a)}else this.applyGradients(s);return Zt(s),e?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Wy(t,e)}dispose(){this.iterations_!=null&&Zt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:rt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Le,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Fu=class extends Le{static get className(){return"Adadelta"}constructor(t,e,n=null){super(),this.learningRate=t,this.rho=e,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=S.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(n=>n.name):Object.keys(t)).forEach((n,o)=>{let s=S.registeredVariables[n],a=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:pt(()=>ee(s).variable(a))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:pt(()=>ee(s).variable(a))});let u=Array.isArray(t)?t[o].tensor:t[n];if(u==null)return;let p=this.accumulatedGrads[o].variable,i=this.accumulatedUpdates[o].variable;pt(()=>{let l=Y(V(p,this.rho),V(pe(u),1-this.rho)),c=V(bt(Ae(Y(i,this.epsilon)),Ae(Y(p,this.epsilon))),u),m=Y(V(i,this.rho),V(pe(c),1-this.rho));p.assign(l),i.assign(m);let f=Y(V(c,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Zt(this.accumulatedGrads.map(t=>t.variable)),Zt(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,n=!1;this.accumulatedGrads=t.slice(0,e).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=t.slice(e,e*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var Ou=class extends Le{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(n=>n.name):Object.keys(t)).forEach((n,o)=>{let s=S.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:pt(()=>Qr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[o].tensor:t[n];if(a==null)return;let u=this.accumulatedGrads[o].variable;pt(()=>{let p=Y(u,pe(a));u.assign(p);let i=Y(V(bt(a,Ae(Y(p,S.backend.epsilon()))),-this.learningRate),s);s.assign(i)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Zt(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(n=>({originalName:n.name,variable:n.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var Pu=class extends Le{static get className(){return"Adam"}constructor(t,e,n,o=null){super(),this.learningRate=t,this.beta1=e,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],pt(()=>{this.accBeta1=rt(e).variable(),this.accBeta2=rt(n).variable()}),o==null&&(this.epsilon=S.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(n=>n.name):Object.keys(t);pt(()=>{let n=et(1,this.accBeta1),o=et(1,this.accBeta2);e.forEach((s,a)=>{let u=S.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:pt(()=>ee(u).variable(p))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:pt(()=>ee(u).variable(p))});let i=Array.isArray(t)?t[a].tensor:t[s];if(i==null)return;let l=this.accumulatedFirstMoment[a].variable,c=this.accumulatedSecondMoment[a].variable,m=Y(V(l,this.beta1),V(i,1-this.beta1)),f=Y(V(c,this.beta2),V(pe(i),1-this.beta2)),d=bt(m,n),g=bt(f,o);l.assign(m),c.assign(f);let h=Y(V(bt(d,Y(Ae(g),this.epsilon)),-this.learningRate),u);u.assign(h)}),this.accBeta1.assign(V(this.accBeta1,this.beta1)),this.accBeta2.assign(V(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Zt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Zt(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),pt(()=>{this.accBeta1.assign(Or(this.beta1,this.iterations_+1)),this.accBeta2.assign(Or(this.beta2,this.iterations_+1))});let e=t.length/2,n=!1;this.accumulatedFirstMoment=t.slice(0,e).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var Mu=class extends Le{static get className(){return"Adamax"}constructor(t,e,n,o=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],pt(()=>{this.iteration=rt(0).variable(),this.accBeta1=rt(e).variable()}),o==null&&(this.epsilon=S.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(n=>n.name):Object.keys(t);pt(()=>{let n=et(1,this.accBeta1),o=bt(-this.learningRate,Y(V(this.iteration,this.decay),1));e.forEach((s,a)=>{let u=S.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ee(u).variable(p)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:ee(u).variable(p)});let i=Array.isArray(t)?t[a].tensor:t[s];if(i==null)return;let l=this.accumulatedFirstMoment[a].variable,c=this.accumulatedWeightedInfNorm[a].variable,m=Y(V(l,this.beta1),V(i,1-this.beta1)),f=V(c,this.beta2),d=ue(i),g=wu(f,d);l.assign(m),c.assign(g);let h=Y(V(bt(o,n),bt(m,Y(g,this.epsilon))),u);u.assign(h)}),this.iteration.assign(Y(this.iteration,1)),this.accBeta1.assign(V(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Zt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Zt(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var Ro=class extends Le{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(n=>n.name):Object.keys(t)).forEach((n,o)=>{let s=Array.isArray(t)?t[o].tensor:t[n];if(s==null)return;let a=S.registeredVariables[n];pt(()=>{let u=Y(V(this.c,s),a);a.assign(u)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=qe(rt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var Lu=class extends Ro{static get className(){return"Momentum"}constructor(t,e,n=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=n,this.accumulations=[],this.m=rt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(n=>n.name):Object.keys(t)).forEach((n,o)=>{let s=S.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:pt(()=>ee(s).variable(!1))});let a=this.accumulations[o].variable,u=Array.isArray(t)?t[o].tensor:t[n];u!=null&&pt(()=>{let p,i=Y(V(this.m,a),u);this.useNesterov?p=Y(V(this.c,Y(u,V(i,this.m))),s):p=Y(V(this.c,i),s),a.assign(i),s.assign(p)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Zt(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(n=>({originalName:n.name,variable:n.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var Bu=class extends Le{static get className(){return"RMSProp"}constructor(t,e=.9,n=0,o=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=S.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(n=>n.name):Object.keys(t)).forEach((n,o)=>{let s=S.registeredVariables[n],a=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:pt(()=>ee(s).variable(a))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:pt(()=>ee(s).variable(a))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:pt(()=>ee(s).variable(a))});let u=Array.isArray(t)?t[o].tensor:t[n];if(u==null)return;let p=this.accumulatedMeanSquares[o].variable,i=this.accumulatedMoments[o].variable;pt(()=>{let l=Y(V(p,this.decay),V(pe(u),1-this.decay));if(this.centered){let c=this.accumulatedMeanGrads[o].variable,m=Y(V(c,this.decay),V(u,1-this.decay)),f=bt(V(u,this.learningRate),Ae(et(l,Y(pe(m),this.epsilon)))),d=Y(V(i,this.momentum),f);p.assign(l),c.assign(m),i.assign(d);let g=et(s,d);s.assign(g)}else{let c=Y(V(p,this.decay),V(pe(u),1-this.decay)),m=Y(V(i,this.momentum),bt(V(u,this.learningRate),Ae(Y(c,this.epsilon))));p.assign(c),i.assign(m);let f=et(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Zt(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Zt(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Zt(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,n=!1;this.accumulatedMeanSquares=t.slice(0,e).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=t.slice(e,e*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var UB=[Fu,Ou,Pu,Mu,Lu,Bu,Ro];function t0(){for(let r of UB)JS(r)}var zp={};At(zp,{CompositeArrayBuffer:()=>Ce,browserFiles:()=>r0,browserHTTPRequest:()=>a0,concatenateArrayBuffers:()=>OS,copyModel:()=>XS,decodeWeights:()=>rf,decodeWeightsStream:()=>nf,encodeWeights:()=>AS,fromMemory:()=>i0,fromMemorySync:()=>yb,getLoadHandlers:()=>BS,getModelArtifactsForJSON:()=>Au,getModelArtifactsForJSONSync:()=>sb,getModelArtifactsInfoForJSON:()=>rn,getSaveHandlers:()=>LS,getWeightSpecs:()=>Vp,http:()=>cf,isHTTPScheme:()=>lf,listModels:()=>KS,loadWeights:()=>o0,moveModel:()=>YS,registerLoadRouter:()=>MS,registerSaveRouter:()=>PS,removeModel:()=>jS,weightsLoaderFactory:()=>gb,withSaveHandler:()=>u0,withSaveHandlerSync:()=>p0});var WB="model",zB=".json",HB=".weights.bin";function e0(r){return new Promise(t=>setTimeout(t)).then(r)}var Gu=class r{constructor(t){if(!A().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=WB),this.modelJsonFileName=t+zB,this.weightDataFileName=t+HB}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Ce.join(t.weightData),n=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=of(t,o),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=a,await e0(()=>u.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let p=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;p.download=this.weightDataFileName,p.href=n,await e0(()=>p.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:rn(t)}}}};Gu.URL_SCHEME="downloads://";var fb=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let n=new FileReader;n.onload=o=>{let s=JSON.parse(o.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=Au(s,i=>this.loadWeights(i));t(p)},n.onerror=o=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),n.readAsText(this.jsonFile)})}loadWeights(t){let e=[],n=[];for(let a of t)e.push(...a.weights),n.push(...a.paths);let o=this.checkManifestAndWeightFiles(t),s=n.map(a=>this.loadWeightsFile(a,o[a]));return Promise.all(s).then(a=>[e,a])}loadWeightsFile(t,e){return new Promise((n,o)=>{let s=new FileReader;s.onload=a=>{let u=a.target.result;n(u)},s.onerror=a=>o(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],n=this.weightsFiles.map(s=>ob(s.name)),o={};for(let s of t)s.paths.forEach(a=>{let u=ob(a);if(e.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(e.push(u),n.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);o[a]=this.weightsFiles[n.indexOf(u)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return o}},qB=r=>A().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Gu.URL_SCHEME)?KB(r.slice(Gu.URL_SCHEME.length)):null;fe.registerSaveRouter(qB);function KB(r="model"){return new Gu(r)}function r0(r){return new fb(r)}function db(r,t,e,n){a(r),e=e??0,n=n??1,u(e,n);let o=0,s=p=>(p.then(i=>{let l=e+ ++o/r.length*(n-e);return t(l),i}),p);function a(p){N(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function u(p,i){N(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),N(i>=0&&i<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${i}`),N(i>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${i}`)}return Promise.all(r.map(s))}async function hb(r,t){t==null&&(t={});let e=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,n=r.map(c=>e(c,t.requestInit,{isBinary:!0})),u=(t.onProgress==null?await Promise.all(n):await db(n,t.onProgress,0,.5)).map(c=>c.arrayBuffer());return t.onProgress==null?await Promise.all(u):await db(u,t.onProgress,.5,1)}function n0(r,t){var e;let n=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,o=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async a=>{for(var u;o<r.length;){s||(s=(await n(r[o],t.requestInit,{isBinary:!0})).body.getReader());let{done:p,value:i}=await s.read();if(p){o++,s=void 0,(u=t.onProgress)===null||u===void 0||u.call(t,o/r.length);continue}a.enqueue(i);return}a.close()}})}async function o0(r,t="",e,n){return gb(a=>hb(a,{requestInit:n}))(r,t,e)}function gb(r){return async(t,e="",n)=>{let o=t.map(()=>!1),s={},a=n!=null?n.map(()=>!1):[],u=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,v=An[x]*gt(h.shape),C=()=>{o[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:v})};n!=null?n.forEach((_,$)=>{_===h.name&&(C(),a[$]=!0)}):C(),u.push(h.name),g+=v})}),!a.every(f=>f)){let f=n.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}let p=o.reduce((f,d,g)=>(d&&f.push(g),f),[]),i=[];p.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;i.push(g)})});let l=await r(i),c={},m=0;return p.forEach(f=>{let d=t[f].paths.length,g=new Ce(l.slice(m,m+d));s[f].forEach(x=>{let v=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),C=rf(v,[x.manifestEntry]);for(let _ in C)c[_]=C[_]}),m+=d}),c}}var jB="application/octet-stream",XB="application/json",Up=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(N(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=A().platform.fetch,N(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&N(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],o=of(t,n);if(e.body.append("model.json",new Blob([JSON.stringify(o)],{type:XB}),"model.json"),t.weightData!=null){let a=Ce.join(t.weightData);e.body.append("model.weights.bin",new Blob([a],{type:jB}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:rn(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let n=e.modelTopology,o=e.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Au(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),n=Vp(t.weightsManifest),o=()=>n0(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=YB(e),s=this.weightPathPrefix||n,a=[],u=[];for(let p of t)for(let i of p.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(i)):a.push(s+i+o);return this.weightUrlConverter&&a.push(...await Promise.all(u)),a}async loadWeights(t){let e=await this.getWeightUrls(t),n=Vp(t),o=await hb(e,this.loadOptions);return[n,o]}};Up.URL_SCHEME_REGEX=/^https?:\/\//;function YB(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),n=r.substring(0,t),o=e>t?r.substring(e):"";return[n+"/",o]}function lf(r){return r.match(Up.URL_SCHEME_REGEX)!=null}var s0=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(n=>lf(n)):e=lf(r),e)return cf(r,t)}return null};fe.registerSaveRouter(s0);fe.registerLoadRouter(s0);function cf(r,t){return new Up(r,t)}function a0(r,t){return cf(r,t)}var Wp=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},mf=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},xb=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function i0(r,t,e,n){let o=arguments;return new xb(yb(...o))}function yb(r,t,e,n){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Wp(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Wp({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Wp({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:n}))}function u0(r){return new mf(r)}function p0(r){return new mf(r)}function QB(r,t,e){let n=w(r,"labels","confusionMatrix"),o=w(t,"predictions","confusionMatrix");N(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),N(n.rank===1,()=>`Expected the rank of labels to be 1, but got ${n.rank}`),N(o.rank===1,()=>`Expected the rank of predictions to be 1, but got ${o.rank}`),N(n.shape[0]===o.shape[0],()=>`Mismatch in the number of examples: ${n.shape[0]} vs. ${o.shape[0]}. Labels and predictions should have the same number of elements.`),N(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=ua(st(n,"int32"),e),a=ua(st(o,"int32"),e),u=Eo(s),p=It(u,a);return st(p,"int32")}var ZB=I({confusionMatrix_:QB});var bb={};At(bb,{draw:()=>iG,fromPixels:()=>uG,fromPixelsAsync:()=>oG,toPixels:()=>aG});var ga,l0=!1;function c0(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,n=!1,o=!1,s=!1,a=!1,u=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)n=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)o=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)u=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Zi(Ap,S.backendName)!=null){let d={pixels:r},g={numChannels:t};return S.runKernel(Ap,d,g)}let[i,l]=o?[r.videoWidth,r.videoHeight]:[r.width,r.height],c;if(a)c=r.getContext("2d").getImageData(0,0,i,l).data;else if(n||e)c=r.data;else if(s||o||u){if(ga==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")ga=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ga=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ga.canvas.width=i,ga.canvas.height=l,ga.drawImage(r,0,0,i,l),c=ga.getImageData(0,0,i,l).data}let m;if(t===4)m=new Int32Array(c);else{let d=i*l;m=new Int32Array(d*t);for(let g=0;g<d;g++)for(let h=0;h<t;++h)m[g*t+h]=c[g*4+h]}return Um(m,[l,i,t],"int32")}function tG(r){return r!=null&&r.data instanceof Uint8Array}function eG(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function rG(r){return r!=null&&r.width!==0&&r.height!==0}function nG(r){return eG()&&!(r instanceof ImageBitmap)&&rG(r)&&!tG(r)}async function oG(r,t=3){let e=null;if(A().getBool("WRAP_TO_IMAGEBITMAP")&&nG(r)){let n;try{n=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{n=null}n!=null&&n.width===r.width&&n.height===r.height?e=n:e=r}else e=r;return c0(e,t)}function m0(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function sG(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function aG(r,t){let e=w(r,"img","toPixels");if(!(r instanceof Rt)){let i=e;e=st(i,"int32"),i.dispose()}m0(e);let[n,o]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],a=await e.data(),u=e.dtype==="float32"?255:1,p=new Uint8ClampedArray(o*n*4);for(let i=0;i<n*o;++i){let l=[0,0,0,255];for(let m=0;m<s;m++){let f=a[i*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(l[0]=f*u,l[1]=f*u,l[2]=f*u):l[m]=f*u}let c=i*4;p[c+0]=Math.round(l[0]),p[c+1]=Math.round(l[1]),p[c+2]=Math.round(l[2]),p[c+3]=Math.round(l[3])}if(t!=null){l0||Zi(Iy,S.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),l0=!0),t.width=o,t.height=n;let i=t.getContext("2d"),l=new ImageData(p,o,n);i.putImageData(l,0,0)}return e!==r&&e.dispose(),p}function iG(r,t,e){let n=w(r,"img","draw");if(!(r instanceof Rt)){let a=n;n=st(a,"int32"),a.dispose()}m0(n),sG(e?.imageOptions);let o={image:n},s={canvas:t,options:e};S.runKernel(Iy,o,s)}var uG=I({fromPixels_:c0});var ff={};At(ff,{prepareAndValidate:()=>f0});function f0(r,t){let e=r.shape.length,n=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[n-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[n-1]} vs. ${e}`);if(gt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=t.shape,s=o[o.length-1],a=1;for(let c=0;c<o.length-1;++c)a*=o[c];let u=r.shape,p=o.slice();p.pop();let i=1;for(let c=s;c<e;++c)i*=u[c],p.push(u[c]);let l=[...zr(r.shape).map(c=>c/i),1].slice(0,s);return[p,a,i,l]}var se={};At(se,{assertParamsValid:()=>lG,computeFlatOffset:()=>hG,computeOutShape:()=>mG,getNormalizedAxes:()=>fG,isSliceContinous:()=>dG,maskToAxes:()=>cG,parseSliceParams:()=>gG,sliceInfo:()=>xG,startForAxis:()=>v0,startIndicesWithElidedDims:()=>y0,stopForAxis:()=>I0,stopIndicesWithElidedDims:()=>b0,stridesForAxis:()=>w0,stridesWithElidedDims:()=>h0});var wb=-2,pG=-1;function lG(r,t,e){let n=r.shape.length;N(n===t.length,()=>`Error in slice${n}D: Length of begin ${t} must match the rank of the array (${n}).`),N(n===e.length,()=>`Error in slice${n}D: Length of size ${e} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)N(t[o]+e[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${t[o]+e[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function cG(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function mG(r,t,e){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((t[o]-r[o])/e[o]);return n}function h0(r,t,e,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<e;s++)s===0?o[t]=1:(o.splice(t,0,1),o.pop());return o}function g0(r,t,e){return e<=r?e:e-(t-1)}function x0(r,t){let e=[];for(let n=0;n<r;n++)e.push(t+n);return e}function fG(r,t,e,n,o,s,a,u,p){let i=r.length,l=new Array(i),c=new Array(i),m=new Array(i);if(t.length&&e>0){let f=t[0],d=e+1;l=y0(a,f,d,n,r),c=b0(u,f,d,o,r),m=h0(s,f,d,r)}else for(let f=0;f<i;f++)l[f]=v0(a,n,s,r,f,p),c[f]=I0(u,o,s,r,f,p),m[f]=w0(s,f,p);return{begin:l,end:c,strides:m}}function y0(r,t,e,n,o){let s=[...o],a=x0(e,t);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=0;else{let p=g0(t,e,u),i=n[p];r&1<<p&&(i=0),s[u]=i}return s}function b0(r,t,e,n,o){let s=[...o],a=x0(e,t);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let p=g0(t,e,u),i=n[p];r&1<<p&&(i=Number.MAX_SAFE_INTEGER),s[u]=i}for(let u=0;u<s.length;u++){let p=o[u];s[u]<0&&(s[u]+=p),s[u]=Ba(0,s[u],o[u])}return s}function w0(r,t,e){let n=r[t];return(e&1<<t||n==null)&&(n=1),n}function v0(r,t,e,n,o,s){let a=t[o],u=e[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=n[o];return a<0&&(a+=p),a=Ba(0,a,p-1),a}function I0(r,t,e,n,o,s){let a=t[o],u=e[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=n[o];return a<0&&(a+=p),u>0?a=Ba(0,a,p):a=Ba(-1,a,p-1),a}function dG(r,t,e){let n=e.length;for(let o=0;o<e.length;o++)if(e[o]>1){n=o;break}for(let o=n+1;o<e.length;o++)if(t[o]>0||e[o]!==r[o])return!1;return!0}function hG(r,t){let e=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)e+=r[n]*t[n];return e}function gG(r,t,e){let n,o=r.shape.length;typeof t=="number"?n=[t,...new Array(o-1).fill(0)]:t.length<o?n=t.concat(new Array(o-t.length).fill(0)):n=t.slice(),n.forEach(a=>{N(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(o).fill(-1):typeof e=="number"?s=[e,...new Array(o-1).fill(-1)]:e.length<o?s=e.concat(new Array(o-e.length).fill(-1)):s=e,s=s.map((a,u)=>a>=0?a:(N(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function xG(r,t,e,n,o,s,a,u,p){let i;if(n==null?(i=new Array(t.length),i.fill(1)):i=n,a!=null&&a&a-1)throw new Error("Multiple ellipses in slice is not allowed.");let l=!1,c={dims:i.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:i.slice(),beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:p};for(let C=0;C<c.dims;C++)l&&1<<C&u&&c.numAddAxisAfterEllipsis++,1<<C&a&&(l=!0);l||(c.ellipsisMask|=1<<c.dims,c.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};yG(c,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let C=0;C<r.length;++C){if(m.strides[C]===0)throw Error(`strides[${C}] must be non-zero`);let _=!!(m.shrinkAxisMask&1<<C),$=r[C];if($===-1){h.push(_?1:-1);continue}let D=[m.beginMask&1<<C,m.endMask&1<<C],F=[m.strides[C]>0?0:-1,m.strides[C]>0?$:$-1];if(_&&m.strides[C]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[C]===1;let P=!!(m.beginMask&1<<C&&m.endMask&1<<C);if(m.beginValid&&m.endValid){if(_){let H=m.begin[C]<0?$+m.begin[C]:m.begin[C];if(m.begin[C]=H,m.end[C]=m.begin[C]+1,H<0||H>=$)throw Error(`slice index ${m.begin[C]} of dimension ${C} out of bounds.`)}else m.begin[C]=d0(m.begin[C],0,m.strides[C],$,D,F),m.end[C]=d0(m.end[C],1,m.strides[C],$,D,F);let U=m.strides[C]===1&&m.begin[C]===0&&m.end[C]===$;f=f&&U,d=d&&(C===0&&m.strides[C]===1||U)}else f=f&&m.strides[C]===1&&P,d=d&&(C===0&&m.strides[C]===1||P);let L,B=!1;if(m.beginValid&&m.endValid?(L=m.end[C]-m.begin[C],B=!0):_?(L=1,B=!0):P&&$>=0&&(m.strides[C]<0?L=-$:L=$,B=!0),B){let U;L===0||L<0!=m.strides[C]<0?U=0:U=Math.trunc(L/m.strides[C])+(L%m.strides[C]!==0?1:0),h.push(U)}else h.push(-1)}for(let C=0;C<m.finalShapeGatherIndices.length;++C){let _=m.finalShapeGatherIndices[C];_>=0?x.push(h[_]):_===wb&&x.push(1)}return{finalShapeSparse:x.filter((C,_)=>m.finalShapeGatherIndices[_]!==wb),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function yG(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(t.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<o;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=n}else if(1<<n&r.newAxisMask)t.finalShapeGatherIndices.push(wb),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[n]),r.end!=null&&(t.end[e]=r.end[n]),t.strides[e]=r.strides[n],r.beginMask&1<<n&&(t.beginMask|=1<<e),r.endMask&1<<n&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<n?(t.finalShapeGatherIndices.push(pG),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(n)),t.inputShapeGatherIndicesSparse[e]=n,e++}}function d0(r,t,e,n,o,s){if(o[t])return e>0?s[t]:s[t+1&1];{let a=r<0?n+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var wG=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function vb(){return new Promise(r=>wG(()=>r()))}var T={};At(T,{ERF_A1:()=>MG,ERF_A2:()=>LG,ERF_A3:()=>BG,ERF_A4:()=>GG,ERF_A5:()=>VG,ERF_P:()=>PG,PARALLELIZE_THRESHOLD:()=>df,RowPartitionType:()=>sn,SELU_SCALE:()=>OG,SELU_SCALEALPHA:()=>FG,applyActivation:()=>fa,assertAndGetBroadcastShape:()=>Nt,assertAxesAreInnerMostDims:()=>AP,assertParamsConsistent:()=>vG,assignToTypedArray:()=>KG,axesAreInnerMostDims:()=>Uy,calculateShapes:()=>$C,checkEinsumDimSizes:()=>JG,checkPadOnDimRoundingMode:()=>te,combineLocations:()=>RI,combineRaggedTensorToTensorShapes:()=>CG,complexWithEvenIndex:()=>zG,complexWithOddIndex:()=>HG,computeConv2DInfo:()=>oa,computeConv3DInfo:()=>mI,computeDefaultPad:()=>Vy,computeDilation2DInfo:()=>SO,computeOptimalWindowSize:()=>_G,computeOutAndReduceShapes:()=>$P,computeOutShape:()=>IG,computePool2DInfo:()=>Gy,computePool3DInfo:()=>TO,convertConv2DDataFormat:()=>fI,decodeEinsumEquation:()=>QG,eitherStridesOrDilationsAreOne:()=>$e,expandShapeToKeepDim:()=>Cn,exponent:()=>XG,exponents:()=>jG,fromStringArrayToUint8:()=>wV,fromUint8ToStringArray:()=>bV,getAxesPermutation:()=>DP,getBroadcastDims:()=>AI,getComplexWithIndex:()=>qG,getEinsumComputePath:()=>tV,getEinsumPermutation:()=>ZG,getFusedBiasGradient:()=>ma,getFusedDyActivation:()=>ca,getImageCenter:()=>kG,getInnerMostAxes:()=>FP,getPermuted:()=>$G,getRaggedRank:()=>TG,getReductionAxes:()=>am,getReshaped:()=>EG,getReshapedPermuted:()=>AG,getRowPartitionTypesHelper:()=>SG,getSliceBeginCoords:()=>DG,getSliceSize:()=>RG,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>oV,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>sV,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>aV,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>pV,getSparseReshapeInputOutputMismatchErrorMessage:()=>cV,getSparseReshapeInputOutputMultipleErrorMessage:()=>lV,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>iV,getSparseReshapeNegativeOutputDimErrorMessage:()=>uV,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>hV,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>mV,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>fV,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>dV,getUndoAxesPermutation:()=>RP,isIdentityPermutation:()=>eV,log:()=>zF,mergeRealAndImagArrays:()=>UG,prepareAndValidate:()=>f0,prepareSplitSize:()=>nV,segment_util:()=>Cb,shouldFuse:()=>da,slice_util:()=>se,splitRealAndImagArrays:()=>WG,stridesOrDilationsArePositive:()=>Kr,tupleValuesAreOne:()=>na,upcastType:()=>Ee,validateDefaultValueShape:()=>NG,validateInput:()=>$u,validateUpdateShape:()=>Yy,warn:()=>wn});function vG(r,t){let e=r[0].length;r.forEach((o,s)=>{N(o.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),N(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let n=r[0];r.forEach((o,s)=>{for(let a=0;a<e;a++)N(a===t||o[a]===n[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function IG(r,t){let e=r[0].slice();for(let n=1;n<r.length;n++)e[t]+=r[n][t];return e}var sn;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(sn||(sn={}));function CG(r,t,e){let n=new Array;if(e==null&&t==null)return n;if(t==null)for(;n.length<r+e.length;)n.push(-1);else n=t.slice();if(e==null)return n;if(r+e.length!==n.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${n.length}`);for(let o=1;o<e.length;++o){let s=e[o],a=n[n.length-e.length+o],u=n[a];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[a]=s}return n}function SG(r){let t={FIRST_DIM_SIZE:sn.FIRST_DIM_SIZE,VALUE_ROWIDS:sn.VALUE_ROWIDS,ROW_LENGTHS:sn.ROW_LENGTHS,ROW_SPLITS:sn.ROW_SPLITS,ROW_LIMITS:sn.ROW_LIMITS,ROW_STARTS:sn.ROW_STARTS},e=[];for(let n of r)if(n in t)e.push(t[n]);else break;return e}function TG(r){return r.length===0?0:r[0]===sn.FIRST_DIM_SIZE?r.length-1:r.length}function NG(r,t){if(r==null||t==null)return;let e=r.length,n=t.length;if(e>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(e,n-1);++o){let s=r[o],a=t[o+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${a}`)}}var df=30;function _G(r){return r<=df?r:Ua(r,Math.floor(Math.sqrt(r)))}function kG(r,t,e){let n=e*(typeof r=="number"?r:r[0]),o=t*(typeof r=="number"?r:r[1]);return[n,o]}function EG(r,t,e,n=!0){let o=[];if(n)o=o.concat(t.slice(0)),o.push(r[0]/e),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)o=o.concat([r[a+1]/t[a],t[a]]);o=o.concat(r.slice(s+1))}return o}function $G(r,t,e=!0){let n=[];if(e){n.push(t);for(let o=t+1;o<r;++o)o<=2*t?(n.push(o),n.push(o-(t+1))):n.push(o)}else{let o=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):o.push(a);n.push(...o),n.push(0),n.push(...s)}return n}function AG(r,t,e,n=!0){let o=[];n?o.push(r[0]/e):o.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?n?o.push(t[s-1]*r[s]):o.push(r[s]/t[s-1]):o.push(r[s]);return o}function DG(r,t){let e=[0];for(let n=0;n<t;++n)e.push(r[n][0]);return e}function RG(r,t,e){let n=r.slice(0,1);for(let o=0;o<e;++o)n.push(r[o+1]-t[o][0]-t[o][1]);return n}var FG=1.7580993408473768,OG=1.0507009873554805;var PG=.3275911,MG=.254829592,LG=-.284496736,BG=1.421413741,GG=-1.453152027,VG=1.061405429;function UG(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let n=0;n<e.length;n+=2)e[n]=r[n/2],e[n+1]=t[n/2];return e}function WG(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)t[n/2]=r[n],e[n/2]=r[n+1];return{real:t,imag:e}}function zG(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),n=new Float32Array(t);for(let o=0;o<r.length;o+=4)e[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:e,imag:n}}function HG(r){let t=Math.floor(r.length/4),e=new Float32Array(t),n=new Float32Array(t);for(let o=2;o<r.length;o+=4)e[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:e,imag:n}}function qG(r,t){let e=r[t*2],n=r[t*2+1];return{real:e,imag:n}}function KG(r,t,e,n){r[n*2]=t,r[n*2+1]=e}function jG(r,t){let e=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(t?2:-2)*Math.PI*(o/r);e[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:e,imag:n}}function XG(r,t,e){let n=(e?2:-2)*Math.PI*(r/t),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}var Ib="->",YG=/->/g,C0=",",S0="...";function QG(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(YG,"").length)/Ib.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Ib}").`);let[n,o]=r.split(Ib);N(n.indexOf(S0)===-1,()=>`The ellipsis notation ("${S0}") is not supported yet.`);let s=n.split(C0),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let m=0;m<o.length;++m){let f=o[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);u.indexOf(f)===-1&&u.push(f)}for(let m=0;m<n.length;++m){let f=n[m];u.indexOf(f)===-1&&f!==C0&&u.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(u.indexOf(s[m][f]))}let i=u.length,l=o.length,c=[];for(let m=l;m<i;++m)c.push(m);return{allDims:u,summedDims:c,idDims:p}}function ZG(r,t){let e=new Array(r);e.fill(-1);for(let o=0;o<t.length;++o)e[t[o]]=o;let n=[];for(let o=0;o<r;++o)e[o]===-1&&n.push(o);return e=e.filter(o=>o!==-1),{permutationIndices:e,expandDims:n}}function JG(r,t,e){let n=new Array(r);for(let o=0;o<e.length;++o){let s=e[o].shape;for(let a=0;a<t[o].length;++a)n[t[o][a]]===void 0?n[t[o][a]]=s[a]:N(n[t[o][a]]===s[a],()=>`Expected dimension ${n[t[o][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function tV(r,t){let e=r,n=[],o=0;r.length===0&&e.push(-1),o=r.length+1;for(let a=0;a<o;++a)n.push([]);let s=[];for(let a=0;a<e.length;++a){let u=e[a],p=rV(t,u);for(let i of p)s.indexOf(i)===-1&&(n[a].push(i),s.push(i))}return{path:e,steps:n}}function eV(r){return r.every((t,e)=>t===e)}function rV(r,t){let e=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(t)!==-1||t===-1)&&e.push(n);return e}function nV(r,t,e=0){let n=[];if(typeof t=="number")N(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),n=new Array(t).fill(r.shape[e]/t);else{let o=t.reduce((a,u)=>(u===-1&&(a+=1),a),0);N(o<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((u,p)=>p>0?u+p:u);t[s]=r.shape[e]-a}N(r.shape[e]===t.reduce((a,u)=>a+u),()=>"The sum of sizes must match the size of the axis dimension."),n=t}return n}function oV(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function sV(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function aV(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function iV(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function uV(r,t){return`size ${r} must be non-negative, not ${t}`}function pV(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function lV(r,t){let e=gt(r),n=gt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${t}`}function cV(r,t){let e=gt(r),n=gt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${t}`}function mV(){return"segment ids must be >= 0"}function fV(){return"segment ids are not increasing"}function dV(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function hV(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var Cb={};At(Cb,{collectGatherOpShapeInfo:()=>yV,computeOutShape:()=>xV,segOpComputeOptimalWindowSize:()=>gV});function gV(r,t){let e=!1,n;for(r<=df?(n=r,e=!0):n=Ua(r,Math.floor(Math.sqrt(r)));!e;)n>t||n===r?e=!0:n=Ua(r,n+1);return n}function xV(r,t,e){let n=[],o=r.length;for(let s=0;s<o;s++)s!==t?n.push(r[s]):n.push(e);return n}function yV(r,t,e,n){let o=t.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(e<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${e}).`);for(let c=0;c<n;++c)if(r.shape[c]!==t.shape[c])throw new Error(`x.shape[${c}]: ${r.shape[c]} should be equal to indices.shape[${c}]: ${t.shape[c]}.`);let a=r.shape[e],u=[],p=1,i=1,l=1;for(let c=0;c<n;++c)u.push(r.shape[c]),p*=r.shape[c];for(let c=n;c<e;c++)u.push(r.shape[c]),i*=r.shape[c];for(let c=n;c<o;c++)u.push(t.shape[c]);for(let c=e+1;c<s;c++)u.push(r.shape[c]),l*=r.shape[c];return{batchSize:p,sliceSize:l,outerSize:i,dimSize:a,outputShape:u}}function bV(r){try{return r.map(t=>ru(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function wV(r){return r.map(t=>ea(t))}var an={};At(an,{nonMaxSuppressionV3Impl:()=>Qm,nonMaxSuppressionV4Impl:()=>Zm,nonMaxSuppressionV5Impl:()=>Jm,whereImpl:()=>qm});t0();var xa={},hf={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Sb(r,t){xa[r]=t}function ar(r,t){if(!(r in xa)||t!=null){let n=IV(r,t);if(n!==null)xa[r]=n;else return console.log("Could not get context for WebGL version",r),null}let e=xa[r];return e==null||e.isContextLost()?(delete xa[r],ar(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),xa[r])}function vV(r){if(!A().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function IV(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??vV(r);return e.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete xa[r]},!1),A().getBool("SOFTWARE_WEBGL_ENABLED")&&(hf.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",hf)||e.getContext("experimental-webgl",hf):e.getContext("webgl2",hf)}var Fo;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Fo||(Fo={}));var Se;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Se||(Se={}));var xe;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(xe||(xe={}));function ya(r,t){return[t,r]}function N0(r,t){return r*t}function Hp(r){let t=b.sizeFromShape(r),e=Math.ceil(t/4);return b.sizeToSquarishShape(e)}function un(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function _0(r,t){let[e,n]=un(r,t);return e*n*4}function qp(r,t){let e=r,n,o,s,a,u,p,i,l,c,m;return A().getNumber("WEBGL_VERSION")===2?(n=e.R32F,o=e.R16F,s=e.RGBA16F,a=e.RGBA32F,u=e.RED,i=4,l=1,c=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,a=e.RGBA,u=r.RGBA,i=4,l=4,c=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:u,downloadTextureFormat:p,downloadUnpackNumChannels:i,defaultNumChannels:l,textureTypeHalfFloat:c,textureTypeFloat:m}}function K(r,t){let e=t();return A().getBool("DEBUG")&&CV(r),e}function CV(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+NV(r,t))}var SV=596e-10,TV=65504;function k0(r){return!!(A().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||SV<Math.abs(r)&&Math.abs(r)<TV)}function NV(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Kp(r,t){return Rn(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function E0(r,t){let e=Rn(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(K(r,()=>r.shaderSource(e,t)),K(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function $0(r,t){let e=Rn(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(K(r,()=>r.shaderSource(e,t)),K(r,()=>r.compileShader(e)),A().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw Eb(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var _V=/ERROR: [0-9]+:([0-9]+):/g;function Eb(r,t){let e=_V.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let n=+e[1],o=r.split(`
`),s=o.length.toString().length+2,a=o.map((c,m)=>b.rightPad((m+1).toString(),s)+c),u=0;for(let c=0;c<a.length;c++)u=Math.max(a[c].length,u);let p=a.slice(0,n-1),i=a.slice(n-1,n),l=a.slice(n);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(i[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(l.join(`
`))}function A0(r){return Rn(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function D0(r,t){if(K(r,()=>r.linkProgram(t)),!A().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function xf(r,t){if(K(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function R0(r,t){let e=Rn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return K(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),K(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function F0(r,t){let e=Rn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return K(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),K(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function O0(r){return Rn(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function P0(r,t){let e=A().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let n=`[${r}x${t}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>e||t>e){let n=`[${r}x${t}]`,o=`[${e}x${e}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function M0(r){return Rn(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function $b(r,t,e,n,o,s,a){let u=r.getAttribLocation(t,e);return u===-1?!1:(K(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),K(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,a)),K(r,()=>r.enableVertexAttribArray(u)),!0)}function kV(r,t,e){$V(r,e),K(r,()=>r.activeTexture(r.TEXTURE0+e)),K(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function L0(r,t,e){return Rn(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function B0(r,t,e){return r.getUniformLocation(t,e)}function G0(r,t,e,n){K(r,()=>kV(r,t,n)),K(r,()=>r.uniform1i(e,n))}function yf(r,t,e){K(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),K(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function Ab(r,t){K(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),K(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function jp(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+EV(r,t))}function EV(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Rn(r,t,e){let n=K(r,()=>t());if(n==null)throw new Error(e);return n}function $V(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=t+r.TEXTURE0;if(n<r.TEXTURE0||n>e){let o=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${o}.`)}}function Oo(r,t=2){return b.sizeFromShape(r.slice(0,r.length-t))}function Po(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Xp(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Oo(r),...Po(r)]),t}function V0(r,t=!1){let e=A().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=A().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&A().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=e/2),t&&(e=e*2,n=n*2,r=r.map((u,p)=>p>=r.length-2?b.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let o=b.sizeFromShape(r),s=null;r.length<=1&&o<=e?s=[1,o]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let u=Oo(r),p=2,i=2;r.length&&([p,i]=Po(r)),o=u*(p/2)*(i/2),s=b.sizeToSquarishShape(o).map(l=>l*2)}else s=b.sizeToSquarishShape(o);return s}function gf(r){return r%2===0}function ba(r,t){if(r=r.slice(-2),t=t.slice(-2),b.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],n=t[t.length-1];if(e===n||gf(e)&&gf(n)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&gf(r[0])&&gf(t[0])}var Nb,_b;function U0(r){if(Nb==null){let t=ar(r);Nb=t.getParameter(t.MAX_TEXTURE_SIZE)}return Nb}function W0(r){if(_b==null){let t=ar(r);_b=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,_b)}function z0(r){if(r===0)return 0;let t,e=ar(r);return xr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:xr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function xr(r,t){return r.getExtension(t)!=null}function Db(r){try{if(ar(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function H0(r){if(r===0)return!1;let t=ar(r);if(r===1){if(!xr(t,"OES_texture_float"))return!1}else if(!xr(t,"EXT_color_buffer_float"))return!1;return kb(t)}function q0(r){if(r===0)return!1;let t=ar(r);if(r===1){if(!xr(t,"OES_texture_float")||!xr(t,"WEBGL_color_buffer_float"))return!1}else{if(xr(t,"EXT_color_buffer_float"))return kb(t);let n="EXT_color_buffer_half_float";if(xr(t,n)){let o=t.getExtension(n);return AV(t,o)}return!1}return kb(t)}function kb(r){let t=qp(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function AV(r,t){let e=qp(r,t),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(a),u}function K0(r){return r!==2?!1:ar(r).fenceSync!=null}function pn(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var J=A();J.registerFlag("HAS_WEBGL",()=>J.getNumber("WEBGL_VERSION")>0);J.registerFlag("WEBGL_VERSION",()=>Db(2)?2:Db(1)?1:0);J.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);J.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>J.get("WEBGL_VERSION")===2);J.registerFlag("WEBGL_CPU_FORWARD",()=>!0);J.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);J.registerFlag("WEBGL_PACK",()=>J.getBool("HAS_WEBGL"));J.registerFlag("WEBGL_PACK_NORMALIZATION",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CLIP",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_REDUCE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_LAZILY_UNPACK",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_CONV_IM2COL",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>U0(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>W0(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=J.getNumber("WEBGL_VERSION");return r===0?0:z0(r)});J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>J.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!$o.isMobile());J.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>H0(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>J.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:J.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));J.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>q0(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_FENCE_API_ENABLED",()=>K0(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>J.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);J.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});J.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>$o.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});J.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);J.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);J.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);J.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);J.registerFlag("WEBGL_EXP_CONV",()=>!1);J.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>J.getBool("IS_TEST"));J.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);J.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);J.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);J.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Vt(){let r,t,e,n,o,s,a,u,p,i;return A().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",n="in",o="texture",s="outputColor",a="out vec4 outputColor;",u=A().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",i=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",n="varying",o="texture2D",s="gl_FragColor",a="",u=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,i=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:n,texture2D:o,output:s,defineOutput:a,defineSpecialNaN:u,defineSpecialInf:p,defineRound:i}}function Br(r,t,e="index"){let n=b.computeStrides(t);return n.map((o,s)=>{let a=`int ${r[s]} = ${e} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${a}; ${u};`}).join("")}function wa(r,t,e="index"){let n=b.computeStrides(t);return n.map((o,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${u};`}).join("")}function DV(r,t){let e=r.length,n=r.map(s=>`${t}[${s}]`),o=new Array(e-1);o[e-2]=n[e-1];for(let s=e-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function j0(r,t,e="index"){let n=r.map((s,a)=>a),o=DV(n,t);return o.map((s,a)=>{let u=`int ${r[a]} = ${e} / ${o[a]}`,p=a===o.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${o[a]}`:`index -= ${r[a]} * ${o[a]}`;return`${u}; ${p};`}).join("")}function Vu(r){let t=b.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Uu(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var bf=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:X0}=T;function Y0(r,t,e){let n=[];if(r.forEach(f=>{let d=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?n.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(n.push(`uniform sampler2D ${f.name};`),n.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=wf(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:n.push(`uniform int ${f.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{n.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(f=>RV(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,u=Vt(),p=PV(u),i,l,c=BV(u);return t.isPacked?(i=FV(t.logicalShape,a,e.enableShapeUniforms),l=LV(u)):(i=OV(t.logicalShape,a,e.enableShapeUniforms),l=MV(u)),e.packedInputs&&(c+=WV),[c,p,l,o,i,s,e.userCode].join(`
`)}function zu(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return eU(r,t);case 1:return nU(r,t);case 2:return sU(r,t);case 3:return iU(r,t);case 4:return pU(r,t);case 5:return lU(r);case 6:return cU(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function Q0(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return tU(r);case 1:return rU(r,t);case 2:return oU(r,t);case 3:return aU(r,t);default:return uU(r,t)}}function RV(r,t,e=!1,n){let o="";e?o+=Q0(r,n):o+=zu(r,n);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?o+=mU(r,t):o+=fU(r,t)),o}function FV(r,t,e){switch(r.length){case 0:return Z0();case 1:return zV(r,t,e);case 2:return ZV(r,t,e);case 3:return qV(r,t,e);default:return jV(r,t,e)}}function OV(r,t,e){switch(r.length){case 0:return Z0();case 1:return HV(r,t,e);case 2:return JV(r,t,e);case 3:return KV(r,t,e);case 4:return XV(r,t,e);case 5:return YV(r,t);case 6:return QV(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function PV(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function MV(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function LV(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function BV(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${GV}
    ${VV}
    ${UV}
  `}var GV=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,VV=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,UV=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,WV=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function Z0(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function zV(r,t,e){let n=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return n[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${n[1]}.0);
      }
    `:n[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${n[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      return 2 * (resTexRC.x * ${n[1]} + resTexRC.y);
    }
  `}function HV(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function qV(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let n=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],o=Math.ceil(r[2]/2),s=o*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec3(b, r, c);
    }
  `}function KV(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${wa(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=Br(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function jV(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let n=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],o=Math.ceil(r[r.length-1]/2),s=o*Math.ceil(r[r.length-2]/2),a=s,u="",p="b, r, c";for(let i=2;i<r.length-1;i++)a*=r[r.length-i-1],u=`
      int b${i} = index / ${a};
      index -= b${i} * ${a};
    `+u,p=`b${i}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      ${u}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec${r.length}(${p});
    }
  `}function XV(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${wa(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=Br(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function YV(r,t){let e=Br(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function QV(r,t){let e=Br(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function ZV(r,t,e){let n=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${n[0]}, ${n[1]}));
      }
    `;let o=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));

      int index = resTexRC.x * ${n[1]} + resTexRC.y;
      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec2(r, c);
    }
  `}function JV(r,t,e){return b.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function va(r){return`offset${r}`}function tU(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),n=Vt();return`
    vec4 ${e}() {
      return ${n.texture2D}(${t}, halfCR);
    }
  `}function eU(r,t){let e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${e};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=va(e);if(t)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[u,p]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function rU(r,t){let e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1),o=r.shapeInfo.texShape,s=Vt();if(t)return`
    vec4 ${n}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];return`
    vec4 ${n}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function nU(r,t){let e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${Hu(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],a=o[1];if(a===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let u=va(e);return a===1?t?`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${u});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${u});
      return sampleTexture(${e}, uv);
    }
  `}function oU(r,t){let e=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=s[0],u=s[1],p=Vt();if(s!=null&&b.arraysEqual(e,s))return t?`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);

        return ${p.texture2D}(${n}, uv);
      }
    `:`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${u}.0, ${a}.0);

        return ${p.texture2D}(${n}, uv);
      }
    `;if(t)return`
    vec4 ${o}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${n}, uv);
    }
  `;let i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],l=Math.ceil(e[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${l}, ${i[0]}, ${i[1]}, row, col);
      return ${p.texture2D}(${n}, uv);
    }
  `}function sU(r,t){let e=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(e,s)){if(t)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:a,keptDims:u}=b.squeezeShape(e),p=a;if(p.length<e.length){let m=qu(r,p),f=["row","col"];return`
      ${zu(m,t)}
      float ${o}(int row, int col) {
        return ${o}(${Ku(f,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Hu(r)}
      }
    `;let i=s[0],l=s[1],c=va(n);return l===1?t?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${c}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${c}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${i}.0);
      return sampleTexture(${n}, uv);
    }
  `:i===1?t?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${c}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${c}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${l}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:t?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${c};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${c};
    vec2 uv = uvFromFlat(${i}, ${l}, index);
    return sampleTexture(${n}, uv);
  }
`}function aU(r,t){let e=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=qu(r,m),g=["b","row","col"];return`
        ${Q0(d,t)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${Ku(g,f)});
        }
      `}let u=Vt();if(t)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let p=a[0],i=a[1],l=Math.ceil(e[2]/2),c=l*Math.ceil(e[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${i}, ${c}, ${l}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function iU(r,t){let e=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=e[1]*e[2],a=e[2],{newShape:u,keptDims:p}=b.squeezeShape(e),i=u;if(i.length<e.length){let g=qu(r,i),h=["row","col","depth"];return`
        ${zu(g,t)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${Ku(h,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Hu(r)}
      }
    `;let l=r.shapeInfo.texShape,c=l[0],m=l[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${o}(int row, int col, int depth) {
        int stride1 = ${n}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
        float ${o}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${c}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${o}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${n}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${c}.0);
      return sampleTexture(${n}, uv);
    }
  `;let d=va(n);return t?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${c}, ${m}, index);
        return sampleTexture(${n}, uv);
      }
  `}function uU(r,t){let e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1),o=Vt();if(t)return`
    vec4 ${n}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${o.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,u=r.shapeInfo.texShape,p=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],i=p[0],l=p[1],c=Math.ceil(s[a-1]/2),m=c*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${c} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${n}(${f}) {
      int index = ${d};
      int texR = index / ${l};
      int texC = index - texR * ${l};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${l}, ${i});
      return ${o.texture2D}(${e}, uv);
    }
  `}function pU(r,t){let e=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=e[3],a=e[2]*s,u=e[1]*a,{newShape:p,keptDims:i}=b.squeezeShape(e);if(p.length<e.length){let v=qu(r,p),C=["row","col","depth","depth2"];return`
      ${zu(v,t)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${Ku(C,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${a}, ${s}, 1)));
        ${Hu(r)}
      }
    `;let l=r.shapeInfo.flatOffset,c=r.shapeInfo.texShape,m=c[0],f=c[1],d=`int stride2 = ${n}Shape[3];`,g=`int stride1 = ${n}Shape[2] * stride2;`,h=`int stride0 = ${n}Shape[1] * stride1;`;if(f===u&&l==null)return t?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(f===s&&l==null)return t?`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n}Shape[1] * ${n}Shape[2], ${n}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;let x=va(n);return t?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${x});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${n}, uv);
    }
  `}function lU(r){let t=r.shapeInfo.logicalShape,e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1),o=t[4],s=t[3]*o,a=t[2]*s,u=t[1]*a,{newShape:p,keptDims:i}=b.squeezeShape(t);if(p.length<t.length){let g=qu(r,p),h=["row","col","depth","depth2","depth3"];return`
      ${zu(g)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${Ku(h,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${a}, ${s}, ${o})) +
          depth3;
        ${Hu(r)}
      }
    `;let l=r.shapeInfo.flatOffset,c=r.shapeInfo.texShape,m=c[0],f=c[1];if(f===u&&l==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===o&&l==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=va(e);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} + depth * ${s} +
          depth2 * ${o} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function cU(r){let t=r.shapeInfo.logicalShape,e=r.name,n="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:o,keptDims:s}=b.squeezeShape(t);if(o.length<t.length){let h=qu(r,o),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${zu(h)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${Ku(x,s)});
      }
    `}let a=t[5],u=t[4]*a,p=t[3]*u,i=t[2]*p,l=t[1]*i;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${l}, ${i}, ${p}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Hu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===l&&c==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${i}, ${p}, ${u}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&c==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=va(e);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${l} + col * ${i} + depth * ${p} +
          depth2 * ${u} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Hu(r){let t=r.name,e=b.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function mU(r,t){let e=r.name,n=e.charAt(0).toUpperCase()+e.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,u=X0(r.shapeInfo.logicalShape,t.logicalShape),p=it(a),i=a-s,l,c=["x","y","z","w","u","v"];s===0?l="":a<2&&u.length>=1?l="coords = 0;":l=u.map(v=>`coords.${c[v+i]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((v,C)=>`coords.${c[C+i]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(u.length){let v=s-2,C=s-1;u.indexOf(v)>-1&&u.indexOf(C)>-1?f="return vec4(outputValue.x);":u.indexOf(v)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(C)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${p} coords = getOutputCoords();
      ${l}
      vec4 outputValue = get${n}(${m});
      ${f}
    }
  `}function fU(r,t){let e=r.name,n=e.charAt(0).toUpperCase()+e.slice(1),o="get"+n+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&u===p&&r.shapeInfo.flatOffset==null&&b.arraysEqual(a,s))return`
      float ${o}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let i=it(p),l=X0(r.shapeInfo.logicalShape,t.logicalShape),c=p-u,m,f=["x","y","z","w","u","v"];u===0?m="":p<2&&l.length>=1?m="coords = 0;":m=l.map(g=>`coords.${f[g+c]} = 0;`).join(`
`);let d="";return p<2&&u>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+c]}`).join(", "),`
    float ${o}() {
      ${i} coords = getOutputCoords();
      ${m}
      return get${n}(${d});
    }
  `}function it(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function wf(r,t,e){let{newShape:n,keptDims:o}=b.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,u=a?t.slice(1):n,p=!r&&s>1&&!b.arraysEqual(t,e)&&n.length<s||a;return{useSqueezeShape:p,uniformShape:p?u:t,keptDims:o}}function qu(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Ku(r,t){return t.map(e=>r[e]).join(", ")}function tT(r,t,e,n){let o=e.map((l,c)=>{let m={logicalShape:l.shape,texShape:l.isUniform?null:l.texData.texShape,isUniform:l.isUniform,isPacked:l.isUniform?!1:l.texData.isPacked,flatOffset:null};return l.texData!=null&&l.texData.slice!=null&&l.texData.slice.flatOffset>0&&(m.flatOffset=l.texData.slice.flatOffset),{name:t.variableNames[c],shapeInfo:m}}),s=o.map(l=>l.shapeInfo),a={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=Y0(o,a,t),p=$0(r.gl,u),i=r.createProgram(p);return A().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(i),Object.assign({program:t,fragmentShader:p,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a},Rb(r,t,i)))}function Rb(r,t,e){let n=[],o=[],s,a,u,p=null,i=null;i=r.getUniformLocation(e,"NAN",!1),A().getNumber("WEBGL_VERSION")===1&&(p=r.getUniformLocation(e,"INFINITY",!1));let l=!1;for(let c of t.variableNames){let m={name:c,uniform:r.getUniformLocation(e,c,l),offset:r.getUniformLocation(e,`offset${c}`,l)};t.enableShapeUniforms&&(m.shape=r.getUniformLocation(e,`${c}Shape`,l),m.texShape=r.getUniformLocation(e,`${c}TexShape`,l)),n.push(m)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",l),u=r.getUniformLocation(e,"outShapeStrides",l),a=r.getUniformLocation(e,"outTexShape",l)),t.customUniforms)for(let c of t.customUniforms)o.push(r.getUniformLocation(e,c.name,l));return{variablesLocations:n,customUniformLocations:o,infLoc:p,nanLoc:i,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:a}}function J0(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,n)=>{let o=e.logicalShape,s=t[n],a=s.shape;if(!b.arraysEqual(o,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let u=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(u,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${p} must match`)})}function eT(r,t,e,n,o){t.program.enableShapeUniforms||(J0(t.inShapeInfos,e),J0([t.outShapeInfo],[n]));let s=n.texData.texture,a=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),A().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let p=0;p<e.length;++p){let i=e[p],{uniform:l,offset:c,shape:m,texShape:f}=t.variablesLocations[p];if(m){let{uniformShape:d}=wf(t.program.packedInputs,i.shape,i.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(m,new Int32Array(d));break;case 2:r.gl.uniform2iv(m,new Int32Array(d));break;case 3:r.gl.uniform3iv(m,new Int32Array(d));break;case 4:r.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&r.gl.uniform2i(f,i.texData.texShape[0],i.texData.texShape[1]),l!=null){if(i.isUniform){if(b.sizeFromShape(i.shape)<2)r.gl.uniform1f(l,i.uniformValues[0]);else{let d=i.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(l,d)}continue}i.texData.slice!=null&&c!=null&&r.gl.uniform1i(c,i.texData.slice.flatOffset),r.setInputMatrixTexture(i.texData.texture.texture,l,p)}}let u=t.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(t.outShapeStridesLocation){let p=b.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),t.program.customUniforms&&o)for(let p=0;p<t.program.customUniforms.length;++p){let i=t.program.customUniforms[p],l=t.customUniformLocations[p],c=o[p];if(i.type==="float")r.gl.uniform1fv(l,c);else if(i.type==="vec2")r.gl.uniform2fv(l,c);else if(i.type==="vec3")r.gl.uniform3fv(l,c);else if(i.type==="vec4")r.gl.uniform4fv(l,c);else if(i.type==="int")r.gl.uniform1iv(l,c);else if(i.type==="ivec2")r.gl.uniform2iv(l,c);else if(i.type==="ivec3")r.gl.uniform3iv(l,c);else if(i.type==="ivec4")r.gl.uniform4iv(l,c);else throw Error(`uniform type ${i.type} is not supported yet.`)}r.executeProgram()}function rT(r,t,e){let n="";t.concat(e).forEach(a=>{let u=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:i,uniformShape:l,keptDims:c}=wf(r.packedInputs,a.shape,p),m="",f="",d="";if(l.length===1&&r.packedInputs){let $=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${$[0]>1}_${$[1]>1}`}else if(l.length===2&&!r.packedInputs)f=`${l[0]>1}_${l[1]>1}`;else if(l.length>2&&!r.packedInputs){let $=b.computeStrides(l);d=`${$[0]===p[1]}_${$[$.length-1]===p[1]}`}let g=a.shape.length,h=l.length===2&&b.arraysEqual(a.shape,p),x=b.sizeFromShape(a.shape)===1,v=T.getBroadcastDims(a.shape,e.shape),C=!r.packedInputs&&g===e.shape.length&&b.arraysEqual(p,e.texData.texShape),_=r.packedInputs||l.length>2?"":`${p[0]>1}_${p[1]>1}`;n+=`${g}_${C}_${i?c:""}_${l.length}_${x}_${v}_${h}_${m}_${f}_${d}_${_}_${u}`}else{let p=a.isUniform?"uniform":a.texData.texShape;n+=`${a.shape}_${p}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${A().getNumber("WEBGL_VERSION")}`,s}function Et(r){return A().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var vf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Fo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Vt();this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?wa(["r","c","d"],t):Br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var If=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Fo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Vt();this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?wa(["r","c","d"],t):Br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var Cf=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Se.DOWNLOAD;let e=Vt();this.outputShape=t,this.userCode=`
      ${bf}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var Sf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Se.DOWNLOAD;let e=Vt();this.outputShape=t,this.userCode=`
      ${bf}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var gU={R:0,G:1,B:2,A:3},Qp=class{constructor(t,e=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Vt();this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let a="";for(let u=0;u<n.length;u++){let p=n[u];a+=`
          if(offset == ${u}) {
            result = values[${gU[p]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Uu():Vu(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${a}
        }
        ${o.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Tf=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=Vt();this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length);let o="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let u=0;u<=1;u++){let p=a*2+u;o+=`
          localCoords = coords;
          if(localCoords[2] + ${u} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${u};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Uu():Vu(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${o}

          ${n.output} = ${s};
        }
    `}};function nT(r){let t=Vt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return E0(r,e)}function oT(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return R0(r,t)}function sT(r){let t=new Uint16Array([0,1,2,2,1,3]);return F0(r,t)}function Zp(r,t,e,n,o,s){P0(t,e);let a=O0(r),u=r.TEXTURE_2D;return K(r,()=>r.bindTexture(u,a)),K(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),K(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),K(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),K(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),A().getNumber("WEBGL_VERSION")===1?K(r,()=>r.texImage2D(u,0,n,t,e,0,o,s,null)):K(r,()=>r.texStorage2D(u,1,n,t,e)),K(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function Fb(r){return r.internalFormatFloat}function aT(r,t,e,n){let[o,s]=ya(t,e);return Zp(r,o,s,Fb(n),n.textureFormatFloat,r.FLOAT)}function Ob(r){return r.internalFormatHalfFloat}function iT(r,t,e,n){let[o,s]=ya(t,e);return Zp(r,o,s,Ob(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function Pb(r){return r.downloadTextureFormat}function uT(r,t,e,n){let[o,s]=ya(t,e);return Zp(r,o,s,Pb(n),r.RGBA,r.UNSIGNED_BYTE)}function Mb(r){return r.internalFormatPackedFloat}function pT(r,t,e,n){let[o,s]=un(t,e);return Zp(r,o,s,Mb(n),r.RGBA,r.FLOAT)}function Lb(r){return r.internalFormatPackedHalfFloat}function lT(r,t,e,n){let[o,s]=un(t,e);return Zp(r,o,s,Lb(n),r.RGBA,n.textureTypeHalfFloat)}function cT(r,t,e){return K(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),$b(r,t,"clipSpacePos",e,3,20,0)&&$b(r,t,"uv",e,2,20,12)}function mT(r,t,e,n,o,s){K(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,u,p;o instanceof Uint8Array?(a=new Uint8Array(e*n*4),u=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*n*4),u=r.FLOAT,p=s.internalFormatPackedFloat),a.set(o),A().getNumber("WEBGL_VERSION")===2?K(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,n,r.RGBA,u,a)):K(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,n,0,r.RGBA,u,a)),K(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function fT(r,t,e){K(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?A().getNumber("WEBGL_VERSION")===2?K(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):K(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):A().getNumber("WEBGL_VERSION")===2?K(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):K(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),K(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function dT(r,t,e,n){let o=r.createBuffer();K(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*t*e;return K(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),K(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),K(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function hT(r,t,e){let n=r,o=new Float32Array(e);return n.bindBuffer(n.PIXEL_PACK_BUFFER,t),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function gT(r,t,e,n){let[o,s]=ya(t,e),a=4,u=new Uint8Array(N0(t*e,a));return K(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function xT(r,t,e,n,o,s,a,u){let p=r,i=new Float32Array(_0(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,i),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),i}function yT(r,t,e){let n=new Float32Array(t*e*4);return K(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,n)),n}var Ia=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=A().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,Sb(e,t)):this.gl=ar(e),t=this.gl,A().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>K(s,()=>s.createVertexArray()),this.bindVertexArray=a=>K(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>K(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>K(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>K(t,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>K(t,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>K(t,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>K(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),A().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Kp(this.gl,s),xr(this.gl,a))this.textureHalfFloatExtension=Kp(this.gl,a);else if(A().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),xr(this.gl,o))this.colorBufferHalfFloatExtension=Kp(this.gl,o);else if(A().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",xr(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(xr(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=oT(this.gl),this.indexBuffer=sT(this.gl),this.framebuffer=M0(this.gl),this.textureConfig=qp(this.gl,this.textureHalfFloatExtension)}get debug(){return A().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;K(t,()=>t.finish()),K(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),K(t,()=>t.deleteFramebuffer(this.framebuffer)),K(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),K(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),K(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),aT(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),iT(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),uT(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),fT(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,n,o){this.throwIfDisposed(),mT(this.gl,t,e,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),lT(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),pT(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(Ab(this.gl,this.framebuffer),this.outputTexture=null),K(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,n){return this.downloadMatrixDriver(t,()=>gT(this.gl,e,n,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,n,o,s,a){return xT(this.gl,t,e,n,o,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return hT(this.gl,t,e)}createBufferFromTexture(t,e,n){this.bindTextureToFrameBuffer(t);let o=dT(this.gl,e,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,n;if(A().getBool("WEBGL_FENCE_API_ENABLED")){let o=t,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),n=()=>{let a=o.clientWaitSync(s,0,0);return a===o.ALREADY_SIGNALED||a===o.CONDITION_SATISFIED},e=s}else A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(e,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:e,isFencePassed:n}}downloadMatrixFromPackedTexture(t,e,n){return this.downloadMatrixDriver(t,()=>yT(this.gl,e,n))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=nT(e));let n=A0(e);K(e,()=>e.attachShader(n,this.vertexShader)),K(e,()=>e.attachShader(n,t)),D0(e,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&xf(e,o),o}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;K(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),cT(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(K(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&xf(this.gl,this.program),K(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,n=!0){return this.throwIfDisposed(),n?L0(this.gl,t,e):B0(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),K(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,n){this.throwIfDisposed(),this.throwIfNoProgram(),G0(this.gl,t,e,n)}setOutputMatrixTexture(t,e,n){this.setOutputMatrixTextureDriver(t,n,e)}setOutputPackedMatrixTexture(t,e,n){this.throwIfDisposed();let[o,s]=un(e,n);this.setOutputMatrixTextureDriver(t,o,s)}setOutputMatrixWriteRegion(t,e,n,o){this.setOutputMatrixWriteRegionDriver(n,t,o,e)}setOutputPackedMatrixWriteRegion(t,e,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&xf(this.gl,this.program),jp(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}K(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),K(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Kp(this.gl,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,n=this.getQueryTimerExtensionWebGL2();e.endQuery(n.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let n=this.gl;return n.getQueryParameter(t,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(t,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(t,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(t,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=xU(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:n}=this.itemsToPoll[e];n()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in A().platform&&(n=A().platform.setTimeoutCustom.bind(A().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),yf(this.gl,t,this.framebuffer),this.debug&&jp(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(yf(this.gl,this.outputTexture,this.framebuffer),this.debug&&jp(this.gl)):Ab(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let n=e();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(t,e,n){this.throwIfDisposed();let o=this.gl;yf(o,t,this.framebuffer),this.debug&&jp(o),this.outputTexture=t,K(o,()=>o.viewport(0,0,e,n)),K(o,()=>o.scissor(0,0,e,n))}setOutputMatrixWriteRegionDriver(t,e,n,o){this.throwIfDisposed(),K(this.gl,()=>this.gl.scissor(t,e,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function xU(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var lw={};At(lw,{addImpl:()=>Vb,bincountImpl:()=>IT,bincountReduceImpl:()=>CT,bitwiseAndImpl:()=>Ub,castImpl:()=>Gb,ceilImpl:()=>Wb,concatImpl:()=>tl,equalImpl:()=>zb,expImpl:()=>Hb,expm1Impl:()=>qb,floorDivImpl:()=>jb,floorImpl:()=>Kb,gatherNdImpl:()=>ST,gatherV2Impl:()=>TT,greaterEqualImpl:()=>Yb,greaterImpl:()=>Xb,lessEqualImpl:()=>Zb,lessImpl:()=>Qb,linSpaceImpl:()=>NT,logImpl:()=>Jb,maxImpl:()=>_T,maximumImpl:()=>tw,minimumImpl:()=>ew,multiplyImpl:()=>el,negImpl:()=>kT,notEqualImpl:()=>rw,prodImpl:()=>ET,raggedGatherImpl:()=>AT,raggedRangeImpl:()=>RT,raggedTensorToTensorImpl:()=>PT,rangeImpl:()=>rl,rsqrtImpl:()=>sw,scatterImpl:()=>MT,sigmoidImpl:()=>LT,simpleAbsImpl:()=>wT,sliceImpl:()=>Yu,sparseFillEmptyRowsImpl:()=>BT,sparseReshapeImpl:()=>GT,sparseSegmentReductionImpl:()=>VT,sqrtImpl:()=>UT,squaredDifferenceImpl:()=>aw,staticRegexReplaceImpl:()=>iw,stridedSliceImpl:()=>WT,stringNGramsImpl:()=>nl,stringSplitImpl:()=>ol,stringToHashBucketFastImpl:()=>sl,subImpl:()=>pw,tileImpl:()=>zT,topKImpl:()=>qT,transposeImpl:()=>nw,uniqueImpl:()=>il});function Fn(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function wT(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}function Pt(r){return(t,e,n,o,s)=>{let a=T.assertAndGetBroadcastShape(t,e),u=a.length,p=b.computeStrides(a),i=b.sizeFromShape(a),l=b.getTypedArrayFromDType(s,i),c=t.length,m=e.length,f=b.computeStrides(t),d=b.computeStrides(e),g=T.getBroadcastDims(t,a),h=T.getBroadcastDims(e,a);if(g.length+h.length===0)for(let x=0;x<l.length;++x)l[x]=r(n[x%n.length],o[x%o.length]);else for(let x=0;x<l.length;++x){let v=b.indexToLoc(x,u,p),C=v.slice(-c);g.forEach(F=>C[F]=0);let _=b.locToIndex(C,c,f),$=v.slice(-m);h.forEach(F=>$[F]=0);let D=b.locToIndex($,m,d);l[x]=r(n[_],o[D])}return[l,a]}}function ju(r){let{inputs:t,backend:e}=r,{real:n,imag:o}=t,s=e.data.get(n.dataId).values,a=e.data.get(o.dataId).values,u=e.makeTensorInfo(n.shape,"complex64"),p=e.data.get(u.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(n.shape,"float32",s),imag:e.makeTensorInfo(o.shape,"float32",a)},u}function Nf(r,t,e="float32"){if(e==="complex64"){let o=Nf(r,t,"float32"),s=Nf(r,t,"float32");return ju({inputs:{real:o,imag:s},backend:r})}let n=b.makeZerosTypedArray(b.sizeFromShape(t),e);return r.makeTensorInfo(t,e,n)}function Bb(r){let{inputs:t,backend:e}=r,{x:n}=t;return e.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function vT(r){let{inputs:t,backend:e}=r,{input:n}=t,o=e.data.get(n.dataId).complexTensorInfos.real,s=e.data.get(o.dataId).values;return e.makeTensorInfo(o.shape,o.dtype,s)}function Gb(r,t,e,n){if(n==="int32"){let o=Int32Array.from(r);return[t,"int32",o]}if(n==="bool"){let o=b.toTypedArray([0],e),[s,a]=Pt((u,p)=>u!==p?1:0)(t,[],r,o,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${n}`)}function Jp(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Bb({inputs:{x:o},backend:e});let l=Nf(e,o.shape,o.dtype),c=Jp({inputs:{x:o},backend:e,attrs:{dtype:"float32"}}),m=ju({inputs:{real:c,imag:l},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),m}if(o.dtype==="complex64"){let l=vT({inputs:{input:o},backend:e}),c=Jp({inputs:{x:l},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(l),c}if(!b.hasEncodingLoss(o.dtype,s)){let l=Bb({inputs:{x:o},backend:e});return{dataId:l.dataId,shape:l.shape,dtype:s}}let a=e.data.get(o.dataId).values,[u,p,i]=Gb(a,o.shape,o.dtype,s);return e.makeTensorInfo(u,p,i)}function Mt(r,t,e,n){return e==null?({inputs:o,backend:s})=>{let{a,b:u}=o,p=s;Fn([a,u],r);let i=p.data.get(a.dataId).values,l=p.data.get(u.dataId).values,c=a.dtype==="string"?T.fromUint8ToStringArray(i):i,m=a.dtype==="string"?T.fromUint8ToStringArray(l):l,f=n||a.dtype,[d,g]=t(a.shape,u.shape,c,m,f);return p.makeTensorInfo(g,f,d)}:({inputs:o,backend:s})=>{let{a,b:u}=o,p=s;if(a.dtype==="complex64"||u.dtype==="complex64"){let i=Jp({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),l=p.data.get(i.dataId),c=l.complexTensorInfos.real,m=l.complexTensorInfos.imag,f=p.data.get(c.dataId).values,d=p.data.get(m.dataId).values,g=Jp({inputs:{x:u},backend:p,attrs:{dtype:"complex64"}}),h=p.data.get(g.dataId),x=h.complexTensorInfos.real,v=h.complexTensorInfos.imag,C=p.data.get(x.dataId).values,_=p.data.get(v.dataId).values,[$,D,F]=e(a.shape,u.shape,f,d,C,_),P=p.makeTensorInfo(F,"float32",$),L=p.makeTensorInfo(F,"float32",D),B=ju({inputs:{real:P,imag:L},backend:p});return p.disposeIntermediateTensorInfo(i),p.disposeIntermediateTensorInfo(g),p.disposeIntermediateTensorInfo(P),p.disposeIntermediateTensorInfo(L),B}else{let i=p.data.get(a.dataId).values,l=p.data.get(u.dataId).values,c=n||a.dtype,[m,f]=t(a.shape,u.shape,i,l,c);return p.makeTensorInfo(f,c,m)}}}function Xu(r){return(t,e,n,o,s,a)=>{let u=T.assertAndGetBroadcastShape(t,e),p=b.sizeFromShape(u),i=u.length,l=b.computeStrides(u),c=b.getTypedArrayFromDType("float32",p),m=b.getTypedArrayFromDType("float32",p),f=T.getBroadcastDims(t,u),d=T.getBroadcastDims(e,u),g=T.mergeRealAndImagArrays(n,o),h=T.mergeRealAndImagArrays(s,a),x=t.length,v=b.computeStrides(t),C=e.length,_=b.computeStrides(e);if(f.length+d.length===0)for(let $=0;$<c.length;$++){let D=$%g.length,F=$%h.length,P=r(g[D*2],g[D*2+1],h[F*2],h[F*2+1]);c[$]=P.real,m[$]=P.imag}else for(let $=0;$<c.length;$++){let D=b.indexToLoc($,i,l),F=D.slice(-x);f.forEach(H=>F[H]=0);let P=b.locToIndex(F,x,v),L=D.slice(-C);d.forEach(H=>L[H]=0);let B=b.locToIndex(L,C,_),U=r(g[P*2],g[P*2+1],h[B*2],h[B*2+1]);c[$]=U.real,m[$]=U.imag}return[c,m,u]}}var Vb=Pt((r,t)=>r+t),yU=Xu((r,t,e,n)=>({real:r+e,imag:t+n})),$Pt=Mt(Hr,Vb,yU);function IT(r,t,e,n,o){let s=b.sizeFromShape(n),a=b.makeZerosTypedArray(o,e);for(let u=0;u<r.length;u++){let p=r[u];if(p<0)throw new Error("Input x must be non-negative!");p>=o||(s>0?a[p]+=t[u]:a[p]+=1)}return a}function CT(r,t,e,n=!1){let o=r.shape[0],s=r.shape[1],a=xt([o,e],t.dtype);for(let u=0;u<o;u++)for(let p=0;p<s;p++){let i=r.get(u,p);if(i<0)throw new Error("Input x must be non-negative!");i>=e||(n?a.set(1,u,i):t.size>0?a.set(a.get(u,i)+t.get(u,p),u,i):a.set(a.get(u,i)+1,u,i))}return a}var Ub=Pt((r,t)=>r&t),MPt=Mt(Hn,Ub);function de(r){return(t,e,n)=>{let o=b.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)o[s]=r(t[s],n);return o}}function _f(r,t,e){let n=de(t);return je(r,n,e)}function je(r,t,e){return({inputs:n,attrs:o,backend:s})=>{let{x:a}=n;Fn(a,r);let u=s,p=u.data.get(a.dataId).values,i;if(a.dtype==="string"){if(!Array.isArray(p))throw new Error("String tensor's value was not an instance of Array");i=T.fromUint8ToStringArray(p)}else i=p;let l=e||a.dtype,c=t(i,l,o);return u.makeTensorInfo(a.shape,l,c)}}var Wb=de(r=>Math.ceil(r)),jPt=je(qn,Wb);function tl(r,t,e,n){let o=b.getArrayFromDType(e,b.sizeFromShape(t));if(n&&e!=="string"){let s=0;r.forEach(a=>{let u=b.sizeFromShape(a.shape);o.set(a.vals,s),s+=u})}else{let s=0;r.forEach(a=>{let u=e==="string"?T.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let i=0;i<a.shape[0];++i){let l=i*t[1]+s;for(let c=0;c<a.shape[1];++c)o[l+c]=u[p++]}s+=a.shape[1]})}return o}var zb=Pt((r,t)=>r===t?1:0),eMt=Mt(Kn,zb,null,"bool");var Hb=de(r=>Math.exp(r)),aMt=je(jn,Hb,"float32");var qb=de(r=>Math.expm1(r)),cMt=je(Xn,qb);var Kb=de(r=>Math.floor(r)),gMt=je(Yn,Kb);var jb=Pt((r,t)=>Math.floor(r/t)),vMt=Mt(Qn,jb,null,"int32");function ST(r,t,e,n,o,s,a,u,p){let i=xt([n,s],e);for(let l=0;l<n;l++){let c=[],m=0;for(let f=0;f<o;f++){let d=r[l*o+f];m+=d*a[f],c.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${c} does not index into ${u}`);for(let f=0;f<s;f++)i.values[l*s+f]=t.get(...t.indexToLoc(m*s+f))}return i}function TT(r,t,e){let n=xt(e,r.dtype);for(let o=0;o<n.size;++o){let a=n.indexToLoc(o).slice(),u=a[0],p=a[2],i=t.locToIndex([u,p]);a[2]=t.values[i];let l=r.locToIndex(a);0<=l&&l<r.values.length&&(n.values[o]=r.values[l])}return n}var Xb=Pt((r,t)=>r>t?1:0),$Mt=Mt(Zn,Xb,null,"bool");var Yb=Pt((r,t)=>r>=t?1:0),OMt=Mt(Jn,Yb,null,"bool");var Qb=Pt((r,t)=>r<t?1:0),GMt=Mt(to,Qb,null,"bool");var Zb=Pt((r,t)=>r<=t?1:0),HMt=Mt(eo,Zb,null,"bool");function NT(r,t,e){let n=(t-r)/(e-1),o=b.makeZerosTypedArray(e,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}var Jb=de(r=>Math.log(r)),ZMt=je(ro,Jb);function _T(r,t,e,n){let o=b.getTypedArrayFromDType(n,b.sizeFromShape(e));for(let s=0;s<o.length;++s){let a=s*t,u=r[a];for(let p=0;p<t;++p){let i=r[a+p];(Number.isNaN(i)||i>u)&&(u=i)}o[s]=u}return o}var tw=Pt((r,t)=>Math.max(r,t)),sLt=Mt(no,tw);var ew=Pt((r,t)=>Math.min(r,t)),lLt=Mt(oo,ew);var el=Pt((r,t)=>r*t),bU=Xu((r,t,e,n)=>({real:r*e-t*n,imag:r*n+t*e})),hLt=Mt(so,el,bU);function kT(r,t,e){let n=b.createScalarValue(-1,e);return el([],t,n,r,e)}var rw=Pt((r,t)=>r!==t?1:0),SLt=Mt(ao,rw,null,"bool");function nw(r,t,e,n,o){let s=t.length,a=b.sizeFromShape(t),u=b.computeStrides(t),p=b.computeStrides(o),i=b.getTypedArrayFromDType(e,b.sizeFromShape(o));for(let l=0;l<a;++l){let c=b.indexToLoc(l,s,u),m=new Array(c.length);for(let d=0;d<m.length;d++)m[d]=c[n[d]];let f=b.locToIndex(m,s,p);i[f]=r[l]}return i}function ET(r,t,e,n){let[o,s]=T.computeOutAndReduceShapes(r,n),a=Ee(t,"int32"),u=b.makeZerosTypedArray(b.sizeFromShape(o),a),p=b.sizeFromShape(s);for(let i=0;i<u.length;++i){let l=i*p,c=1;for(let m=0;m<p;++m)c*=e[l+m];u[i]=c}return{outVals:u,outShape:o,outDtype:a}}function wU(r,t,e){r.forEach((n,o)=>{if(n<0||n>=e){let s=b.indexToLoc(o,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${e})`)}})}function vU(r,t){for(let e=0;e<r.length;++e){let n=r[e],o=e===r.length-1?t:r[e+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function IU(r,t,e,n){let o=[],s=0,a=t.length-1+e.length,u=new Array(a).fill(null).map(()=>[0]);vU(e,n);let p=1;for(let i=0;i<t.length-1;++i){p*=t[i];let l=t[i+1];for(let c=1;c<p+1;++c)u[i].push(c*l)}for(let i=0;i<r.length;++i){let l=r[i],c=r[i]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=u[d],h=g[g.length-1]-f[l];for(let x=l;x<c;++x)u[d].push(f[x+1]+h)}l=f[l],c=f[c]}c!==l&&(o.push([l,c]),s+=c-l)}return{outSplits:u,valueSlices:o,numValues:s}}function CU(r){let t=[];for(let e=0;e<r.length;++e){let n=r[e].length,o=b.getArrayFromDType("int32",n);t.push(o),r[e].forEach((s,a)=>o[a]=s)}return t}function $T(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let n=t;n<r.length;n++)e[t-1]*=r[n];return e}function SU(r,t,e,n,o,s){let a=$T(t,2)[1],u=$T(s,2)[1],p=0;for(let i of e)for(let l=i[0];l<i[1];++l){for(let c=0;c<n;++c)o[p*u+c]=r[l*a+c];++p}}function TU(r,t,e,n,o){let s=t.slice();s[0]=o;let a=b.getArrayFromDType(e,b.sizeFromShape(s)),u=r.length,p=u===0?0:u/t[0];return SU(r,t,n,p,a,s),[a,s]}function AT(r,t,e,n,o,s,a,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(wU(s,a,p),n.length===0)throw new Error("params.rank must be nonzero");let i=n[0],{outSplits:l,valueSlices:c,numValues:m}=IU(s,a,r,i),f=CU(l),d=TU(e,n,o,c,m);return[f,d[0],d[1]]}var DT=2147483647;function RT(r,t,e,n,o,s,a){if(t.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let u=t.length===0,p=o.length===0,i=a.length===0,l=[];u||l.push(t[0]),p||l.push(o[0]),i||l.push(a[0]);for(let h=1;h<l.length;++h)if(l[h]!==l[h-1])throw new Error("starts, limits, and deltas must have the same shape");let c=l.length===0?1:l[0],m=b.getArrayFromDType("int32",c+1);m[0]=0;for(let h=0;h<c;++h){let x=u?r[0]:r[h],v=p?n[0]:n[h],C=i?s[0]:s[h];if(C===0)throw new Error("Requires delta != 0");let _;if(C>0&&v<x||C<0&&v>x)_=0;else if(_=Math.ceil(Math.abs((v-x)/C)),_>DT)throw new Error(`Requires ((limit - start) / delta) <= ${DT}`);m[h+1]=m[h]+_}let f=m[c],d=b.getArrayFromDType(e,f),g=0;for(let h=0;h<c;++h){let x=m[h+1]-m[h],v=u?r[0]:r[h],C=i?s[0]:s[h];for(let _=0;_<x;++_)d[g++]=v,v+=C}return[m,d]}var $r=T.RowPartitionType,ow=class r{constructor(t,e,n,o,s,a,u,p,i,l){this.shape=t,this.shapeShape=e,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=u,this.rowPartitionValues=p,this.rowPartitionValuesShapes=i,this.rowPartitionTypes=T.getRowPartitionTypesHelper(l),this.raggedRank=T.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===$r.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===$r.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case $r.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case $r.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${$r[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let n=0;for(let o=0;o<e-1;++o){let s=t[o+1]-t[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let n=0,o=t[0],s=0;for(let a=1;a<e;++a){let u=t[a];u!==o&&(o=u,s=Math.max(a-n,s),n=a)}return Math.max(e-n,s)}tensorShapeFromTensor(t,e,n=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return OT(t,n)}calculateOutputSize(t){let e=this.valuesShape,n=this.defaultValueShape;T.validateDefaultValueShape(n,e);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=T.combineRaggedTensorToTensorShapes(this.raggedRank,o,e);a[0]<0&&(a[0]=t);for(let u=1;u<=this.raggedRank;++u)a[u]<0&&(a[u]=this.getMaxWidth(u));return a}calculateFirstParentOutputIndex(t,e,n){let o=Math.min(t,n),s=[],a=0;for(let u=0;u<o;++u,a+=e)s.push(a);for(let u=o;u<t;++u)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,n,o){let s=t.length,a=[];for(let u=0;u<s-1;++u){let p=t[u+1]-t[u],i=Math.min(o,p),l=e[u];l===-1&&(i=0);for(let c=0;c<i;++c)a.push(l),l+=n;for(let c=0;c<p-i;++c)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,n,o){let s=t.length,a=[];if(s===0)return[];let u=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let i=e[p];a.push(i);for(let l=1;l<s;++l){let c=t[l];if(c===p)i>=0&&(++u,u<o?i+=n:i=-1);else{if(u=0,p=c,c>=e.length)throw new Error(`Got nextValueRowId=${c} which is not less than ${e.length}`);i=e[c]}a.push(i)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,n,o){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case $r.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,n,o);case $r.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,n,o);default:throw new Error(`Unsupported partition type: ${$r[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case $r.FIRST_DIM_SIZE:return t[0];case $r.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case $r.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${$r[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),n=this.calculateOutputSize(e),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let p=o.length-2;p>=0;--p)o[p]=o[p+1]*n[p+1];let s=OT(n,!1),a=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(o[0]*n[0]>0){let p=this.calculateFirstParentOutputIndex(e,o[0],n[0]);for(let i=1;i<=this.raggedRank;++i)p=this.calculateOutputIndex(i-1,p,o[i],n[i]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,n,o){if(n.length===0)return;let s=this.values,a=n,u=o.slice();u=u.slice(t+1);let p=b.sizeFromShape(u),i=e.length,l=this.defaultValue;if(l.length!==p&&l.length!==1){let d=this.defaultValueShape;pt(()=>{let g=R(l,d);l=Yr(g,u).dataSync()})}let c=0,m=0,f=0;for(let d=0;d<=i;++d){let g=d<i?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(c*p),x=a.subarray(m*p),v=(f-m)*p;FT(x,h,v)}if(d>=i){let h=n.length;g=Math.floor(h/p)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*p,g*p).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*p);FT(h,l,p),++f}g<0?(c=d+1,m=f):(c=d,m=f,f=m+1)}}};function FT(r,t,e){for(let n=0;n<e;n++)r[n]=t[n]}function OT(r,t){let e=[];for(let n of r){if(n<0){if(!t)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}e.push(n)}return e}function PT(r,t,e,n,o,s,a,u,p,i){return new ow(r,t,e,n,o,s,a,u,p,i).compute()}function rl(r,t,e,n){let o=r===t,s=r<t&&e<0,a=t<r&&e>1;if(o||s||a)return b.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((t-r)/e)),p=b.makeZerosTypedArray(u,n);t<r&&e===1&&(e=-1),p[0]=r;for(let i=1;i<p.length;i++)p[i]=p[i-1]+e;return p}var sw=de(r=>1/Math.sqrt(r)),jLt=je(uo,sw);function MT(r,t,e,n,o,s,a,u,p,i){let l=[n/o,o],c=r.values,m=t.values;if(n===0)return xt(e,t.dtype);let f=p instanceof hr?p:xt(l,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let v=c[d*a+x];g.push(v),h+=v*u[x]}if(h<0||h>=n/o)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<o;x++)i?f.values[h*o+x]+=m[d*o+x]:f.values[h*o+x]=t.rank===0?m[0]:m[d*o+x]}return f}var LT=de(r=>1/(1+Math.exp(-r))),e3t=_f(po,r=>1/(1+Math.exp(-r)));function Yu(r,t,e,n,o){let s=se.isSliceContinous(n,t,e),a=b.sizeFromShape(e),u=b.computeStrides(n);if(s){let c=se.computeFlatOffset(t,u);return o==="string"?r.slice(c,c+a):r.subarray(c,c+a)}let p=o==="string"?T.fromUint8ToStringArray(r):r,i=xt(n,o,p),l=xt(e,o);for(let c=0;c<l.size;++c){let m=l.indexToLoc(c),f=m.map((d,g)=>d+t[g]);l.set(i.get(...f),...m)}return o==="string"?T.fromStringArrayToUint8(l.values):l.values}function BT(r,t,e,n,o,s,a){let u=t[0],p=s[0],i=new Array(p),l=new Array(u),c=t[1];if(p===0){if(u!==0)throw new Error(T.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let h=b.getArrayFromDType(e,0),x=b.getArrayFromDType(o,0);return[h,[0,c],x,i,l]}let m=!0,f=0,d=new Array(p).fill(0);for(let h=0;h<u;++h){let x=r[h*c];if(x<0)throw new Error(T.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=p)throw new Error(T.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,p));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<p;++h){let x=d[h]===0;i[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=n;for(let v=0;v<u;++v)l[v]=v;return[h,[u,c],x,i,l]}else{let h=d[p-1],x=b.getArrayFromDType(e,h*c),v=b.getArrayFromDType(o,h),C=new Array(p).fill(0);for(let _=0;_<u;++_){let $=r[_*c],D=C[$],F=($===0?0:d[$-1])+D;C[$]++;for(let P=0;P<c;++P)x[F*c+P]=r[_*c+P];v[F]=n[_],l[_]=F}for(let _=0;_<p;++_)if(C[_]===0){let D=_===0?0:d[_-1];x[D*c+0]=_;for(let F=1;F<c;++F)x[D*c+F]=0;v[D]=a}return[x,[h,c],v,i,l]}}function GT(r,t,e,n,o){let s=b.sizeFromShape(n),a=t[0],u=o.length,p=[],i=1,l=-1;for(let h=0;h<u;++h){let x=o[h];if(x===-1){if(l!==-1)throw new Error(T.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(l,h));l=h,p.push(1)}else{if(x<0)throw new Error(T.getSparseReshapeNegativeOutputDimErrorMessage(h,x));i*=x,p.push(x)}}if(l!==-1){if(i<=0)throw new Error(T.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/i);if(i*h!==s)throw new Error(T.getSparseReshapeInputOutputMultipleErrorMessage(n,p));p[l]=h}if(b.sizeFromShape(p)!==s)throw new Error(T.getSparseReshapeInputOutputMismatchErrorMessage(n,p));let m=n.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*n[h+1]}let d=[];if(u>0){d[u-1]=1;for(let h=u-2;h>=0;--h)d[h]=d[h+1]*p[h+1]}let g=b.getArrayFromDType(e,a*u);for(let h=0;h<a;++h){let x=0;for(let v=0;v<m;++v)x+=r[h*m+v]*f[v];for(let v=0;v<u;++v)g[h*u+v]=Math.trunc(x/d[v]),x%=d[v]}return[g,[a,u],p]}function VT(r,t,e,n,o,s=!1,a=0){let u=n.length,p=[t[0],r.length/t[0]],i=p[1],c=u>0?o[u-1]+1:0;if(c<0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=c;let f=m.reduce((C,_)=>C*_,1),d=b.getArrayFromDType(e,f);if(u===0)return c>0&&d.fill(a),[d,m];if(c<=0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,v=o[g];for(;;){let C=0;if(h<u){if(C=o[h],v===C){++h;continue}if(v>=C)throw new Error(T.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(v<0||v>=c)throw new Error(T.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(v,c));v>x&&d.fill(a,x*i,v*i);for(let _=g;_<h;++_){let $=n[_];if($<0||$>=p[0])throw new Error(T.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(_,n[_],p[0]));for(let D=0;D<i;D++)d[v*i+D]+=r[$*i+D]}if(s)for(let _=0;_<i;_++)d[v*i+_]/=h-g;if(g=h,++h,x=v+1,v=C,h>u)break}return x<c&&d.fill(a,x*i,c*i),[d,m]}var UT=de(r=>Math.sqrt(r)),h3t=_f(lo,r=>Math.sqrt(r));var aw=Pt((r,t)=>{let e=r-t;return e*e}),w3t=Mt(co,aw);var iw=de((r,t)=>{let{pattern:e,replaceGlobal:n,rewrite:o}=t;return r.replace(new RegExp(e,n?"g":""),o)}),T3t=je(Wi,iw);function WT(r,t,e,n){let o=xt(r,t.dtype);for(let s=0;s<o.size;s++){let a=o.indexToLoc(s),u=new Array(a.length);for(let p=0;p<u.length;p++)u[p]=a[p]*e[p]+n[p];o.set(t.get(...u),...a)}return o}var uw=class{constructor(t,e,n,o,s,a){this.separator=b.encodeString(t),this.nGramWidths=e,this.leftPad=b.encodeString(n),this.rightPad=b.encodeString(o),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let n=this.getPadWidth(e);return Math.max(0,t+2*n-e+1)}createNGrams(t,e,n,o,s,a){for(let u=0;u<s;++u){let p=this.getPadWidth(a),i=Math.max(0,p-u),l=Math.max(0,p-(s-(u+1))),c=a-(i+l),m=e+(i>0?0:u-p),f=0;f+=i*this.leftPad.length;for(let v=0;v<c;++v)f+=t[m+v].length;f+=l*this.rightPad.length;let d=i+l+c-1;f+=d*this.separator.length,n[o+u]=new Uint8Array(f);let g=n[o+u],h=0,x=v=>v.forEach(C=>g[h++]=C);for(let v=0;v<i;++v)x(this.leftPad),x(this.separator);for(let v=0;v<c-1;++v)x(t[m+v]),x(this.separator);if(c>0){x(t[m+c-1]);for(let v=0;v<l;++v)x(this.separator),x(this.rightPad)}else{for(let v=0;v<l-1;++v)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let n=t.length,o=e.length;if(o>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let i=1;i<o;++i){let l=e[i]>=p;if(l=l&&e[i]<=n,!l)throw new Error(`Invalid split value ${e[i]}, must be in [${p}, ${n}]`);p=e[i]}if(p!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${p}`)}let s=o-1,a=b.getArrayFromDType("int32",o);if(n===0||o===0){let p=new Array(n);for(let i=0;i<=s;++i)a[i]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let i=e[p]-e[p-1],l=0;this.nGramWidths.forEach(c=>{l+=this.getNumNGrams(i,c)}),this.preserveShort&&i>0&&l===0&&(l=1),a[p]=a[p-1]+l}let u=new Array(a[s]);for(let p=0;p<s;++p){let i=e[p],l=a[p];if(this.nGramWidths.forEach(c=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,c);this.createNGrams(t,i,u,l,f,c),l+=f}),this.preserveShort&&l===a[p]){let c=e[p+1]-e[p];if(c===0)continue;let m=c+2*this.padWidth;this.createNGrams(t,i,u,l,1,m)}}return[u,a]}};function nl(r,t,e,n,o,s,a,u){return new uw(e,n,o,s,a,u).compute(r,t)}function NU(r,t,e,n){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let u=r.subarray(0,a);(!e||u.length!==0)&&n.push(u),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(o,s);(!e||a.length!==0)&&n.push(a),o=s+1}}function ol(r,t,e){let n=r.length,o=[],s=0,a=0,u=new Array(n);for(let m=0;m<n;++m){let f=o.length;NU(r[m],t,e,o);let d=o.length-f;u[m]=d,s+=d,a=Math.max(a,d)}let p=b.getArrayFromDType("int32",s*2),i=new Array(s),l=[n,a],c=0;for(let m=0;m<n;++m)for(let f=0;f<u[m];++f)p[c*2]=m,p[c*2+1]=f,i[c]=o[c],++c;return[p,i,l]}function sl(r,t){let e=b.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)e[n]=b.fingerPrint64(r[n]).modulo(t).getLowBitsUnsigned();return e}var pw=Pt((r,t)=>r-t),_U=Xu((r,t,e,n)=>({real:r-e,imag:t-n})),L3t=Mt(mo,pw,_U);function zT(r,t){let e=new Array(r.rank);for(let o=0;o<e.length;o++)e[o]=r.shape[o]*t[o];let n=xt(e,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let u=r.locToIndex(a);n.values[o]=r.values[u]}return n}var al=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function HT(r,t,e=0,n=r.length-1){for(;n>e;){if(n-e>600){let u=n-e+1,p=t-e+1,i=Math.log(u),l=.5*Math.exp(2*i/3),c=.5*Math.sqrt(i*l*(u-l)/u)*Math.sign(p-u/2),m=Math.max(e,Math.floor(t-p*l/u+c)),f=Math.min(n,Math.floor(t+(u-p)*l/u+c));HT(r,t,m,f)}let o=r[t],s=e,a=n;for(b.swap(r,e,t),al(r[n],o)>0&&b.swap(r,e,n);s<a;){for(b.swap(r,s,a),s++,a--;al(r[s],o)<0;)s=s+1;for(;al(r[a],o)>0;)a=a-1}al(r[e],o)===0?b.swap(r,e,a):(a=a+1,b.swap(r,a,n)),a<=t&&(e=a+1),t<=a&&(n=a-1)}}function qT(r,t,e,n,o){let s=t[t.length-1],[a,u]=[r.length/s,s],p=b.getTypedArrayFromDType(e,a*n),i=b.getTypedArrayFromDType("int32",a*n);for(let c=0;c<a;c++){let m=c*u,f=r.subarray(m,m+u),d=new Array(f.length);f.forEach((v,C)=>d[C]={value:v,index:C}),n<d.length&&(HT(d,n),d=d.slice(0,n)),o&&d.sort(al);let g=c*n,h=p.subarray(g,g+n),x=i.subarray(g,g+n);for(let v=0;v<n;v++)h[v]=d[v].value,x[v]=d[v].index}let l=t.slice();return l[l.length-1]=n,[xt(l,e,p),xt(l,"int32",i)]}function il(r,t,e,n){let o=b.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<o;d++)s[0]*=e[d];s[1]=e[o];for(let d=o+1;d<e.length;d++)s[2]*=e[d];let a=new Map,u=new Int32Array(e[o]),p=new hr(s,n,r),i=[],l=s[0]===1&&s[2]===1;for(let d=0;d<e[o];d++){let g;if(l)g=r[d].toString();else{let x=[];for(let v=0;v<s[0];v++)for(let C=0;C<s[2];C++)x.push(p.get(v,d,C));g=x.join(",")}let h=a.get(g);if(h!=null)u[d]=h;else{let x=a.size;a.set(g,x),u[d]=x,i.push(d)}}let c=s.slice();c[1]=a.size;let m=new hr(c,n);i.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(p.get(h,d,x),h,g,x)});let f=e.slice();return f[o]=c[1],{outputValues:m.values,outputShape:f,indices:u}}var{addImpl:KT,bincountImpl:kf,bincountReduceImpl:jT,bitwiseAndImpl:XT,castImpl:YT,ceilImpl:QT,concatImpl:ZT,equalImpl:JT,expImpl:tN,expm1Impl:eN,floorImpl:rN,gatherNdImpl:nN,gatherV2Impl:oN,greaterImpl:sN,greaterEqualImpl:aN,lessImpl:iN,lessEqualImpl:uN,linSpaceImpl:pN,logImpl:lN,maxImpl:cN,maximumImpl:mN,minimumImpl:fN,multiplyImpl:dN,negImpl:hN,notEqualImpl:gN,prodImpl:xN,raggedGatherImpl:yN,raggedRangeImpl:bN,raggedTensorToTensorImpl:wN,rangeImpl:vN,rsqrtImpl:IN,scatterImpl:CN,sigmoidImpl:SN,simpleAbsImpl:Ef,sliceImpl:TN,sparseFillEmptyRowsImpl:NN,sparseReshapeImpl:_N,sparseSegmentReductionImpl:$f,sqrtImpl:kN,staticRegexReplaceImpl:EN,stridedSliceImpl:$N,stringNGramsImpl:AN,stringSplitImpl:DN,stringToHashBucketFastImpl:RN,subImpl:FN,tileImpl:ON,topKImpl:PN,transposeImpl:Ca,uniqueImpl:MN}=lw;function cw(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function jt(r,t){return t===1?[r]:cw(r,t)}function LN(r,t){if(r===1)return"rc";let e="";for(let n=0;n<r;n++)e+=t[n],n<r-1&&(e+=",");return e}var Af=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Et(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=jt("rc",this.rank),n=it(this.rank),o=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${n} rc = getOutputCoords();

          if(${o}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let n=0;n<=1;n++)for(let o=0;o<=1;o++){let s=`${n===0?"r":"rp1"}, ${o===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let n=this.rank-2;n<this.rank;n++)e+=`${t[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],o=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${o};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Qu=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${kU(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Uu():Vu(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${n}

        setOutput(result);
      }
    `}};function kU(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?j0(["r","c","d"],"inputShape"):Br(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Df=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,n){let o=GN(e,n),s=VN(t,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=BN(t,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].pop();return this.usedTextures[s].push(p),p}let u;return o===xe.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):o===xe.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):o===xe.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):o===xe.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):o===xe.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),u}releaseTexture(t,e,n,o){if(this.freeTextures==null)return;let s=GN(n,o),a=VN(e,s,o);a in this.freeTextures||(this.freeTextures[a]=[]);let u=BN(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),p=A().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=u):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let i=this.usedTextures[a],l=i&&i.indexOf(t);if(l==null||l<0)throw new Error("Cannot release a texture that was never provided by this texture manager");i[l]=i[i.length-1],i.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function EU(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function BN(r,t,e,n,o){let s=$U(t,n),a;if(o){let[p,i]=un(r[0],r[1]);a=p*i}else{let[p,i]=ya(r[0],r[1]);a=p*i}let u=EU(e,s);return a*u}function $U(r,t){switch(r){case xe.PACKED_2X2_FLOAT32:return Mb(t);case xe.PACKED_2X2_FLOAT16:return Lb(t);case xe.UNPACKED_FLOAT32:return Fb(t);case xe.UNPACKED_FLOAT16:return Ob(t);case xe.PACKED_4X1_UNSIGNED_BYTE:return Pb(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function AU(r){return A().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?xe.PACKED_2X2_FLOAT32:xe.UNPACKED_FLOAT32:r?xe.PACKED_2X2_FLOAT16:xe.UNPACKED_FLOAT16}function GN(r,t){if(r===Se.UPLOAD)return xe.PACKED_2X2_FLOAT32;if(r===Se.RENDER||r==null)return AU(t);if(r===Se.DOWNLOAD||r===Se.PIXELS)return xe.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function VN(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var ye=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ae="if (isnan(x)) return x;",UN="return x;",mw="return abs(x);";var WN="return (x >= 0.0) ? x : (exp(x) - 1.0);",zN=ae+`
  return (x < 0.0) ? 0.0 : x;
`,HN=ae+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,ln="return x;",qN="return 1.0 / (1.0 + exp(-1.0 * x));";var jN="return x;",XN=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,YN=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,QN=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,ZN="return 1.0 / (1.0 + exp(-1.0 * x));",Xe=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Rf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length);let e=t.length,n=jt("rc",e),o=it(e),s=LN(e,n),a=n.slice(-2),u=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var RU=an.whereImpl,FU=1e-7,OU=1e-4,Ff={};function PU(r){return r in Ff||(Ff[r]={}),Ff[r]}var MU=A().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),LU=600;function BU(){return A().global.screen==null?1024:A().global.screen.height*A().global.screen.width*window.devicePixelRatio*LU/1024/1024}var Zu=class r extends hn{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!A().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Ia)e=t;else{let n=ar(A().getNumber("WEBGL_VERSION"),t);e=new Ia(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=ar(A().getNumber("WEBGL_VERSION"));e=new Ia(n),this.binaryCache=PU(A().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Df(this.gpgpu),this.numMBBeforeWarning=BU(),this.texData=new qo(this,kr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,n,o,s,a){let u=this.makeTensorInfo(e,n),p=this.texData.get(u.dataId);p.isPacked=!1,p.texture={texture:t,texShape:[o,s]},p.texShape=[o,s];let i=Xp(e),l=new Qp(i,!1,a),c=this.runWebGLProgram(l,[u],n,[[o,s]]);return c.shape=e,p.texture=null,this.disposeIntermediateTensorInfo(u),c.dataId}write(t,e,n){if((A().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||A().getBool("DEBUG"))&&this.checkNumericalProblems(t),n==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:e,dtype:n,values:t,usage:Se.UPLOAD,refCount:1}),o}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,n,o,s){if(A().getBool("DEBUG")&&this.checkNumericalProblems(e),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:n,dtype:o,values:e,usage:Se.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:n,dtype:o,complexTensorInfos:s,slice:a,shape:u,isPacked:p}=e;if(a!=null){let m;p?m=new Xe(u,ln):m=new ye(u,ln);let f=this.runWebGLProgram(m,[{dataId:t,shape:u,dtype:o}],o),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(n!=null)return this.convertAndCacheOnCPU(t);if(o==="string")return n;let i=this.activeTimers!=null,l;i&&(l=b.now());let c;if(o==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);c=T.mergeRealAndImagArrays(m,f)}else c=this.getValuesFromTexture(t);return i&&(this.downloadWaitMs+=b.now()-l),this.convertAndCacheOnCPU(t,c)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:n,shape:o,slice:s,dtype:a,complexTensorInfos:u,isPacked:p}=e;if(s!=null){let d;p?d=new Xe(o,ln):d=new ye(o,ln);let g=this.runWebGLProgram(d,[{dataId:t,shape:o,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(n!=null)return this.convertAndCacheOnCPU(t);if(A().getBool("DEBUG")&&!A().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&A().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let i=null,l;if(a!=="complex64"&&A().get("WEBGL_BUFFER_SUPPORTED")){l=this.decode(t);let d=this.texData.get(l.dataId);i=this.gpgpu.createBufferFromTexture(d.texture.texture,...Hp(o))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let c;if(a==="complex64"){let d=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),g=d[0],h=d[1];c=T.mergeRealAndImagArrays(g,h)}else if(i==null)c=this.getValuesFromTexture(t);else{let d=b.sizeFromShape(o);c=this.gpgpu.downloadFloat32MatrixFromBuffer(i,d)}if(l!=null&&this.disposeIntermediateTensorInfo(l),i!=null){let d=this.gpgpu.gl;K(d,()=>d.deleteBuffer(i))}let m=this.convertAndCacheOnCPU(t,c),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&kr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let n=this.texData.get(t),{values:o,shape:s,slice:a,dtype:u,isPacked:p,texture:i}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new Xe(s,ln):f=new ye(s,ln);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:u}],u),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(i==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let l=this.decode(t,e.customTexShape),c=kr().makeTensorFromTensorInfo(l),m=this.texData.get(l.dataId);return Object.assign({tensorRef:c},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let n=e.map(o=>b.decodeString(o));return xt(t.shape,t.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return xt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let n=t[e];if(!k0(n))throw A().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:n,isPacked:o}=this.texData.get(t),s=b.sizeFromShape(e);if(A().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Hp(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=A().getBool("WEBGL_PACK")&&o===!0,u=a?Xp(e):e,p=a?new Sf(u):new Cf(u),i=this.runWebGLProgram(p,[{shape:u,dtype:n,dataId:t}],"float32"),l=this.texData.get(i.dataId),c=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(l.texture.texture,l.texShape[0],l.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(i),c}timerAvailable(){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,t();let s=b.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=b.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);u.kernelMs=b.sum(p),u.getExtraProfileInfo=()=>p.map((i,l)=>({name:a[l],ms:i})).map(i=>`${i.name}: ${i.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:n}=this.texData.get(t);return n!=null&&(this.disposeData(n.real.dataId,e),this.disposeData(n.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:n,texShape:o,usage:s,isPacked:a,slice:u}=this.texData.get(t),p=u&&u.origDataId||t,i=this.dataRefCount.get(p);i>1?this.dataRefCount.set(p,i-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(e,o,s,a)));let l=this.texData.get(t);l.texture=null,l.texShape=null,l.isPacked=!1,l.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=MU){return A().getBool("WEBGL_CPU_FORWARD")&&t.every(n=>this.texData.get(n.dataId).texture==null&&b.sizeFromShape(n.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){T.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return RU(t.shape,e)}packedUnaryOp(t,e,n){let o=new Xe(t.shape,e),s=this.compileAndRun(o,[t],n);return kr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let o=Ef(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,o)}if(A().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,mw,t.dtype);let e=new ye(t.shape,mw),n=this.compileAndRun(e,[t]);return kr().makeTensorFromTensorInfo(n)}makeTensorInfo(t,e,n){let o;if(e==="string"&&n!=null&&n.length>0&&b.isString(n[0])){let s=n.map(a=>b.encodeString(a));o=this.write(s,t,e)}else o=this.write(n,t,e);return this.texData.get(o).usage=null,{dataId:o,shape:t,dtype:e}}makeOutput(t,e,n){return kr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,n),this)}unpackTensor(t){let e=new Rf(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Af(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let n=[Oo(t.shape),...Po(t.shape)],o={dtype:t.dtype,shape:n,dataId:t.dataId},s=[Oo(e),...Po(e)],a=new Qu(s,n),u=!0,p=[n],i=this.runWebGLProgram(a,[o],t.dtype,p,u);return{dataId:i.dataId,shape:e,dtype:i.dtype}}decode(t,e){let n=this.texData.get(t),{isPacked:o,shape:s,dtype:a}=n;if(e!=null){let m=b.sizeFromShape(s),f=e[0]*e[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=Xp(s),p;o?p=new If(u):p=new vf(u);let i=!0,l=[e??Hp(u)],c=this.runWebGLProgram(p,[{shape:u,dtype:a,dataId:t}],a,l,i,e);return{dtype:a,shape:s,dataId:c.dataId}}runWebGLProgram(t,e,n,o,s=!1,a){let u=this.makeTensorInfo(t.outputShape,n),p=this.texData.get(u.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===Fo.DENSE){let x=a??Hp(t.outputShape);p.texShape=x.map(v=>v*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),b.sizeFromShape(u.shape)===0)return p.values=b.getTypedArrayFromDType(u.dtype,0),u;let i=[],l=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let v=this.texData.get(x.dataId);if(v.texture==null){if(!t.packedInputs&&b.sizeFromShape(x.shape)<=A().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:v.values};t.packedInputs&&(v.isPacked=!0,v.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!v.isPacked!=!!t.packedInputs)x=v.isPacked?this.unpackTensor(x):this.packTensor(x),i.push(x),v=this.texData.get(x.dataId);else if(v.isPacked&&!ba(v.shape,x.shape)){let C=x,_=x.shape;x.shape=v.shape,x=this.packedReshape(x,_),i.push(x),v=this.texData.get(x.dataId),C.shape=_}return{shape:x.shape,texData:v,isUniform:!1}});this.uploadToGPU(u.dataId);let c={shape:u.shape,texData:p,isUniform:!1},m=rT(t,l,c),f=this.getAndSaveBinary(m,()=>tT(this.gpgpu,t,l,c)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),A().get("ENGINE_COMPILE_ONLY")||eT(this.gpgpu,f,l,c,o),i.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=A().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=b.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!A().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),x}return u}compileAndRun(t,e,n,o,s=!1){return n=n||e[0].dtype,this.runWebGLProgram(t,e,n,o,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(A().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=pt(()=>{if(!A().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=A().getBool("DEBUG");A().set("DEBUG",!1);let e=this.abs(rt(1e-8)).dataSync()[0];if(A().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?FU:OU}uploadToGPU(t){let e=this.texData.get(t),{shape:n,dtype:o,values:s,texture:a,usage:u,isPacked:p}=e;if(a!=null)return;let i=this.activeTimers!=null,l;i&&(l=b.now());let c=e.texShape;if(c==null&&(c=V0(n,p),e.texShape=c),s!=null){let m=Xp(n),f,d=c[1],g=c[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!h)&&([d,g]=un(c[0],c[1])),p?f=new Tf(m,h):f=new Qp(m,h);let x=h?[g,d]:c,v=this.makeTensorInfo(x,o),C=this.texData.get(v.dataId);h?C.usage=Se.PIXELS:C.usage=Se.UPLOAD,C.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(v.dataId),d,g,s);let _=[[g,d]],D=this.runWebGLProgram(f,[v],o,_,!0),F=this.texData.get(D.dataId);e.texShape=F.texShape,e.isPacked=F.isPacked,e.usage=F.usage,A().get("ENGINE_COMPILE_ONLY")?this.disposeData(D.dataId):(e.texture=F.texture,e.values=null,this.texData.delete(D.dataId)),this.disposeIntermediateTensorInfo(v),i&&(this.uploadWaitMs+=b.now()-l)}else{let m=this.acquireTexture(c,u,o,p);e.texture=m}}convertAndCacheOnCPU(t,e){let n=this.texData.get(t),{dtype:o}=n;return e!=null&&(n.values=GU(e,o)),n.values}acquireTexture(t,e,n,o){if(this.numBytesInGPU+=this.computeBytes(t,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,o)}computeBytes(t,e){return t[0]*t[1]*b.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(e),o(!0)}catch(s){throw s}});t.push(n)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await vb(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(Eb(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:u,outTexShapeLocation:p}=Rb(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=n,t.infLoc=o,t.nanLoc=s,t.outShapeLocation=a,t.outShapeStridesLocation=u,t.outTexShapeLocation=p}}createTensorFromGPUData(t,e,n){t.channels=t.channels||"RGBA";let{texture:o,height:s,width:a,channels:u}=t,p=kr().backend;if(!p.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let i=p.writeTexture(o,e,n,s,a,u);return kr().makeTensorFromDataId(i,e,n,p)}};Zu.nextDataId=0;function GU(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<e.length;++n)e[n]=Math.round(r[n]);return e}else throw new Error(`Unknown dtype ${t}`)}$o.isBrowser()&&jm("webgl",()=>new Zu,2);var Ju=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Ye=class{constructor(t,e,n){this.variableNames=["A","B"],this.outputShape=T.assertAndGetBroadcastShape(e,n),this.enableShapeUniforms=Et(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var ur=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var ir=class{constructor(t,e,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=T.assertAndGetBroadcastShape(e,n);let s=this.outputShape.length;this.enableShapeUniforms=Et(s);let a="";if(o)if(s===0||b.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${it(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=jt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function Xt(r){let{inputs:t,backend:e}=r,{x:n}=t;return e.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var JN={kernelName:yn,backendName:"webgl",kernelFunc:Xt};function Qe(r){let{inputs:t,backend:e}=r,{real:n,imag:o}=t,s=e.makeTensorInfo(n.shape,"complex64"),a=e.texData.get(s.dataId),u=Xt({inputs:{x:n},backend:e}),p=Xt({inputs:{x:o},backend:e});return a.complexTensorInfos={real:u,imag:p},s}var t_={kernelName:Sp,backendName:"webgl",kernelFunc:Qe};var fw="return (a < 0.) ? b * a : a;",dw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function VU(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{alpha:s}=n,a=e.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),u=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(dw,o.shape,a.shape):new Ye(fw,o.shape,a.shape),p=e.runWebGLProgram(u,[o,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var e_={kernelName:ys,backendName:"webgl",kernelFunc:VU};var hw="return (a < 0.) ? b * a : a;",gw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function UU(r){let{inputs:t,backend:e}=r,{x:n,alpha:o}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(gw,n.shape,o.shape):new Ye(hw,n.shape,o.shape);return e.runWebGLProgram(s,[n,o],"float32")}var r_={kernelName:Rs,backendName:"webgl",kernelFunc:UU};var Ar="if (isnan(x)) return x;";function Q({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:n}){return({inputs:o,backend:s})=>{let{x:a}=o,u=s,p=n||a.dtype;if(u.shouldExecuteOnCPU([a])&&e!=null){let c=u.texData.get(a.dataId),m=e(c.values,p);return u.makeTensorInfo(a.shape,p,m)}let i=A().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,l;return i?l=new Xe(a.shape,t):l=new ye(a.shape,r),u.runWebGLProgram(l,[a],p)}}function _t({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:a,backend:u})=>{let{a:p,b:i}=a,l=u;if(n&&p.dtype==="complex64"){let d=l.texData.get(p.dataId),g=l.texData.get(i.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(C=>{let[_,$]=C,D={dataId:_.dataId,dtype:_.dtype,shape:p.shape},F={dataId:$.dataId,dtype:$.dtype,shape:i.shape},P=new Ye(r,p.shape,i.shape);return l.runWebGLProgram(P,[D,F],Ee(_.dtype,$.dtype))}),v=Qe({inputs:{real:h,imag:x},backend:l});return l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(x),v}let c=s||Ee(p.dtype,i.dtype);if((p.dtype==="string"||i.dtype==="string"||l.shouldExecuteOnCPU([p,i]))&&o!=null){let d=l.texData.get(p.dataId).values,g=l.texData.get(i.dataId).values,h=p.dtype==="string"?T.fromUint8ToStringArray(d):d,x=p.dtype==="string"?T.fromUint8ToStringArray(g):g,[v,C]=o(p.shape,i.shape,h,x,c),_=l.makeTensorInfo(C,c),$=l.texData.get(_.dataId);return $.values=v,_}let m=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new ir(t,p.shape,i.shape,e):f=new Ye(r,p.shape,i.shape),l.runWebGLProgram(f,[p,i],c)}}function On(r,t=!1){if(r==="linear")return t?jN:UN;if(r==="relu")return t?YN:zN;if(r==="elu")return t?XN:WN;if(r==="relu6")return t?QN:HN;if(r==="prelu")return t?gw:hw;if(r==="leakyrelu")return t?dw:fw;if(r==="sigmoid")return t?ZN:qN;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var tp=class{constructor(t,e,n,o=!1,s=!1,a=!1,u=null,p=!1,i=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=Et(this.outputShape.length);let l=o?t[1]:t[2],c=Math.ceil(l/2),m=o?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";u&&(p?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:i?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:h=`vec4 activation(vec4 x) {
          ${u}
        }`,x="result = activation(result);");let v=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),i&&this.variableNames.push("leakyreluAlpha");let C="rc.x",_="rc.x";t[0]<e[0]?C=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(_=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${c}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${C};
        int batchB = ${_};
        for (int i = 0; i < ${c}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${v}

        ${x}

        setOutput(result);
      }
    `}};var xw={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},ul=class{constructor(t,e,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=T.assertAndGetBroadcastShape(e,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var n_="return a * b;";function pl(r){let{inputs:t,backend:e}=r,{a:n,b:o}=t,s=T.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=e.texData.get(n.dataId),p=e.texData.get(o.dataId),i=new ul(xw.REAL,n.shape,o.shape),l=new ul(xw.IMAG,n.shape,o.shape),c=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:o.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:o.shape}],m=e.runWebGLProgram(i,c,"float32"),f=e.runWebGLProgram(l,c,"float32"),d=Qe({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([n,o])){let u=e.texData.get(n.dataId),p=e.texData.get(o.dataId),[i,l]=dN(n.shape,o.shape,u.values,p.values,s),c=e.makeTensorInfo(l,s),m=e.texData.get(c.dataId);return m.values=i,c}let a;return A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new ir(n_,n.shape,o.shape):a=new Ye(n_,n.shape,o.shape),e.runWebGLProgram(a,[n,o],s)}var o_={kernelName:so,backendName:"webgl",kernelFunc:pl};function s_(r,t,e){let n=[Oo(r.shape),...Po(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[Oo(t),...Po(t)],a=new Qu(s,n),u=!0,p=[n],i=e.runWebGLProgram(a,[o],r.dtype,p,u);return{dataId:i.dataId,shape:t,dtype:i.dtype}}function G(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{shape:s}=n,a=e,u=b.sizeFromShape(o.shape),p=b.inferFromImplicitShape(s,u),i=b.sizeFromShape(p);b.assert(u===i,()=>`The new shape (${p}) has ${i} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let l=a.texData.get(o.dataId);return l.isPacked&&!ba(o.shape,p)&&!(l.texture!==null&&ba(l.shape,p))?s_(o,p,a):(a.incRef(o.dataId),{dataId:o.dataId,shape:p,dtype:o.dtype})}var a_={kernelName:Ei,backendName:"webgl",kernelFunc:G};var ll=class{constructor(t,e){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=t;this.outputShape=[o,a];let u=Math.floor(n/4)*4,p=n%4,i="sumValue += dot(values, ones);";if(e!=null){let c=1/e;i=`sumValue += dot(values * ${b.isInt(c)?c.toPrecision(2):c}, ones);`}let l="";s%n>0&&(l=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${l}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${i}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${i}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${i}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${i}
        }
        setOutput(sumValue);
      }
    `}};var Of=class{constructor(t,e){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=t;this.outputShape=[o,a];let u="0.0",p="";e==="prod"?u="1.0":e==="min"?(u="1.0 / 1e-20",p="min"):e==="max"&&(u="-1.0 / 1e-20",p="max");let i=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?i="sumValue":e==="prod"?i="prodValue":e==="all"?i="allValue":e==="any"&&(i="anyValue");let l=Math.floor(n/4)*4,c=n%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(u="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(u="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${u});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${c===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${c===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${c===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${i});
      }
    `}};function zU(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],n=T.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:n,outSize:Math.ceil(e/n)})}return t}function pr(r,t,e,n){let o=zU(r.shape),s=r;for(let a=0;a<o.length;a++){let{inSize:u,windowSize:p,outSize:i}=o[a],l,c;e==="mean"?l=a===0?new ll({windowSize:p,inSize:u,batchSize:r.shape[0],outSize:i},u):new ll({windowSize:p,inSize:u,batchSize:r.shape[0],outSize:i}):l=new Of({windowSize:p,inSize:u,batchSize:r.shape[0],outSize:i},e),c=s,s=n.runWebGLProgram(l,[s],t),c.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(c)}return s}var Pf=class{constructor(t,e){this.variableNames=["A"];let n=new Array(t.length);for(let a=0;a<n.length;a++)n[a]=t[e[a]];this.outputShape=n,this.rank=n.length;let o=it(this.rank),s=HU(e);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function HU(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(t);for(let o=0;o<r.length;o++)n[r[o]]=e[o];return n.join()}var Mf=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(t.length);for(let l=0;l<n.length;l++)n[l]=t[e[l]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=it(this.rank),s=cw("rc",this.rank),a=new Array(this.rank);for(let l=0;l<e.length;l++)a[e[l]]=s[l];let u=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${n[this.rank-1]}`,i=`getChannel(getA(${a.join()}), ${u})`;this.userCode=`
    void main() {
      ${o} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${i};
      if(${p}) {
        result[1] = ${i};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${i};
        if(${p}) {
          result[3] = ${i};
        }
      }
      setOutput(result);
    }
    `}};function Mo(r,t,e){let n=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Mf(r.shape,t):new Pf(r.shape,t);return e.runWebGLProgram(n,[r],r.dtype)}function i_(r,t,e,n){let o=t,s=r.shape.length,a=b.parseAxisParam(o,r.shape),u=a,p=T.getAxesPermutation(u,s),i=p!=null,l=r;i&&(l=Mo(r,p,n),u=T.getInnerMostAxes(u.length,s)),T.assertAxesAreInnerMostDims("sum",u,s);let[c,m]=T.computeOutAndReduceShapes(l.shape,u),f=c;e&&(f=T.expandShapeToKeepDim(c,a));let d=b.sizeFromShape(m),h=b.sizeFromShape(r.shape)/d,x=G({inputs:{x:l},attrs:{shape:[h,d]},backend:n}),v=ra(r.dtype),C=pr(x,v,"sum",n),_=G({inputs:{x:C},attrs:{shape:f},backend:n});return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(C),i&&n.disposeIntermediateTensorInfo(l),_}function Sa(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,keepDims:a}=n;return i_(o,s,a,e)}var u_={kernelName:Vs,backendName:"webgl",kernelFunc:Sa};function Lt(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{perm:s}=n,a=e,u=o.shape.length,p=new Array(u);for(let l=0;l<p.length;l++)p[l]=o.shape[s[l]];let i;if(a.shouldExecuteOnCPU([o])){let c=a.texData.get(o.dataId).values,m=Ca(c,o.shape,o.dtype,s,p);i=a.makeTensorInfo(p,o.dtype);let f=a.texData.get(i.dataId);f.values=m}else i=Mo(o,s,a);return i}var p_={kernelName:qr,backendName:"webgl",kernelFunc:Lt};var yw=1e3;function Ta({a:r,b:t,transposeA:e,transposeB:n,backend:o,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:u=0,activation:p=null}){let i=r.shape.length,l=t.shape.length,c=e?r.shape[i-2]:r.shape[i-1],m=n?t.shape[l-1]:t.shape[l-2],f=e?r.shape[i-1]:r.shape[i-2],d=n?t.shape[l-2]:t.shape[l-1],g=r.shape.slice(0,-2),h=t.shape.slice(0,-2),x=b.sizeFromShape(g),v=b.sizeFromShape(h),_=Sr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);b.assert(c===m,()=>`Error in matMul: inner shapes (${c}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${n} must match.`);let $=e?[x,c,f]:[x,f,c],D=n?[v,d,m]:[v,m,d],F=G({inputs:{x:r},backend:o,attrs:{shape:$}}),P=G({inputs:{x:t},backend:o,attrs:{shape:D}}),L=[F,P],B=Math.max(x,v),U=e?F.shape[1]:F.shape[2],H=s!=null,tt=a!=null,ut=p==="leakyrelu",lt=p!=null?On(p,!0):null,$t=H||tt||ut||lt!=null,ct;if((f===1||d===1)&&U>yw&&$t===!1){let Yt=F,le=P;e&&(Yt=Lt({inputs:{x:F},backend:o,attrs:{perm:[0,2,1]}}),L.push(Yt)),n&&(le=Lt({inputs:{x:P},backend:o,attrs:{perm:[0,2,1]}}),L.push(le));let De=d!==1,Jt=d===1,oe=Yt;De&&(oe=G({inputs:{x:Yt},backend:o,attrs:{shape:[B,U,1]}}),L.push(oe));let Ft=d===1?2:1,br=le;Jt&&(br=G({inputs:{x:le},backend:o,attrs:{shape:[B,1,U]}}),L.push(br));let cr=pl({inputs:{a:oe,b:br},backend:o});ct=Sa({inputs:{x:cr},backend:o,attrs:{axis:Ft,keepDims:!0}}),L.push(cr)}else{let Yt=Ee(r.dtype,t.dtype),le=new tp($,D,[B,f,d],e,n,H,lt,tt,ut),De=[F,P];if(s!=null&&De.push(s),tt&&De.push(a),ut){let Jt=o.makeTensorInfo([],"float32",b.createScalarValue(u,"float32"));De.push(Jt),L.push(Jt)}ct=o.runWebGLProgram(le,De,Yt)}let Dt=G({inputs:{x:ct},backend:o,attrs:{shape:_}});L.push(ct);for(let Yt of L)o.disposeIntermediateTensorInfo(Yt);return Dt}function qU(r){let{inputs:t,backend:e,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=t,{transposeA:p,transposeB:i,activation:l,leakyreluAlpha:c}=n;return Ta({a:o,b:s,transposeA:p,transposeB:i,backend:e,bias:a,preluActivationWeights:u,leakyreluAlpha:c,activation:l})}var l_={kernelName:fo,backendName:"webgl",kernelFunc:qU};var c_="return abs(x);";function KU(r){let{inputs:t,backend:e}=r,{x:n}=t;if(e.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=e.texData.get(n.dataId),a=Ef(s.values);return e.makeTensorInfo(n.shape,n.dtype,a)}let o;return A().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new Xe(n.shape,c_):o=new ye(n.shape,c_),e.runWebGLProgram(o,[n],n.dtype)}var m_={kernelName:Qo,backendName:"webgl",kernelFunc:KU};var jU=ae+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,XU=Q({opSnippet:jU}),f_={kernelName:za,backendName:"webgl",kernelFunc:XU};var YU=ae+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,QU=Q({opSnippet:YU}),d_={kernelName:Ha,backendName:"webgl",kernelFunc:QU};var h_="return a + b;",ZU=_t({opSnippet:h_,packedOpSnippet:h_,supportsComplex:!0,cpuKernelImpl:KT}),g_={kernelName:Hr,backendName:"webgl",kernelFunc:ZU};var Lf=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};var Bf=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function Gf(r){let{inputs:t,backend:e}=r,n=t;if(n.length===1)return Xt({inputs:{x:n[0]},backend:e});if(n.length>A().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(n.length/2),i=Gf({inputs:n.slice(0,p),backend:e}),l=Gf({inputs:n.slice(p),backend:e});return Gf({inputs:[i,l],backend:e})}let o=n.map(p=>p.dtype).reduce((p,i)=>Ee(p,i)),s=n.map(p=>p.shape),u=A().getBool("WEBGL_PACK")?new Bf(n[0].shape,s):new Lf(n[0].shape,s);return e.runWebGLProgram(u,n,o)}var x_={kernelName:Zo,backendName:"webgl",kernelFunc:Gf};function JU(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,keepDims:a}=n,u=o.shape.length,p=b.parseAxisParam(s,o.shape),i=p,l=T.getAxesPermutation(i,u),c=o;l!=null&&(c=Lt({inputs:{x:o},backend:e,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,u)),T.assertAxesAreInnerMostDims("all",i,u);let[m,f]=T.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=G({inputs:{x:c},backend:e,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"all",e),x;if(a){let v=T.expandShapeToKeepDim(m,p);x=G({inputs:{x:h},backend:e,attrs:{shape:v}})}else x=G({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(c),x}var y_={kernelName:Jo,backendName:"webgl",kernelFunc:JU};function tW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,keepDims:a}=n,u=o.shape.length,p=b.parseAxisParam(s,o.shape),i=p,l=T.getAxesPermutation(i,u),c=o;l!=null&&(c=Lt({inputs:{x:o},backend:e,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,u)),T.assertAxesAreInnerMostDims("any",i,u);let[m,f]=T.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=G({inputs:{x:c},backend:e,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"any",e),x;if(a){let v=T.expandShapeToKeepDim(m,p);x=G({inputs:{x:h},backend:e,attrs:{shape:v}})}else x=G({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(c),x}var b_={kernelName:ts,backendName:"webgl",kernelFunc:tW};var Vf=class{constructor(t,e,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:a}=t;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let u=e==="max"?">":"<",p=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${o}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${u} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Uf=class{constructor(t,e,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,p=u.length,i=it(p),l=jt("coords",p),c,m;if(a===1){m=p+1;let P=it(m);c=`
        ${P} sourceLocR = ${P}(${l.join()}, 0);
        ++${l[p-1]};
        ${P} sourceLocG = ${P}(${l.join()}, 0);
        ++${l[p-2]};
        ${P} sourceLocA = ${P}(${l.join()}, 0);
        --${l[p-1]};
        ${P} sourceLocB = ${P}(${l.join()}, 0);
        --${l[p-2]};`}else m=p,c=`
        ${i} sourceLocR = coords;
        ++${l[p-1]};
        ${i} sourceLocG = coords;
        ++${l[p-2]};
        ${i} sourceLocA = coords;
        --${l[p-1]};
        ${i} sourceLocB = coords;
        --${l[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(P=>"int "+P),h=jt("sourceLocR",m-1).concat("inIdx.r"),x=jt("sourceLocG",m-1).concat("inIdx.g"),v=jt("sourceLocB",m-1).concat("inIdx.b"),C=jt("sourceLocA",m-1).concat("inIdx.a"),_=n==="max"?"greaterThan":"lessThan",$=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${v.join()}),
                             getBestIndicesAChannel(${C.join()})));`,D=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${v.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${C.join()}) : 0.)`,F=o?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${F}
      void main() {
        ${i} coords = getOutputCoords();
        bool hasNextCol = ${l[p-1]} < ${u[p-1]-1};
        bool hasNextRow = ${l[p-2]} < ${u[p-2]-1};
        ${c}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${D};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${D};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${_}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function w_(r,t,e,n=null){let o=t.shape[0],s=t.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let a=T.computeOptimalWindowSize(s),u={windowSize:a,inSize:s,batchSize:o,outSize:Math.ceil(s/a)},p=new Vf(u,e,n==null),i=[t];n!=null&&i.push(n);let l=r.runWebGLProgram(p,i,"int32");if(l.shape[1]===1)return l;let c=w_(r,t,e,l);return r.disposeIntermediateTensorInfo(l),c}function v_(r,t,e,n=null){let o=n!=null?n.shape:t.shape,s=o[o.length-1],a=T.computeOptimalWindowSize(s),u=new Uf(o,a,e,n==null),p=n==null?[t]:[t,n],i=r.runWebGLProgram(u,p,"int32");if(i.shape.length===t.shape.length){let l=v_(r,t,e,i);return r.disposeIntermediateTensorInfo(i),l}return i}function Wf(r,t,e,n){let o=[e];if(T.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,t.shape.length),!A().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),u=a!==null&&a.isPacked,p=t;u&&(p=r.unpackTensor(t),s.push(p));let[i,l]=T.computeOutAndReduceShapes(p.shape,o),c=b.sizeFromShape(l),m=G({inputs:{x:p},backend:r,attrs:{shape:[-1,c]}});s.push(m);let f=w_(r,m,n);s.push(f);let d=G({inputs:{x:f},backend:r,attrs:{shape:i}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return v_(r,t,n)}function eW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=T.getAxesPermutation(a,o.shape.length),p=o,i=[];u!=null&&(p=Lt({inputs:{x:o},backend:e,attrs:{perm:u}}),i.push(p),a=T.getInnerMostAxes(a.length,p.shape.length)),T.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let l=Wf(e,p,a[0],"max");return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var I_={kernelName:qa,backendName:"webgl",kernelFunc:eW};function rW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=T.getAxesPermutation(a,o.shape.length),p=o,i=[];u!=null&&(p=Lt({inputs:{x:o},backend:e,attrs:{perm:u}}),i.push(p),a=T.getInnerMostAxes(a.length,p.shape.length)),T.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let l=Wf(e,p,a[0],"min");return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var C_={kernelName:Ka,backendName:"webgl",kernelFunc:rW};var nW=ae+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,oW=Q({opSnippet:nW}),S_={kernelName:ja,backendName:"webgl",kernelFunc:oW};var sW=ae+"return log(x + sqrt(x * x + 1.0));",aW=Q({opSnippet:sW}),T_={kernelName:Xa,backendName:"webgl",kernelFunc:aW};var iW=ae+`
  return atan(x);
`,uW=Q({opSnippet:iW}),N_={kernelName:Ya,backendName:"webgl",kernelFunc:uW};var pW=Ju+`
  return atan(a, b);
`,lW=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,cW=_t({opSnippet:pW,packedOpSnippet:lW}),__={kernelName:Za,backendName:"webgl",kernelFunc:cW};var mW=ae+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,fW=Q({opSnippet:mW}),k_={kernelName:Qa,backendName:"webgl",kernelFunc:fW};var Gr=class{constructor(t,e,n,o=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,u=t.strideHeight,p=t.strideWidth,i=t.dilationHeight,l=t.dilationWidth,c=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,v="0.0";if(g||(v="-1.0 / 1e-20"),n){let P=">=";this.userCode=`
        const ivec2 strides = ivec2(${u}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${l}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value ${P} currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${o?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let C="max",_=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(_="avgValue / max(count, 1.0)");let $=Math.floor(a/4)*4,D=a%4,F=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${C}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${v};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${v});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${c};
            wR += ${i}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${l};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              getValue(batch, xR, xC + 3 * ${l}, d)
            );

            ${F}
          }

          int xC = xCCorner + ${$};
          if (${D===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${D===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${D===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              initializationValue
            );

            ${F}
          }
        }
        setOutput(${_});
      }
    `}},Lo=class{constructor(t,e,n,o=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,u=t.strideDepth,p=t.strideHeight,i=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,v=t.padInfo.left;this.outputShape=t.outShape;let C=e==="avg",_="0.0";if(C||(_="-1.0 / 1e-20"),n){let B=">=";this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${p}, ${i});
        const ivec3 pads = ivec3(${h}, ${x}, ${v});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${l}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${c}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value ${B} currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${o?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",D=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(D="avgValue / max(count, 1.0)");let F=Math.floor(a/4)*4,P=a%4,L=`
      if (${C}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${p}, ${i});
      const ivec3 pads = ivec3(${h}, ${x}, ${v});
      const float initializationValue = ${_};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${_});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${l}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${F}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${L}
            }

            int xC = xCCorner + ${F};
            if (${P===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${P===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${P===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${L}
            }
          }
        }
        setOutput(${D});
      }
    `}};function dW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t;pn(o,"avgPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:p}=n,i=1;b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,i,u,p);if(l.filterWidth===1&&l.filterHeight===1&&b.arraysEqual(l.inShape,l.outShape))return Xt({inputs:{x:o},backend:e});let c=new Gr(l,"avg",!1);return e.runWebGLProgram(c,[o],"float32")}var E_={kernelName:es,backendName:"webgl",kernelFunc:dW};function hW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{filterSize:s,strides:a,pad:u,dimRoundingMode:p,dataFormat:i}=n,l=[1,1,1],c=T.computePool3DInfo(o.shape,s,a,l,u,p,i),m=new Lo(c,"avg",!1);return e.runWebGLProgram(m,[o],"float32")}var $_={kernelName:Ja,backendName:"webgl",kernelFunc:hW};var zf=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,n=t.filterWidth,o=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,i=t.effectiveFilterWidth,l=p-1-t.padInfo.top,c=i-1-t.padInfo.left,m=1/(e*n);this.userCode=`
      const ivec2 pads = ivec2(${l}, ${c});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i};
            wC+= ${u}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Hf=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,n=t.filterHeight,o=t.filterWidth,s=t.strideDepth,a=t.strideHeight,u=t.strideWidth,p=t.dilationDepth,i=t.dilationHeight,l=t.dilationWidth,c=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=c-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*n*o);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${l}) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function gW(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,a=s,{filterSize:u,strides:p,pad:i,dimRoundingMode:l}=n,c=[1,1,1],m=T.computePool3DInfo(a.shape,u,p,c,i,l),f=new Hf(m);return e.runWebGLProgram(f,[o],a.dtype)}var A_={kernelName:lc,backendName:"webgl",kernelFunc:gW};function xW(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,a=s;pn([o,s],"avgPoolGrad");let{filterSize:u,strides:p,pad:i}=n,l=T.computePool2DInfo(a.shape,u,p,1,i),c=new zf(l);return e.runWebGLProgram(c,[o],a.dtype)}var D_={kernelName:pc,backendName:"webgl",kernelFunc:xW};function yW(r){let{inputs:t,backend:e,attrs:n}=r,{a:o,b:s}=t,{transposeA:a,transposeB:u}=n;return Ta({a:o,b:s,transposeA:a,transposeB:u,backend:e})}var R_={kernelName:rs,backendName:"webgl",kernelFunc:yW};var qf=class{constructor(t,e,n,o,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(t,e),T.assertAndGetBroadcastShape(t,n);let u="0.0";o!=null&&(T.assertAndGetBroadcastShape(t,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let p="1.0";s!=null&&(T.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Kf=class{constructor(t,e,n,o,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(t,e),T.assertAndGetBroadcastShape(t,n);let u="vec4(0.0)";o!=null&&(T.assertAndGetBroadcastShape(t,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(T.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var bW=({inputs:r,backend:t,attrs:e})=>{let{x:n,mean:o,variance:s,offset:a,scale:u}=r;b.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(a==null||o.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let i=[n,o,s],l=null;a!=null&&(l=a.shape,i.push(a));let c=null;u!=null&&(c=u.shape,i.push(u));let m=A().getBool("WEBGL_PACK_NORMALIZATION")?new Kf(n.shape,o.shape,s.shape,l,c,p):new qf(n.shape,o.shape,s.shape,l,c,p);return t.runWebGLProgram(m,i,i[0].dtype)},F_={kernelName:gs,backendName:"webgl",kernelFunc:bW};var jf=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=it(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=wW(this.rank),o,s=t.map((a,u)=>`sourceLoc.${bw[u]} = start[${u}] + coords.${bw[u]};`);o=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},bw=["x","y","z","w","u","v"];function wW(r){if(r===1)return"sourceLoc";if(r<=6)return bw.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Xf=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=it(this.rank),n=jt("coords",this.rank),o=jt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,a=`getChannel(getSource(${o.join()}), ${s})`,u=`
      result.x = ${a};
      if (++${n[this.rank-1]} < ${t[this.rank-1]}) {
        ++${o[this.rank-1]};
        result.y = ${a};
        --${o[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${t[this.rank-2]}) {
        ++${o[this.rank-2]};
        result.z = ${a};
        if (++${n[this.rank-1]} < ${t[this.rank-1]}) {
          ++${o[this.rank-1]};
          result.w = ${a};
        }
      }
    `,i=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((l,c)=>`start[${c}]`).join()});`:t.map((l,c)=>`${o[c]} = ${n[c]} + start[${c}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${i}
        vec4 result = vec4(0.);
        ${u}
        ${p}
        setOutput(result);
      }
    `}};function vW(r,t,e,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(e,r.dtype),a=n.texData.get(s.dataId);Object.assign(a,o),a.refCount=1,a.shape=e,a.dtype=r.dtype;let u=se.computeFlatOffset(t,b.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),a.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let p=n.dataRefCount.get(a.slice.origDataId)||1;return n.dataRefCount.set(a.slice.origDataId,p+1),s}function Vr(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{begin:s,size:a}=n,[u,p]=se.parseSliceParams(o,s,a);if(se.assertParamsValid(o,u,p),b.sizeFromShape(p)===0)return e.makeTensorInfo(p,o.dtype,[]);if(e.shouldExecuteOnCPU([o])||o.dtype==="string"){let c=e.texData.get(o.dataId),m=TN(c.values,u,p,o.shape,o.dtype);return e.makeTensorInfo(p,o.dtype,m)}let{isPacked:i}=e.texData.get(o.dataId),l=se.isSliceContinous(o.shape,u,p);if(i||!l){let c=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Xf(p):new jf(p),m=[u];return e.runWebGLProgram(c,[o],o.dtype,m)}return e.uploadToGPU(o.dataId),vW(o,u,p,e)}var O_={kernelName:Gs,backendName:"webgl",kernelFunc:Vr};var IW=r=>{let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{blockShape:s,crops:a}=n;b.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((v,C)=>v*C),p=T.getReshaped(o.shape,s,u),i=T.getPermuted(p.length,s.length),l=T.getReshapedPermuted(o.shape,s,u),c=T.getSliceBeginCoords(a,s.length),m=T.getSliceSize(l,a,s.length),f=[],d=G({inputs:{x:o},backend:e,attrs:{shape:p}}),g=Lt({inputs:{x:d},backend:e,attrs:{perm:i}}),h=G({inputs:{x:g},backend:e,attrs:{shape:l}}),x=Vr({inputs:{x:h},backend:e,attrs:{begin:c,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(v=>e.disposeIntermediateTensorInfo(v)),x},P_={kernelName:ti,backendName:"webgl",kernelFunc:IW};function CW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,weights:s}=t,{size:a}=n,u=e.readSync(o.dataId),p=e.readSync(s.dataId),i=kf(u,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,i)}var M_={kernelName:ns,backendName:"webgl",kernelFunc:CW};var SW=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,TW=`
  return float(int(a.r) & int(b.r));
`;function NW(r){let{inputs:t,backend:e}=r,{a:n,b:o}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=A().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([n,o])||a===1){let p=e.texData.get(n.dataId).values,i=e.texData.get(o.dataId).values,[l,c]=XT(n.shape,o.shape,p,i,n.dtype),m=e.makeTensorInfo(c,n.dtype),f=e.texData.get(m.dataId);return f.values=l,m}let u;return s?u=new ir(SW,n.shape,o.shape,!1):u=new Ye(TW,n.shape,o.shape),e.runWebGLProgram(u,[n,o],n.dtype)}var L_={kernelName:Hn,backendName:"webgl",kernelFunc:NW};function _W(r){let{inputs:t,backend:e}=r,{s0:n,s1:o}=t,s=e.readSync(n.dataId),a=e.readSync(o.dataId),u=T.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var B_={kernelName:ei,backendName:"webgl",kernelFunc:_W};var kW="return float(a != b);",ww=_t({opSnippet:kW,cpuKernelImpl:gN,dtype:"bool"}),G_={kernelName:ao,backendName:"webgl",kernelFunc:ww};function Pn(r){let{inputs:t,backend:e}=r,{input:n}=t,o=e.texData.get(n.dataId);return Xt({inputs:{x:o.complexTensorInfos.real},backend:e})}var V_={kernelName:kp,backendName:"webgl",kernelFunc:Pn};var EW="return float(int(x));";function U_(r,t){let e=new ye(r.shape,EW),n=t.runWebGLProgram(e,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function vw(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Xt({inputs:{x:o},backend:e});let a=Nr(o.shape),u=vw({inputs:{x:o},backend:e,attrs:{dtype:"float32"}}),p=Qe({inputs:{real:u,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(u),p}if(o.dtype==="complex64"){let a=Pn({inputs:{input:o},backend:e}),u=vw({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),u}if(!b.hasEncodingLoss(o.dtype,s)){let a=Xt({inputs:{x:o},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([o])){let a=e.texData.get(o.dataId).values,[u,p,i]=YT(a,o.shape,o.dtype,s);return e.makeTensorInfo(u,p,i)}if(s==="int32")return U_(o,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),p=ww({inputs:{a:o,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var W_={kernelName:xn,backendName:"webgl",kernelFunc:vw};var z_="return ceil(x);",$W=Q({opSnippet:z_,packedOpSnippet:z_,cpuKernelImpl:QT}),H_={kernelName:qn,backendName:"webgl",kernelFunc:$W};var Yf=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Qf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function AW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{clipValueMin:s,clipValueMax:a}=n,u;A().getBool("WEBGL_PACK_CLIP")?u=new Qf(o.shape):u=new Yf(o.shape);let p=[[s],[a]];return e.runWebGLProgram(u,[o],o.dtype,p)}var q_={kernelName:os,backendName:"webgl",kernelFunc:AW};var Zf=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function K_(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function DW(r){let{inputs:t,backend:e}=r,{x:n}=t,o=e.texData.get(n.dataId),s=new Zf(n.shape),a=[K_(n,o.complexTensorInfos.real),K_(n,o.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var j_={kernelName:cc,backendName:"webgl",kernelFunc:DW};var Jf=class{constructor(t){this.outputShape=[],this.outputShape=T.computeOutShape(t,1),this.variableNames=t.map((a,u)=>`T${u}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let n=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let u=e[a-1];n.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${u}));`)}let o=e.length,s=e[e.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};var ed=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=T.computeOutShape(t,e);let n=this.outputShape,o=n.length,s=it(o),a=jt("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=t.map((g,h)=>`T${h}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let g=1;g<p.length;g++)p[g]=p[g-1]+t[g][e];let i=u[e],l=u.slice(-2),c=u.join(),m=`if (${i} < ${p[0]}) {
        return getChannel(
            getT0(${c}), vec2(${l.join()}));
        }`;for(let g=1;g<p.length;g++){let h=p[g-1];m+=`
        if (${i} < ${p[g]}  && ${i} >= ${p[g-1]}) {
          return getChannel(
            getT${g}(${td(u,i,h)}),
            vec2(${td(l,i,h)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${td(u,i,d)}),
          vec2(${td(l,i,d)}));`,this.userCode=`
      float getValue(${u.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[o-1]} = ${a[o-1]} + 1;
        if (${a[o-1]} < ${n[o-1]}) {
          result.g = getValue(${a});
        }

        ${a[o-2]} = ${a[o-2]} + 1;
        if (${a[o-2]} < ${n[o-2]}) {
          result.a = getValue(${a});
        }

        ${a[o-1]} = ${a[o-1]} - 1;
        if (${a[o-2]} < ${n[o-2]} &&
            ${a[o-1]} < ${n[o-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function td(r,t,e){let n=r.indexOf(t);return r.map((s,a)=>a===n?`${s} - ${e}`:s).join()}function Na(r){let{inputs:t,backend:e}=r,{input:n}=t,o=e.texData.get(n.dataId);return Xt({inputs:{x:o.complexTensorInfos.imag},backend:e})}var X_={kernelName:yc,backendName:"webgl",kernelFunc:Na};function ep(r,t,e){let n=r[0].dtype;if(n==="complex64"){let f=r.map(v=>Pn({inputs:{input:v},backend:e})),d=r.map(v=>Na({inputs:{input:v},backend:e})),g=ep(f,t,e),h=ep(d,t,e),x=Qe({inputs:{real:g,imag:h},backend:e});return f.forEach(v=>e.disposeIntermediateTensorInfo(v)),d.forEach(v=>e.disposeIntermediateTensorInfo(v)),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),x}let o=e.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let f=r.map(_=>{let D=[-1,b.sizeFromShape(_.shape.slice(t))];return G({inputs:{x:_},backend:e,attrs:{shape:D}})}),d=f.map(_=>({vals:e.readSync(_.dataId),shape:_.shape})),g=T.computeOutShape(f.map(_=>_.shape),1),h=f[0].shape[0]===1,x=ZT(d,g,n,h),v=T.computeOutShape(r.map(_=>_.shape),t),C=e.makeTensorInfo(v,n,x);return f.forEach(_=>e.disposeIntermediateTensorInfo(_)),C}let s=r.filter(f=>b.sizeFromShape(f.shape)>0),a=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=a?new ye(r[0].shape,ln):new Xe(r[0].shape,ln);return e.runWebGLProgram(f,r,n)}let u=A().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let f=[];for(let g=0;g<s.length;g+=u){let h=s.slice(g,g+u);f.push(ep(h,t,e))}let d=ep(f,t,e);for(let g of f)e.disposeIntermediateTensorInfo(g);return d}if(a){let f=new ed(s.map(d=>d.shape),t);return e.runWebGLProgram(f,s,n)}let{tensors2D:p,outShape:i}=RW(s,t,e),l=new Jf(p.map(f=>f.shape)),c=e.runWebGLProgram(l,p,n);p.forEach(f=>e.disposeIntermediateTensorInfo(f));let m=G({inputs:{x:c},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(c),m}function RW(r,t,e){let n=T.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>G({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:n}}function Iw(r){let{inputs:t,backend:e,attrs:n}=r,{axis:o}=n,s=b.parseAxisParam(o,t[0].shape)[0],a=t.map(i=>i.shape);T.assertParamsConsistent(a,s);let u=T.computeOutShape(t.map(i=>i.shape),s);if(b.sizeFromShape(u)===0)return e.makeTensorInfo(u,t[0].dtype,[]);let p=t.filter(i=>b.sizeFromShape(i.shape)>0);return p.length===1?Xt({inputs:{x:p[0]},backend:e}):ep(p,s,e)}var Y_={kernelName:ri,backendName:"webgl",kernelFunc:Iw};var rp=class{constructor(t,e=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,u=t.padInfo.left,p=t.strideHeight,i=t.strideWidth,l=t.dilationHeight,c=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,v=h?2:3,C=h?3:1,_="",$="";n&&(o?_=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?_=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:_=`
          float activation(float x) {
            ${n}
          }
        `,$="result = activation(result);");let D=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${_}

      const ivec2 strides = ivec2(${p}, ${i});
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${C}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${v}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${l};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${c};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${D}
        ${$}
        setOutput(result);
      }
    `}},rd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,n=t.padInfo.top,o=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,u=t.strideWidth,p=t.dilationDepth,i=t.dilationHeight,l=t.dilationWidth,c=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${u});
      const ivec3 pads = ivec3(${e}, ${n}, ${o});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${c}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${i};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${l};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var np=class{constructor(t,e=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Et(this.outputShape.length);let a=t.padInfo.left,u=t.strideWidth,p=t.dilationWidth,i=t.filterHeight,l=t.filterWidth,c=l,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<l;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${i}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<l;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(c+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,u===1){if(x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<l)){let v=a%2===0?b.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${v};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):v===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${v};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<l&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<l&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<l&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<l&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";n&&(o?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:f=`vec4 activation(vec4 x) {
           ${n}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var nd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Et(this.outputShape.length);let{dataFormat:n}=e,o=Vt(),s=n==="channelsLast",a=s?1:2,u=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,i="";for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)i+=`
          blockIndex = rc.z + ${c};
          pos = rc.y + ${l};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${u}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${l*2+c}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${l*2+c}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${i}

        ${o.output} = result;
      }
    `}};function od(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function sd({x:r,filter:t,convInfo:e,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let p=r.shape,i=n.texData.get(r.dataId),l=e.inChannels,c=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let _=od(s.shape,f);_!=null&&(s=G({inputs:{x:s},backend:n,attrs:{shape:_}}),x.push(s))}if(o!=null){let _=od(o.shape,f);_!=null&&(o=G({inputs:{x:o},backend:n,attrs:{shape:_}}),x.push(o))}if(!((c===1||m===1)&&l>yw)&&i.isPacked&&f&&i.texture!=null&&p[2]%2!==0&&b.arraysEqual(i.shape.slice(-3),p.slice(-3))){let _=p[0]*p[1]*(p[2]+1),$={dataId:r.dataId,shape:[1,_,e.inChannels],dtype:r.dtype},D=i.shape;i.shape=i.shape.slice(),i.shape[i.shape.length-2]++,b.assert(ba(i.shape,$.shape),()=>`packed reshape ${i.shape} to ${$.shape} isn't free`);let F=G({inputs:{x:t},backend:n,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(F);let P=Ta({a:$,b:F,backend:n,transposeA:d,transposeB:g,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a}),L=n.texData.get(P.dataId);b.assert(L.isPacked,()=>"batchMatMul result is expected to be packed"),i.shape=D,L.shape=e.outShape,h=Xt({inputs:{x:P},backend:n}),h.shape=e.outShape,x.push(P)}else{let _=e.outHeight*e.outWidth,$=G({inputs:{x:r},backend:n,attrs:{shape:f?[e.batchSize,_,e.inChannels]:[e.batchSize,e.inChannels,_]}}),D=G({inputs:{x:t},backend:n,attrs:{shape:[1,e.inChannels,e.outChannels]}}),F=Ta({a:f?$:D,b:f?D:$,transposeA:!f,transposeB:g,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a});h=G({inputs:{x:F},backend:n,attrs:{shape:e.outShape}}),x.push($),x.push(D),x.push(F)}for(let _ of x)n.disposeIntermediateTensorInfo(_);return h}function ad({x:r,filter:t,convInfo:e,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let{filterWidth:p,filterHeight:i,inChannels:l,outWidth:c,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=p*i*l,h=m*c,x=[e.batchSize,g,h],v=!0,C=!1,_=[];if(s!=null){let Dt=od(s.shape,d);Dt!=null&&(s=G({inputs:{x:s},backend:n,attrs:{shape:Dt}}),_.push(s))}if(o!=null){let Dt=od(o.shape,d);Dt!=null&&(o=G({inputs:{x:o},backend:n,attrs:{shape:Dt}}),_.push(o))}let $=G({inputs:{x:t},backend:n,attrs:{shape:[1,g,b.sizeFromShape(t.shape)/g]}});_.push($);let D=new nd(x,e),F=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],P=n.runWebGLProgram(D,[r],"float32",F),L=G({inputs:{x:P},backend:n,attrs:{shape:x}});_.push(P),_.push(L);let B=o!=null,U=s!=null,H=u==="leakyrelu",tt=u?On(u,!0):null,ut=new tp(d?L.shape:$.shape,d?$.shape:L.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],v,C,B,tt,U,H),lt=d?[L,$]:[$,L];if(o&&lt.push(o),U&&lt.push(s),H){let Dt=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));lt.push(Dt),_.push(Dt)}let $t=n.runWebGLProgram(ut,lt,"float32"),ct=G({inputs:{x:$t},backend:n,attrs:{shape:e.outShape}});_.push($t);for(let Dt of _)n.disposeIntermediateTensorInfo(Dt);return ct}function FW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dataFormat:p,dilations:i,dimRoundingMode:l}=n,c=T.convertConv2DDataFormat(p),m=T.computeConv2DInfo(o.shape,s.shape,a,i,u,l,!1,c),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=sd({x:o,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&c==="channelsLast"&&A().getBool("WEBGL_EXP_CONV")){let g=new np(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[o,s],"float32",h)}else if(A().getBool("WEBGL_CONV_IM2COL"))f=ad({x:o,filter:s,convInfo:m,backend:e});else{let g=new rp(m);f=e.runWebGLProgram(g,[o,s],"float32")}let d=G({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var Q_={kernelName:ss,backendName:"webgl",kernelFunc:FW};var id=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,n=t.strideWidth,o=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${o};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},ud=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,n=t.filterWidth,o=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",u=e-1-t.padInfo.top,p=n-1-t.padInfo.left,i=a?1:2,l=a?2:3,c=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${c}];

        ivec2 dyCorner = ivec2(coords[${i}], coords[${l}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},pd=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,n=t.strideHeight,o=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,u=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${o} - ${u};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},ld=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,n=t.filterHeight,o=t.filterWidth,s=t.strideDepth,a=t.strideHeight,u=t.strideWidth,p=e-1-t.padInfo.front,i=n-1-t.padInfo.top,l=o-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${i}, ${l});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${o}; wC++) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${o} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function OW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,dy:s}=t,{strides:a,pad:u,dataFormat:p,dimRoundingMode:i,filterShape:l}=n,c=T.convertConv2DDataFormat(p),m=T.computeConv2DInfo(o.shape,l,a,1,u,i,!1,c),f=new id(m);return e.runWebGLProgram(f,[o,s],"float32")}var Z_={kernelName:mc,backendName:"webgl",kernelFunc:OW};var cd=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Et(this.outputShape.length);let e=t.filterHeight,n=t.filterWidth,o=e-1-t.padInfo.top,s=n-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function PW(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,filter:s}=t,{inputShape:a,strides:u,pad:p,dataFormat:i,dimRoundingMode:l}=n,c=T.convertConv2DDataFormat(i),m=T.computeConv2DInfo(a,s.shape,u,1,p,l,!1,c);if(A().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&c==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new cd(m);return e.runWebGLProgram(d,[o,s],"float32",f)}else{let f=new ud(m);return e.runWebGLProgram(f,[o,s],"float32")}}var J_={kernelName:as,backendName:"webgl",kernelFunc:PW};function MW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dilations:p}=n,i=T.computeConv3DInfo(o.shape,s.shape,a,p,u),l=new rd(i);return e.runWebGLProgram(l,[o,s],"float32")}var t1={kernelName:is,backendName:"webgl",kernelFunc:MW};function LW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,dy:s}=t,{strides:a,pad:u,filterShape:p}=n,i=T.computeConv3DInfo(o.shape,p,a,1,u),l=new pd(i);return e.runWebGLProgram(l,[o,s],"float32")}var e1={kernelName:Tp,backendName:"webgl",kernelFunc:LW};function BW(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,filter:s}=t,{pad:a,strides:u,inputShape:p}=n,i=T.computeConv3DInfo(p,s.shape,u,1,a),l=new ld(i);return e.runWebGLProgram(l,[o,s],"float32")}var r1={kernelName:us,backendName:"webgl",kernelFunc:BW};var GW=Ar+`
  return cos(x);
`,VW=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${ur}
  return result;
`,UW=Q({opSnippet:GW,packedOpSnippet:VW}),n1={kernelName:ni,backendName:"webgl",kernelFunc:UW};var WW=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,zW=Q({opSnippet:WW}),o1={kernelName:oi,backendName:"webgl",kernelFunc:zW};var md=class{constructor(t,e,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,u,p,i]=t,[l]=e,[c,m]=n;this.outputShape=[l,c,m,i];let f=o==="bilinear"?1:0,[d,g]=[`${u-1}.0`,`${p-1}.0`],[h,x,v]=c>1?[`${(u-1)/(c-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[C,_,$]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${C});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${_};

        float in_y = ${v};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var HW=r=>{let{inputs:t,backend:e,attrs:n}=r,{image:o,boxes:s,boxInd:a}=t,{cropSize:u,method:p,extrapolationValue:i}=n,l=new md(o.shape,s.shape,u,p,i);return e.runWebGLProgram(l,[o,s,a],"float32")},s1={kernelName:cs,backendName:"webgl",kernelFunc:HW};var _a;(function(r){r.Prod="*",r.Sum="+"})(_a||(_a={}));var cl=class{constructor(t,e,n,o){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===_a.Prod?"1.0":"0.0",u=n?a:`getX(${a1(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],i="",l="";n?(i=o?`end != ${p-1}`:"end != 0",l=o?"end + 1":"end - 1"):(i=o?`end + pow2 < ${p}`:"end >= pow2",l=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${it(s)} coords = getOutputCoords();
        int end = ${i1(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${i}) {
          int idx = ${l};
          ${i1(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${a1(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function a1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function i1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function fd(r,t,e,n,o,s){let a=t.shape.length,u=T.getAxesPermutation([n],a),p=t;u!=null&&(p=Lt({inputs:{x:t},backend:e,attrs:{perm:u}}));let i=T.getInnerMostAxes(1,a)[0];if(i!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${n}`);let l=p.shape[i],c=Xt({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(l))-1;m++){let f=new cl(r,p.shape,!1,s),d=[[m]],g=c;c=e.runWebGLProgram(f,[c],c.dtype,d),e.disposeIntermediateTensorInfo(g)}if(o){let m=new cl(r,p.shape,o,s),f=c;c=e.runWebGLProgram(m,[c],c.dtype),e.disposeIntermediateTensorInfo(f)}if(u!=null){let m=T.getUndoAxesPermutation(u),f=Lt({inputs:{x:c},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(p),f}return c}function qW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,exclusive:a,reverse:u}=n;return fd(_a.Prod,o,e,s,a,u)}var u1={kernelName:ps,backendName:"webgl",kernelFunc:qW};function KW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,exclusive:a,reverse:u}=n;return fd(_a.Sum,o,e,s,a,u)}var p1={kernelName:ls,backendName:"webgl",kernelFunc:KW};function jW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,weights:s}=t,{size:a,binaryOutput:u}=n;if(o.shape.length===1){let p=e.readSync(o.dataId),i=e.readSync(s.dataId),l=kf(p,i,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}else if(o.shape.length===2){let p=e.bufferSync(o),i=e.bufferSync(s),l=jT(p,i,a,u);return e.makeTensorInfo(l.shape,s.dtype,l.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var l1={kernelName:si,backendName:"webgl",kernelFunc:jW};var dd=class{constructor(t,e,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function XW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:a}=n,u=o.shape[0],p=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],l=a==="NHWC"?o.shape[3]:o.shape[1],c=p*s,m=i*s,f=l/(s*s),d=a==="NHWC"?[u,c,m,f]:[u,f,c,m],g=new dd(d,s,a);return e.runWebGLProgram(g,[o],o.dtype)}var c1={kernelName:ms,backendName:"webgl",kernelFunc:XW};var op=class{constructor(t,e=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Et(this.outputShape.length);let a=t.filterHeight,u=t.filterWidth,p=t.outChannels/t.inChannels,i="",l="";n&&(o?i=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?i=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:i=`
          float activation(float x) {
            ${n}
          }
        `,l="result = activation(result);");let c=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${i}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${u}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${c}
        ${l}
        setOutput(result);
      }
    `}};var sp=class{constructor(t,e=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Et(this.outputShape.length);let a=t.outChannels/t.inChannels,u=t.padInfo.left,p=t.strideWidth,i=t.dilationWidth,l=t.filterHeight,c=t.filterWidth,m=c,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<c;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${l}; r++) {
      `;for(let x=0;x<c;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let v=x*2;if(f+=`
          xC = xCCorner + ${v*i};
          `,p===1){if(v<c&&(u%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }
              `,i===1&&v>0?f+=`
                xC${v} = vec4(xTexelC${v-2}.zw, xTexelC${v}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${v} = vec4(previous.zw, xTexelC${v}.xy);
                  } else {
                    xC${v} = vec4(0.0, 0.0, xTexelC${v}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xC${v} = xTexelC${v};
                `,v+1<c)){let C=u%2===0?b.nearestLargerEven(i):i;i%2===0&&u%2===1||i%2!==0&&u%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${C};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                    xTexelC${v+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${v+1}.zw = vec2(0.0);
                    }
                    xTexelC${v+1}Ready = 1;
                  }
                  `,i>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${v+1} = vec4(previous.zw, xTexelC${v+1}.xy);
                    } else {
                     xC${v+1} = vec4(0.0, 0.0, xTexelC${v+1}.xy);
                    }
                    `:f+=`
                    xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.xy);
                    `):C===1?f+=`
                    xC${v+1} = xTexelC${v};
                    `:f+=`
                    xCOffset = xC + ${C};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                      xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${v+1}.zw = vec2(0.0);
                      }
                      xTexelC${v+1}Ready = 1;
                    }

                    xC${v+1} = xTexelC${v+1};
                    `}}else v<c&&(u%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.0);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
              `,v+1<c&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${v+1} = vec4(xTexelC${v+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(
                  xTexelC${v}.xy, xTexelC${v+1}.xy);
              `,v+1<c&&(f+=`
                  xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
                `)));v<c&&(f+=`
            wTexel = getW(r, ${v}, d1, q);
            dotProd += xC${v} * vec4(wTexel.xz, wTexel.xz);
          `,v+1<c&&(f+=`
              wTexel = getW(r, ${v+1}, d1, q);
              dotProd += xC${v+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";n&&(o?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:d=`vec4 activation(vec4 x) {
          ${n}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function YW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dilations:p,dimRoundingMode:i}=n,l=p;l==null&&(l=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(a,l),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=T.computeConv2DInfo(o.shape,s.shape,a,l,u,i,!0),m;A().getBool("WEBGL_PACK_DEPTHWISECONV")&&c.strideWidth<=2&&c.outChannels/c.inChannels===1?m=new sp(c):m=new op(c);let f=[[c.padInfo.top,c.padInfo.left],[c.strideHeight,c.strideWidth],[c.dilationHeight,c.dilationWidth],[c.inHeight,c.inWidth]];return e.runWebGLProgram(m,[o,s],"float32",f)}var m1={kernelName:fs,backendName:"webgl",kernelFunc:YW};var hd=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,n=t.strideWidth,o=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${o};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},gd=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,n=t.filterWidth,o=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,u=n-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function QW(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,dy:s}=t,{strides:a,dilations:u,pad:p,dimRoundingMode:i,filterShape:l}=n,c=T.computeConv2DInfo(o.shape,l,a,u,p,i,!0),m=new hd(c);return e.runWebGLProgram(m,[o,s],"float32")}var f1={kernelName:fc,backendName:"webgl",kernelFunc:QW};function ZW(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,filter:s}=t,{strides:a,dilations:u,pad:p,dimRoundingMode:i,inputShape:l}=n,c=T.computeConv2DInfo(l,s.shape,a,u,p,i,!0),m=new gd(c);return e.runWebGLProgram(m,[o,s],"float32")}var d1={kernelName:dc,backendName:"webgl",kernelFunc:ZW};var xd=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function JW(r){let{inputs:t,backend:e}=r,{x:n}=t,o=[...n.shape,...n.shape],s=b.sizeFromShape(n.shape),a=G({inputs:{x:n},backend:e,attrs:{shape:[s]}}),u=new xd(s),p=e.runWebGLProgram(u,[a],a.dtype),i=G({inputs:{x:p},backend:e,attrs:{shape:o}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),i}var h1={kernelName:ai,backendName:"webgl",kernelFunc:JW};var yd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:n,padInfo:o,strideHeight:s,strideWidth:a,filterHeight:u,filterWidth:p,dilationHeight:i,dilationWidth:l}=t,{top:c,left:m}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${c}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${u}; h++) {
          int hIn = hBeg + h * ${i};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${l};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function tz(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dilations:p}=n,i=T.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",p),l,c=new yd(i);l=e.runWebGLProgram(c,[o,s],"float32");let m=G({inputs:{x:l},backend:e,attrs:{shape:i.outShape}});return e.disposeIntermediateTensorInfo(l),m}var g1={kernelName:ds,backendName:"webgl",kernelFunc:tz};function ez(r){let{inputs:t,backend:e,attrs:n}=r,{equation:o}=n,s=t,{allDims:a,summedDims:u,idDims:p}=T.decodeEinsumEquation(o,s.length);T.checkEinsumDimSizes(a.length,p,s);let{path:i,steps:l}=T.getEinsumComputePath(u,p),c=l.length,m=null,f=a.length,d=[];for(let g=0;g<c;++g){for(let h of l[g]){let{permutationIndices:x,expandDims:v}=T.getEinsumPermutation(f,p[h]),C;T.isIdentityPermutation(x)?C=s[h]:(C=Lt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(C));let _=C.shape.slice();for(let $=0;$<v.length;++$)_.splice(v[$],0,1);b.arraysEqual(C.shape,_)||(C=G({inputs:{x:C},backend:e,attrs:{shape:_}}),d.push(C)),m===null?m=C:(m=pl({inputs:{a:C,b:m},backend:e}),d.push(m))}g<c-1&&(i[g]>=0&&(m=Sa({inputs:{x:m},backend:e,attrs:{axis:i[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var x1={kernelName:hc,backendName:"webgl",kernelFunc:ez};var rz="return (x >= 0.0) ? x : (exp(x) - 1.0);",nz=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,oz=Q({opSnippet:rz,packedOpSnippet:nz}),y1={kernelName:ui,backendName:"webgl",kernelFunc:oz};var sz="return (b >= 0.0) ? a : a * (b + 1.0);",az=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,iz=r=>{let{inputs:t,backend:e}=r,{dy:n,y:o}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(az,n.shape,o.shape):new Ye(sz,n.shape,o.shape);return e.runWebGLProgram(s,[n,o],n.dtype)},b1={kernelName:Np,backendName:"webgl",kernelFunc:iz};var uz=`
  return vec4(equal(a, b));
`,pz="return float(a == b);",lz=_t({opSnippet:pz,packedOpSnippet:uz,dtype:"bool",cpuKernelImpl:JT}),w1={kernelName:Kn,backendName:"webgl",kernelFunc:lz};var cz=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${T.ERF_P};
  float a1 = ${T.ERF_A1};
  float a2 = ${T.ERF_A2};
  float a3 = ${T.ERF_A3};
  float a4 = ${T.ERF_A4};
  float a5 = ${T.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,mz=Q({opSnippet:cz}),v1={kernelName:pi,backendName:"webgl",kernelFunc:mz};var fz=Ar+`
  return exp(x);
`,dz=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Cw=Q({opSnippet:fz,packedOpSnippet:dz,cpuKernelImpl:tN,dtype:"float32"}),I1={kernelName:jn,backendName:"webgl",kernelFunc:Cw};function bd(r){let{inputs:t,attrs:e,backend:n}=r,{dim:o}=e,{input:s}=t,a=s.shape.length,u=s.shape.slice(),p=o;return o<0&&(b.assert(-(a+1)<=o,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+o+1),u.splice(p,0,1),G({inputs:{x:s},backend:n,attrs:{shape:u}})}var C1={kernelName:li,backendName:"webgl",kernelFunc:bd};var S1="return exp(x) - 1.0;",hz=Q({opSnippet:S1,packedOpSnippet:S1,cpuKernelImpl:eN}),T1={kernelName:Xn,backendName:"webgl",kernelFunc:hz};var ml=class{constructor(t,e,n){this.variableNames=["real","imag"];let o=e[1];this.outputShape=e;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=n?`${o}.0`:"1.0",u;if(t==="real")u="return real * expR - imag * expI;";else if(t==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${u}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${o});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${o}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function wd(r,t,e){let n=e.texData.get(r.dataId),o=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=o/s,u=G({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=u.shape,i=new ml("real",p,t),l=new ml("imag",p,t),c=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:p},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(i,c,"float32"),f=e.runWebGLProgram(l,c,"float32"),d=Qe({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=G({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(d),g}function gz(r){let{inputs:t,backend:e}=r,{input:n}=t;return wd(n,!1,e)}var N1={kernelName:gc,backendName:"webgl",kernelFunc:gz};var vd=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Mn(r){let{backend:t,attrs:e}=r,{shape:n,value:o}=e,{dtype:s}=e;if(s=s||b.inferDtype(o),s==="string"){let a=b.getArrayFromDType(s,b.sizeFromShape(n));return a.fill(o),t.makeTensorInfo(n,s,a)}else{let a=new vd(n,o),u=[[o]];return t.runWebGLProgram(a,[],s,u)}}var _1={kernelName:ci,backendName:"webgl",kernelFunc:Mn};var Id=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var k1={kernelName:hs,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,n=t,o=new Id(e.shape);return n.runWebGLProgram(o,[e],e.dtype)}};var E1="return floor(x);",xz=Q({opSnippet:E1,packedOpSnippet:E1,cpuKernelImpl:rN}),$1={kernelName:Yn,backendName:"webgl",kernelFunc:xz};var yz=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,bz=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,wz=_t({opSnippet:yz,packedOpSnippet:bz,dtype:"int32"}),A1={kernelName:Qn,backendName:"webgl",kernelFunc:wz};var Cd=class{constructor(t){this.variableNames=["A"];let e=Vt(),[n,o]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}.0, ${n}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Sd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=Vt(),[n,o]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${o}.0, ${n}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var D1={kernelName:Ap,backendName:"webgl",kernelFunc:vz},ap,Sw=A().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function vz(r){let{inputs:t,backend:e,attrs:n}=r,{pixels:o}=t,{numChannels:s}=n,a=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[p,i]=a?[o.videoWidth,o.videoHeight]:[o.width,o.height],l=[i,p],c=[i,p,s];if(u||a){let g=A().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(ap==null||g!==Sw)&&(Sw=g,ap=document.createElement("canvas").getContext("2d",{willReadFrequently:Sw})),ap.canvas.width=p,ap.canvas.height=i,ap.drawImage(o,0,0,p,i),o=ap.canvas}let m=e.makeTensorInfo(l,"int32");e.texData.get(m.dataId).usage=Se.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),o);let f=A().getBool("WEBGL_PACK")?new Sd(c):new Cd(c),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function Iz(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=t,{strides:p,pad:i,dataFormat:l,dilations:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=n,g=T.convertConv2DDataFormat(l),h=T.computeConv2DInfo(o.shape,s.shape,p,c,i,m,!1,g),x,v=[],C=a!=null,_=u!=null,$=f==="leakyrelu",D=()=>{let P=[o,s],L=(B,U)=>{if(U==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let H=G({inputs:{x:B},backend:e,attrs:{shape:[B.shape[0],1,1]}});return v.push(H),H}return B};if(C&&P.push(L(a,l)),_&&P.push(L(u,l)),$){let B=e.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));P.push(B),v.push(B)}return P};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=sd({x:o,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&A().getBool("WEBGL_EXP_CONV")){let P=f?On(f,!0):null,L=new np(h,C,P,_,$),B=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],U=D();x=e.runWebGLProgram(L,U,"float32",B)}else if(A().getBool("WEBGL_CONV_IM2COL"))x=ad({x:o,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else{let P=f?On(f,!1):null,L=new rp(h,C,P,_,$),B=D();x=e.runWebGLProgram(L,B,"float32")}let F=G({inputs:{x},backend:e,attrs:{shape:h.outShape}});return v.push(x),v.forEach(P=>e.disposeIntermediateTensorInfo(P)),F}var R1={kernelName:ho,backendName:"webgl",kernelFunc:Iz};function Cz(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=t,{strides:p,pad:i,dilations:l,dimRoundingMode:c,activation:m,leakyreluAlpha:f}=n,d=[],g=l;g==null&&(g=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(p,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${g}'`);let h=T.computeConv2DInfo(o.shape,s.shape,p,g,i,c,!0),x=A().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,v=m?On(m,x):null,C=[o,s],_=a!=null,$=u!=null,D=m==="leakyrelu";if(_&&C.push(a),$&&C.push(u),D){let B=e.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));C.push(B),d.push(B)}let F;x?F=new sp(h,_,v,$,D):F=new op(h,_,v,$,D);let P=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],L=e.runWebGLProgram(F,C,"float32",P);return d.forEach(B=>e.disposeIntermediateTensorInfo(B)),L}var F1={kernelName:go,backendName:"webgl",kernelFunc:Cz};var Td=class{constructor(t,e,n,o){this.sliceDim=t,this.strides=e,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=it(n.length),a=`
    int index;`;for(let u=0;u<this.sliceDim;u++)a+=`
          index = round(getIndices(coords[0], ${u}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[u]};
          flattenIndex += index * ${this.strides[u]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function Sz(r){let{inputs:t,backend:e}=r,{params:n,indices:o}=t,s=o.shape,a=s[s.length-1],u=b.sizeFromShape(n.shape),[p,i,l,c]=T.prepareAndValidate(n,o),m=G({inputs:{x:o},backend:e,attrs:{shape:[i,a]}}),f=G({inputs:{x:n},backend:e,attrs:{shape:[b.sizeFromShape(n.shape)/l,l]}});if(e.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let x=e.readSync(o.dataId),v=e.bufferSync(n),C=nN(x,v,n.dtype,i,a,l,c,n.shape,u);return e.makeTensorInfo(p,n.dtype,C.values)}let d=new Td(a,c,[i,l],n.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=G({inputs:{x:g},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var O1={kernelName:xs,backendName:"webgl",kernelFunc:Sz};var Nd=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let n=it(this.rank),o=Tz(t,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function Tz(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${e[o]}`);return n.join()}function Tw(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,indices:s}=t,{axis:a,batchDims:u}=n,p=b.parseAxisParam(a,o.shape)[0];if(A().get("DEBUG")){let v=e.readSync(s.dataId),C=o.shape[p];for(let _=0;_<v.length;++_){let $=v[_];b.assert($<=C-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${C-1}]`)}}let i=T.segment_util.collectGatherOpShapeInfo(o,s,p,u),l=b.sizeFromShape(s.shape),c=[],m=G({inputs:{x:o},backend:e,attrs:{shape:[i.batchSize,i.outerSize,i.dimSize,i.sliceSize]}}),f=G({inputs:{x:s},backend:e,attrs:{shape:[i.batchSize,l/i.batchSize]}});c.push(m),c.push(f);let d=[i.batchSize,i.outerSize,l/i.batchSize,i.sliceSize];if(e.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let v=e.bufferSync(f),C=e.bufferSync(m),_=oN(C,v,d);return c.forEach($=>e.disposeIntermediateTensorInfo($)),e.makeTensorInfo(i.outputShape,_.dtype,_.values)}let g=new Nd(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);c.push(h);let x=G({inputs:{x:h},backend:e,attrs:{shape:i.outputShape}});return c.forEach(v=>e.disposeIntermediateTensorInfo(v)),x}var P1={kernelName:mi,backendName:"webgl",kernelFunc:Tw};var Nz="return float(a > b);",_z=`
  return vec4(greaterThan(a, b));
`,kz=_t({opSnippet:Nz,packedOpSnippet:_z,cpuKernelImpl:sN,dtype:"bool"}),M1={kernelName:Zn,backendName:"webgl",kernelFunc:kz};var Ez="return float(a >= b);",$z=`
  return vec4(greaterThanEqual(a, b));
`,Az=_t({opSnippet:Ez,packedOpSnippet:$z,dtype:"bool",cpuKernelImpl:aN}),L1={kernelName:Jn,backendName:"webgl",kernelFunc:Az};function Dz(r){let{inputs:t,backend:e}=r,{input:n}=t;return wd(n,!0,e)}var B1={kernelName:xc,backendName:"webgl",kernelFunc:Dz};var Rz="return float(!isnan(x) && !isinf(x));",Fz=Q({opSnippet:Rz,dtype:"bool"}),G1={kernelName:fi,backendName:"webgl",kernelFunc:Fz};var Oz="return float(isinf(x));",Pz=Q({opSnippet:Oz,dtype:"bool"}),V1={kernelName:di,backendName:"webgl",kernelFunc:Pz};var Mz="return float(isnan(x));",Lz=Q({opSnippet:Mz,dtype:"bool"}),U1={kernelName:hi,backendName:"webgl",kernelFunc:Lz};var Bz="return float(a < b);",Gz=`
  return vec4(lessThan(a, b));
`,Vz=_t({opSnippet:Bz,packedOpSnippet:Gz,cpuKernelImpl:iN,dtype:"bool"}),W1={kernelName:to,backendName:"webgl",kernelFunc:Vz};var Uz="return float(a <= b);",Wz=`
  return vec4(lessThanEqual(a, b));
`,zz=_t({opSnippet:Uz,packedOpSnippet:Wz,cpuKernelImpl:uN,dtype:"bool"}),z1={kernelName:eo,backendName:"webgl",kernelFunc:zz};function Hz(r){let{backend:t,attrs:e}=r,{start:n,stop:o,num:s}=e,a=pN(n,o,s);return t.makeTensorInfo([a.length],"float32",a)}var H1={kernelName:bs,backendName:"webgl",kernelFunc:Hz};var qz=Ar+`
  return x < 0.0 ? 0./0. : log(x);
`,Kz=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,jz=Q({opSnippet:qz,packedOpSnippet:Kz,cpuKernelImpl:lN}),q1={kernelName:ro,backendName:"webgl",kernelFunc:jz};var Xz=Ar+`
  return log(1.0 + x);
`,Yz=Q({opSnippet:Xz}),K1={kernelName:gi,backendName:"webgl",kernelFunc:Yz};var Qz="return float(a >= 1.0 && b >= 1.0);",Zz=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,Jz=_t({opSnippet:Qz,packedOpSnippet:Zz,dtype:"bool"}),j1={kernelName:xi,backendName:"webgl",kernelFunc:Jz};var t4="return float(!(x >= 1.0));",e4=Q({opSnippet:t4}),X1={kernelName:yi,backendName:"webgl",kernelFunc:e4};var r4="return float(a >= 1.0 || b >= 1.0);",n4=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,o4=_t({opSnippet:r4,packedOpSnippet:n4,dtype:"bool"}),Y1={kernelName:bi,backendName:"webgl",kernelFunc:o4};var _d=class{constructor(t,e,n,o,s){this.variableNames=["x"],this.outputShape=[];let a=e,u=t[3]-1;this.outputShape=t;let p,i=`float(${n}) + float(${o}) * sum`;s===.5?p=`inversesqrt(${i})`:s===1?p=`1.0/(${i})`:p=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${u}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var kd=class{constructor(t,e,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,u=t[3]-1;this.outputShape=t;let p,i=`float(${n}) + float(${o}) * sum`;s===.5?p=`inversesqrt(${i})`:s===1?p=`1.0/(${i})`:p=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${u}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var s4=r=>{let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{depthRadius:s,bias:a,alpha:u,beta:p}=n,i=A().getBool("WEBGL_PACK_NORMALIZATION")?new kd(o.shape,s,a,u,p):new _d(o.shape,s,a,u,p);return e.runWebGLProgram(i,[o],o.dtype)},Q1={kernelName:ws,backendName:"webgl",kernelFunc:s4};var Ed=class{constructor(t,e,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${o}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${o})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var a4=r=>{let{inputs:t,backend:e,attrs:n}=r,{x:o,y:s,dy:a}=t,{depthRadius:u,bias:p,alpha:i,beta:l}=n,c=new Ed(o.shape,u,p,i,l);return e.runWebGLProgram(c,[o,s,a],o.dtype)},Z1={kernelName:_p,backendName:"webgl",kernelFunc:a4};function J1(r,t,e,n){let o=b.sizeFromShape(t),a=b.sizeFromShape(r.shape)/o,u=G({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),p=pr(u,r.dtype,"max",n),i=G({inputs:{x:p},attrs:{shape:e},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(p),i}function Nw(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{reductionIndices:s,keepDims:a}=n,u=o.shape.length,p=b.parseAxisParam(s,o.shape),i=p,l=T.getAxesPermutation(i,u),c=l!=null,m=e.shouldExecuteOnCPU([o]),f=o;if(c){if(m){let C=e.texData.get(f.dataId).values,_=new Array(u);for(let F=0;F<_.length;F++)_[F]=o.shape[l[F]];let $=Ca(C,o.shape,o.dtype,l,_);f=e.makeTensorInfo(_,o.dtype);let D=e.texData.get(f.dataId);D.values=$}else f=Mo(o,l,e);i=T.getInnerMostAxes(i.length,u)}T.assertAxesAreInnerMostDims("max",i,u);let[d,g]=T.computeOutAndReduceShapes(f.shape,i),h=d;a&&(h=T.expandShapeToKeepDim(d,p));let x;if(m){let C=e.texData.get(f.dataId).values,_=cN(C,b.sizeFromShape(g),h,o.dtype);x=e.makeTensorInfo(h,o.dtype);let $=e.texData.get(x.dataId);$.values=_}else x=J1(f,g,h,e);return c&&e.disposeIntermediateTensorInfo(f),x}var tk={kernelName:vs,backendName:"webgl",kernelFunc:Nw};var i4=Ju+`
  return max(a, b);
`,u4=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,p4=_t({opSnippet:i4,packedOpSnippet:u4,cpuKernelImpl:mN}),ek={kernelName:no,backendName:"webgl",kernelFunc:p4};function l4(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t;pn(o,"maxPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:p}=n,i=1;b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,i,u,p);if(l.filterWidth===1&&l.filterHeight===1&&b.arraysEqual(l.inShape,l.outShape))return Xt({inputs:{x:o},backend:e});let c=new Gr(l,"max",!1);return e.runWebGLProgram(c,[o],o.dtype)}var rk={kernelName:Is,backendName:"webgl",kernelFunc:l4};function c4(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{filterSize:s,strides:a,pad:u,dataFormat:p,dimRoundingMode:i}=n,l=[1,1,1],c=T.computePool3DInfo(o.shape,s,a,l,u,i,p),m=new Lo(c,"max",!1);return e.runWebGLProgram(m,[o],o.dtype)}var nk={kernelName:wi,backendName:"webgl",kernelFunc:c4};var $d=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,n=t.strideWidth,o=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,u=s-1-t.padInfo.top,p=a-1-t.padInfo.left,i=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${o}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${i} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Ad=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,n=t.strideHeight,o=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,i=t.effectiveFilterHeight,l=t.effectiveFilterWidth,c=p-1-t.padInfo.front,m=i-1-t.padInfo.top,f=l-1-t.padInfo.left,d=p*i*l-1;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${i};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${l};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${i} * ${l} +
                  wR * ${l} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function m4(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,a=s,{filterSize:u,strides:p,pad:i,dimRoundingMode:l}=n,c=[1,1,1],m=T.computePool3DInfo(a.shape,u,p,c,i,l),f=new Lo(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),g=new Ad(m),h=e.runWebGLProgram(g,[o,d],a.dtype);return e.disposeIntermediateTensorInfo(d),h}var ok={kernelName:wc,backendName:"webgl",kernelFunc:m4};function f4(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s,output:a}=t,u=s;pn([s,a],"maxPoolGrad");let{filterSize:p,strides:i,pad:l,dimRoundingMode:c}=n,m=T.computePool2DInfo(u.shape,p,i,1,l,c),f=!0,d=new Gr(m,"max",f),g=e.runWebGLProgram(d,[u],u.dtype),h=new $d(m),x=e.runWebGLProgram(h,[o,g],u.dtype);return e.disposeIntermediateTensorInfo(g),x}var sk={kernelName:bc,backendName:"webgl",kernelFunc:f4};function ak(r,t,e,n){let o=new Gr(e,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new Gr(e,"max",!0,!0,t);let a=n.runWebGLProgram(o,[r],"float32");return[s,a]}var ik={kernelName:vi,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:n}=r,{filterSize:o,strides:s,pad:a,includeBatchInIndex:u}=t,p=e;b.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let i=[1,1];b.assert(T.eitherStridesOrDilationsAreOne(s,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${i}'`);let l=T.computePool2DInfo(n.shape,o,s,i,a),[c,m]=ak(n,u,l,p);return[c,m]}};function uk(r,t,e,n){let o=b.sizeFromShape(t),a=b.sizeFromShape(r.shape)/o,u=G({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),p=pr(u,"float32","mean",n),i=G({inputs:{x:p},attrs:{shape:e},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(p),i}var pk={kernelName:Cs,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:n}=r,{keepDims:o,axis:s}=t,a=e,u=n.shape.length,p=b.parseAxisParam(s,n.shape),i=p,l=T.getAxesPermutation(i,u),c=l!=null,m=a.shouldExecuteOnCPU([n]),f=[],d=n;if(c){if(m){let _=a.texData.get(d.dataId).values,$=new Array(u);for(let P=0;P<$.length;P++)$[P]=n.shape[l[P]];let D=Ca(_,n.shape,n.dtype,l,$);d=a.makeTensorInfo($,n.dtype);let F=a.texData.get(d.dataId);F.values=D}else d=Mo(n,l,a);f.push(d),i=T.getInnerMostAxes(i.length,u)}T.assertAxesAreInnerMostDims("sum",i,u);let[g,h]=T.computeOutAndReduceShapes(d.shape,i),x=g;o&&(x=T.expandShapeToKeepDim(g,p));let v=uk(d,h,x,a);for(let C of f)a.disposeIntermediateTensorInfo(C);return v}};function d4(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,keepDims:a}=n,u=o.shape.length,p=b.parseAxisParam(s,o.shape),i=p,l=T.getAxesPermutation(i,u),c=o;l!=null&&(c=Lt({inputs:{x:o},backend:e,attrs:{perm:l}}),i=T.getInnerMostAxes(i.length,o.shape.length)),T.assertAxesAreInnerMostDims("min",i,u);let[m,f]=T.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=G({inputs:{x:c},backend:e,attrs:{shape:[-1,d]}}),h=pr(g,g.dtype,"min",e),x;if(a){let v=T.expandShapeToKeepDim(m,p);x=G({inputs:{x:h},backend:e,attrs:{shape:v}})}else x=G({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(c),x}var lk={kernelName:Ss,backendName:"webgl",kernelFunc:d4};var h4=Ju+`
  return min(a, b);
`,g4=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,x4=_t({opSnippet:h4,packedOpSnippet:g4,cpuKernelImpl:fN}),ck={kernelName:oo,backendName:"webgl",kernelFunc:x4};var Dd=class{constructor(t,e,n){this.variableNames=["x"],this.outputShape=e.map((l,c)=>l[0]+t[c]+l[1]);let o=t.length,s=it(o),a=e.map(l=>l[0]).join(","),u=e.map((l,c)=>l[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),i=n==="reflect"?0:1;if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${i};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${i};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${o}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${i};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${i};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var Rd=class{constructor(t,e,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let o=t.length,s=it(o),a=e.map(d=>d[0]).join(","),u=e.map((d,g)=>d[0]+t[g]).join(","),p=jt("rc",o),i=jt("source",o),l=`${p[o-1]} < ${this.outputShape[o-1]}`,c=o===1?"source":`vec2(${i.slice(-2).join()})`,m=n==="reflect"?0:1,f="";if(o===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${c});
        ${p[o-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${c});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${c});
        ${p[o-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${c});
        }
        rc = outputLoc;
        ${p[o-2]} += 1;
        if(${p[o-2]} < ${this.outputShape[o-2]}) {
          ${d}
          result[2] = getChannel(getX(${i.join()}), ${c});
          ${p[o-1]} += 1;
          if(${l}) {
            ${d}
            result[3] = getChannel(getX(${i.join()}), ${c});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var y4=({inputs:r,backend:t,attrs:e})=>{let{x:n}=r,{paddings:o,mode:s}=e,a=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Rd(n.shape,o,s):new Dd(n.shape,o,s);return t.runWebGLProgram(a,[n],n.dtype)},mk={kernelName:Ts,backendName:"webgl",kernelFunc:y4};var b4=`if (b == 0.0) return NAN;
  return mod(a, b);`,w4=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+ur+`
  return result;
`,v4=_t({opSnippet:b4,packedOpSnippet:w4}),fk={kernelName:Ii,backendName:"webgl",kernelFunc:v4};var Fd=class{constructor(t,e,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var I4=`
if (a == b) {
  return 1.0;
};
return a / b;`,C4=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,_w=_t({opSnippet:I4,packedOpSnippet:C4,checkOutOfBounds:!0}),dk={kernelName:ii,backendName:"webgl",kernelFunc:_w};var hk="return a - b;",kw=_t({opSnippet:hk,packedOpSnippet:hk,supportsComplex:!0,cpuKernelImpl:FN}),gk={kernelName:mo,backendName:"webgl",kernelFunc:kw};function Ew(r){let{inputs:t,backend:e,attrs:n}=r,{logits:o}=t,{dim:s}=n,a=b.parseAxisParam([s],o.shape),u=Nw({inputs:{x:o},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=T.expandShapeToKeepDim(u.shape,a),i=G({inputs:{x:u},backend:e,attrs:{shape:p}}),l=kw({inputs:{a:o,b:i},backend:e}),c=Cw({inputs:{x:l},backend:e}),m=Sa({inputs:{x:c},backend:e,attrs:{axis:a,keepDims:!1}}),f=G({inputs:{x:m},backend:e,attrs:{shape:p}}),d=_w({inputs:{a:c,b:f},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var xk={kernelName:Us,backendName:"webgl",kernelFunc:Ew};function S4(r){let{inputs:t,backend:e,attrs:n}=r,{logits:o}=t,{numSamples:s,seed:a,normalized:u}=n,p=u?o:Ew({inputs:{logits:o},backend:e,attrs:{dim:o.shape.length-1}}),i=p.shape[0],l=p.shape[1],c=new Fd(i,l,s),m=[[a]],f=e.runWebGLProgram(c,[p],"int32",m);return u||e.disposeIntermediateTensorInfo(p),f}var yk={kernelName:Ns,backendName:"webgl",kernelFunc:S4};var T4=ae+`
  return -x;
`,N4=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function _4(r){let{inputs:t,backend:e}=r,{x:n}=t;if(e.shouldExecuteOnCPU([n])){let s=e.texData.get(n.dataId),[a,u]=hN(s.values,n.shape,n.dtype);return e.makeTensorInfo(u,n.dtype,a)}let o;return A().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new Xe(n.shape,N4):o=new ye(n.shape,T4),e.runWebGLProgram(o,[n],n.dtype)}var bk={kernelName:_s,backendName:"webgl",kernelFunc:_4};var k4=an.nonMaxSuppressionV3Impl;function E4(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:n}=r,{boxes:o,scores:s}=t,{maxOutputSize:a,iouThreshold:u,scoreThreshold:p}=n,i=e.readSync(o.dataId),l=e.readSync(s.dataId),{selectedIndices:c}=k4(i,l,a,u,p);return e.makeTensorInfo([c.length],"int32",new Int32Array(c))}var wk={kernelName:ks,backendName:"webgl",kernelFunc:E4};var $4=an.nonMaxSuppressionV4Impl;function A4(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:n}=r,{boxes:o,scores:s}=t,{maxOutputSize:a,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:i}=n,l=e.readSync(o.dataId),c=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=$4(l,c,a,u,p,i);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var vk={kernelName:Es,backendName:"webgl",kernelFunc:A4};var D4=an.nonMaxSuppressionV5Impl;function R4(r){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:n}=r,{boxes:o,scores:s}=t,{maxOutputSize:a,iouThreshold:u,scoreThreshold:p,softNmsSigma:i}=n,l=e.readSync(o.dataId),c=e.readSync(s.dataId),m=a,f=u,d=p,g=i,{selectedIndices:h,selectedScores:x}=D4(l,c,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Ik={kernelName:$s,backendName:"webgl",kernelFunc:R4};var Od=class{constructor(t,e,n,o){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var F4=r=>{let{inputs:t,backend:e,attrs:n}=r,{indices:o}=t,{dtype:s,depth:a,onValue:u,offValue:p}=n,i=b.sizeFromShape(o.shape),l=new Od(i,a,u,p),c=G({inputs:{x:o},backend:e,attrs:{shape:[i]}}),m=e.runWebGLProgram(l,[c],s);e.disposeIntermediateTensorInfo(c);let f=[...o.shape,a],d=G({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},Ck={kernelName:As,backendName:"webgl",kernelFunc:F4};function fl(r){let{inputs:t,backend:e}=r,{x:n}=t;if(n.dtype==="complex64"){let o=Pn({inputs:{input:n},backend:e}),s=fl({inputs:{x:o},backend:e}),a=Na({inputs:{input:n},backend:e}),u=fl({inputs:{x:a},backend:e}),p=Qe({inputs:{real:s,imag:u},backend:e});return e.disposeIntermediateTensorInfo(o),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(u),p}else return Mn({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:e})}var Sk={kernelName:Qi,backendName:"webgl",kernelFunc:fl};function Tk(r){let{inputs:t,backend:e}=r,{x:n}=t;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=Pn({inputs:{input:n},backend:e}),s=Tk({inputs:{x:o},backend:e}),a=Na({inputs:{input:n},backend:e}),u=fl({inputs:{x:a},backend:e}),p=Qe({inputs:{real:s,imag:u},backend:e});return e.disposeIntermediateTensorInfo(o),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(u),p}else return Mn({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:e})}var Nk={kernelName:Ci,backendName:"webgl",kernelFunc:Tk};function O4(r){let{inputs:t,backend:e,attrs:n}=r,{axis:o}=n;if(t.length===1)return bd({inputs:{input:t[0]},backend:e,attrs:{dim:o}});let s=t[0].shape,a=t[0].dtype;t.forEach(l=>{b.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],p=t.map(l=>{let c=bd({inputs:{input:l},backend:e,attrs:{dim:o}});return u.push(c),c}),i=Iw({inputs:p,backend:e,attrs:{axis:o}});return u.forEach(l=>e.disposeIntermediateTensorInfo(l)),i}var _k={kernelName:Si,backendName:"webgl",kernelFunc:O4};var Pd=class{constructor(t,e,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((i,l)=>i[0]+t[l]+i[1]);let o=t.length,s=it(o),a=e.map(i=>i[0]).join(","),u=e.map((i,l)=>i[0]+t[l]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var Md=class{constructor(t,e,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let o=t.length,s=it(o),a=e.map(g=>g[0]).join(","),u=e.map((g,h)=>g[0]+t[h]).join(","),p=jt("rc",o),i=jt("source",o),l=`${p[o-1]} < ${this.outputShape[o-1]}`,c=o===1?"source":`vec2(${i.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[o-1]} += 1;
       if(${l}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${p[o-2]} += 1;
       if(${p[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${p[o-1]} += 1;
         if(${l}) {`],f=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=o===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${i.join()}), ${c});
        }
      `;d+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var $w=r=>{let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{paddings:s,constantValue:a}=n;if(b.sizeFromShape(o.shape)===0){let i=s.map((l,c)=>l[0]+o.shape[c]+l[1]);return Mn({backend:e,attrs:{shape:i,value:a,dtype:o.dtype}})}let u=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Md(o.shape,s,a):new Pd(o.shape,s,a),p=[[a]];return e.runWebGLProgram(u,[o],o.dtype,p)},kk={kernelName:Ds,backendName:"webgl",kernelFunc:$w};var P4=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,M4=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+ur+`
  return result;
`,L4=_t({opSnippet:P4,packedOpSnippet:M4}),Ek={kernelName:Ti,backendName:"webgl",kernelFunc:L4};function B4(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,keepDims:a}=n,u=o.shape.length,p=[],i=b.parseAxisParam(s,o.shape),l=i,c=T.getAxesPermutation(l,u),m=o;c!=null&&(m=Lt({inputs:{x:o},backend:e,attrs:{perm:c}}),l=T.getInnerMostAxes(l.length,u),p.push(m)),T.assertAxesAreInnerMostDims("prod",l,u);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=xN(m.shape,m.dtype,d,l);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=T.computeOutAndReduceShapes(m.shape,l),h=b.sizeFromShape(g),x=G({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),v=ra(o.dtype),C=pr(x,v,"prod",e);f=G({inputs:{x:C},backend:e,attrs:{shape:d}}),p.push(x),p.push(C)}if(a){p.push(f);let d=T.expandShapeToKeepDim(f.shape,i);f=G({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var $k={kernelName:io,backendName:"webgl",kernelFunc:B4};function G4(r){let{inputs:t,backend:e,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:u}=n,p=o.map(x=>e.readSync(x.dataId)),i=o.map(x=>x.shape),l=e.readSync(s.dataId),c=e.readSync(a.dataId),[m,f,d]=yN(p,i,l,s.shape,s.dtype,c,a.shape,u),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var Ak={kernelName:vc,backendName:"webgl",kernelFunc:G4};function V4(r){let{inputs:t,backend:e}=r,{starts:n,limits:o,deltas:s}=t,a=e.readSync(n.dataId),u=e.readSync(o.dataId),p=e.readSync(s.dataId),[i,l]=bN(a,n.shape,n.dtype,u,o.shape,p,s.shape),c=e.makeTensorInfo([i.length],"int32",i),m=e.makeTensorInfo([l.length],n.dtype,l);return[c,m]}var Dk={kernelName:Ic,backendName:"webgl",kernelFunc:V4};function U4(r){let{inputs:t,backend:e,attrs:n}=r,{shape:o,values:s,defaultValue:a,rowPartitionTensors:u}=t,{rowPartitionTypes:p}=n,i=e.readSync(o.dataId),l=e.readSync(s.dataId),c=e.readSync(a.dataId),m=u.map(h=>e.readSync(h.dataId)),f=u.map(h=>h.shape),[d,g]=wN(i,o.shape,l,s.shape,s.dtype,c,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,g)}var Rk={kernelName:Cc,backendName:"webgl",kernelFunc:U4};var Aw=r=>{let{backend:t,attrs:e}=r,{start:n,stop:o,step:s,dtype:a}=e,u=vN(n,o,s,a);return t.makeTensorInfo([u.length],a,u)},Fk={kernelName:Ni,backendName:"webgl",kernelFunc:Aw};var W4="return 1.0 / x;",z4=Q({opSnippet:W4}),Ok={kernelName:_i,backendName:"webgl",kernelFunc:z4};var H4=ae+`
  return (x < 0.0) ? 0.0 : x;
`,q4=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,K4=Q({opSnippet:H4,packedOpSnippet:q4}),Pk={kernelName:ki,backendName:"webgl",kernelFunc:K4};var j4=ae+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,X4=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Y4=Q({opSnippet:j4,packedOpSnippet:X4}),Mk={kernelName:$i,backendName:"webgl",kernelFunc:Y4};var Ld=class{constructor(t,e,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,p,i]=t;this.outputShape=[a,e,n,i];let l=[o&&e>1?u-1:u,o&&n>1?p-1:p],c=[o&&e>1?e-1:e,o&&n>1?n-1:n],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/c[0]},
          ${l[1]/c[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Bd=class{constructor(t,e,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,p,i]=t;this.outputShape=[a,e,n,i];let l=[o&&e>1?u-1:u,o&&n>1?p-1:p],c=[o&&e>1?e-1:e,o&&n>1?n-1:n],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/c[0]},
          ${l[1]/c[1]},
          ${l[1]/c[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function Q4(r){let{inputs:t,backend:e,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[p,i]=u,l=A().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Bd(o.shape,p,i,s,a):new Ld(o.shape,p,i,s,a);return e.runWebGLProgram(l,[o],"float32")}var Lk={kernelName:Os,backendName:"webgl",kernelFunc:Q4};var Gd=class{constructor(t,e,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,o,s]=e,[,a,u]=t,p=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],l=p[0]/i[0],c=p[1]/i[1],m=1/l,f=1/c,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${c});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${o-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function Z4(r){let{inputs:t,backend:e,attrs:n}=r,{images:o,dy:s}=t,{alignCorners:a}=n,u=new Gd(s.shape,o.shape,a);return e.runWebGLProgram(u,[s],s.dtype)}var Bk={kernelName:$p,backendName:"webgl",kernelFunc:Z4};var Vd=class{constructor(t,e,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,p,i]=t;this.outputShape=[a,e,n,i];let l=[o&&e>1?u-1:u,o&&n>1?p-1:p],c=[o&&e>1?e-1:e,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/c[0]},
          ${l[1]/c[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Ud=class{constructor(t,e,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,p,i]=t;this.outputShape=[a,e,n,i];let l=[o&&e>1?u-1:u,o&&n>1?p-1:p],c=[o&&e>1?e-1:e,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/c[0]},
          ${l[1]/c[1]},
          ${l[1]/c[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function J4(r){let{inputs:t,backend:e,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[p,i]=u,l=A().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Ud(o.shape,p,i,s,a):new Vd(o.shape,p,i,s,a);return e.runWebGLProgram(l,[o],o.dtype)}var Gk={kernelName:Fs,backendName:"webgl",kernelFunc:J4};var Wd=class{constructor(t,e,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,o,s]=e,[,a,u]=t,p=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],l=p[0]/i[0],c=p[1]/i[1],m=1/l,f=1/c,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${c});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${i[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${i[1]}));

            int sourceNearestRow = int(min(
                float(int(${o}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function tH(r){let{inputs:t,backend:e,attrs:n}=r,{images:o,dy:s}=t,{alignCorners:a}=n,u=new Wd(s.shape,o.shape,a);return e.runWebGLProgram(u,[s],s.dtype)}var Vk={kernelName:Ep,backendName:"webgl",kernelFunc:tH};var zd=class{constructor(t,e){this.variableNames=["x"];let n=t.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=t,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let o=u=>e.indexOf(u)!==-1&&t[u]!==1?`${t[u]} - coords[${u}] - 1`:`coords[${u}]`,s=t.map((u,p)=>o(p)).join(","),a=it(n);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Hd=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=t.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=t;let o=jt("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,a=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=it(n);n===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${u} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(o.slice())};
          if(${s}){
            result.g = ${i(o.slice())};
          }
          if(${a}) {
            result.b = ${l(o.slice())};
            if(${s}) {
              result.a = ${c(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function i(d){return d[n-1]="("+d[n-1]+" + 1)",m(d)}function l(d){return d[n-2]="("+d[n-2]+" + 1)",m(d)}function c(d){return d[n-1]="("+d[n-1]+" + 1)",d[n-2]="("+d[n-2]+" + 1)",m(d)}function m(d){let g=t.map((v,C)=>f(C,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function eH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{dims:s}=n,a=o.shape.length,u=b.parseAxisParam(s,o.shape);if(a===0)return Xt({inputs:{x:o},backend:e});let p=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Hd(o.shape,u):new zd(o.shape,u);return e.runWebGLProgram(p,[o],o.dtype)}var Uk={kernelName:Ps,backendName:"webgl",kernelFunc:eH};var qd=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=t[1],o=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${o} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Wk={kernelName:Xs,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:n}=r,{radians:o,fillValue:s,center:a}=t,u=e,p=new qd(n.shape,s),[i,l]=T.getImageCenter(a,n.shape[1],n.shape[2]),c=[[i,l,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(p,[n],n.dtype,c)}};var rH=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,nH=Q({opSnippet:rH}),zk={kernelName:Ai,backendName:"webgl",kernelFunc:nH};var oH="return inversesqrt(x);",sH=Q({opSnippet:oH,cpuKernelImpl:IN}),Hk={kernelName:uo,backendName:"webgl",kernelFunc:sH};var Bo=class{constructor(t,e,n,o,s,a,u=!0,p=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let i=it(s.length),l=it(a.length),c="";n===1?c="i":n===2&&(c="i, j");let m=`getIndices(${c})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";p&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var Kd=class{constructor(t,e,n,o,s,a,u=!0,p=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let i=it(s.length),l=it(a.length),c="";n===1?c="i":n===2&&(c="i, j");let m=`getIndices(${c})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";p&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides",v=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${v};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function aH(r){let{inputs:t,backend:e,attrs:n}=r,{indices:o,updates:s}=t,{shape:a}=n,{sliceRank:u,numUpdates:p,sliceSize:i,strides:l,outputSize:c}=T.calculateShapes(s,o,a),m=[c/i,i];if(c===0)return e.makeTensorInfo(a,o.dtype);let f=G({inputs:{x:o},backend:e,attrs:{shape:[p,u]}}),d=G({inputs:{x:s},backend:e,attrs:{shape:[p,i]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h;A().getBool("WEBGL_PACK")?h=new Kd(p,u,f.shape.length,d.shape.length,l,m):h=new Bo(p,u,f.shape.length,d.shape.length,l,m);let x=e.runWebGLProgram(h,[d,f,g],d.dtype),v=G({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),v}var qk={kernelName:Ms,backendName:"webgl",kernelFunc:aH};var jd=class{constructor(t,e,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,n];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,u=A().getNumber("WEBGL_VERSION")===2?s:a,p=o==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${u}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function iH(r){let{inputs:t,backend:e,attrs:n}=r,{sortedSequence:o,values:s}=t,{side:a}=n,u=new jd(o.shape[0],o.shape[1],s.shape[1],a),p=[[o.shape[1]]];return e.runWebGLProgram(u,[o,s],"int32",p)}var Kk={kernelName:Bs,backendName:"webgl",kernelFunc:iH};var Xd=class{constructor(t,e,n){this.variableNames=["c","a","b"],this.outputShape=e;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],i=[];for(let l=0;l<e.length;l++)i.push(`${u[l]}`),l<t&&p.push(`${u[l]}`);o=p.join(),s=i.join()}let a=it(n);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function uH(r){let{inputs:t,backend:e}=r,{condition:n,t:o,e:s}=t,a=new Xd(n.shape.length,o.shape,o.shape.length);return e.runWebGLProgram(a,[n,o,s],Ee(o.dtype,s.dtype))}var jk={kernelName:Di,backendName:"webgl",kernelFunc:uH};var pH=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${T.SELU_SCALEALPHA};
  float scale = ${T.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,lH=Q({opSnippet:pH}),Xk={kernelName:Ri,backendName:"webgl",kernelFunc:lH};var cH=Ar+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,mH=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,fH=Q({opSnippet:cH,packedOpSnippet:mH,cpuKernelImpl:SN}),Yk={kernelName:po,backendName:"webgl",kernelFunc:fH};var dH=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,hH=Q({opSnippet:dH}),Qk={kernelName:Pi,backendName:"webgl",kernelFunc:hH};var gH=Ar+`
  return sin(x);
`,xH=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${ur}
  return result;
`,yH=Q({opSnippet:gH,packedOpSnippet:xH}),Zk={kernelName:Fi,backendName:"webgl",kernelFunc:yH};var bH=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,wH=Q({opSnippet:bH}),Jk={kernelName:Oi,backendName:"webgl",kernelFunc:wH};var vH=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,IH=Q({opSnippet:vH}),tE={kernelName:Mi,backendName:"webgl",kernelFunc:IH};var CH=r=>{let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{blockShape:s,paddings:a}=n;b.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((x,v)=>x*v),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<o.shape.length;++x)p.push([0,0]);let i=[],l=$w({inputs:{x:o},backend:e,attrs:{paddings:p,constantValue:0}}),c=T.getReshaped(l.shape,s,u,!1),m=T.getPermuted(c.length,s.length,!1),f=T.getReshapedPermuted(l.shape,s,u,!1),d=G({inputs:{x:l},backend:e,attrs:{shape:c}}),g=Lt({inputs:{x:d},backend:e,attrs:{perm:m}}),h=G({inputs:{x:g},backend:e,attrs:{shape:f}});return i.push(l),i.push(d),i.push(g),i.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},eE={kernelName:Li,backendName:"webgl",kernelFunc:CH};function SH(r){let{inputs:t,backend:e}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let u=e.readSync(n.dataId),p=e.readSync(o.dataId),i=e.readSync(s.dataId),l=e.readSync(a.dataId)[0],[c,m,f,d,g]=NN(u,n.shape,n.dtype,p,o.dtype,i,l);return[e.makeTensorInfo(m,n.dtype,c),e.makeTensorInfo([m[0]],o.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],n.dtype,new Int32Array(g))]}var rE={kernelName:Gi,backendName:"webgl",kernelFunc:SH};function TH(r){let{inputs:t,backend:e}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(o.dataId)),u=e.readSync(n.dataId),p=Array.from(e.readSync(s.dataId)),[i,l,c]=_N(u,n.shape,n.dtype,a,p);return[e.makeTensorInfo(l,n.dtype,i),e.makeTensorInfo([c.length],s.dtype,new Int32Array(c))]}var nE={kernelName:Ws,backendName:"webgl",kernelFunc:TH};function NH(r){let{inputs:t,backend:e}=r,{data:n,indices:o,segmentIds:s}=t;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(n.dataId),u=e.readSync(o.dataId),p=e.readSync(s.dataId),[i,l]=$f(a,n.shape,n.dtype,u,p,!0);return e.makeTensorInfo(l,n.dtype,i)}var oE={kernelName:Vi,backendName:"webgl",kernelFunc:NH};function _H(r){let{inputs:t,backend:e}=r,{data:n,indices:o,segmentIds:s}=t;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(n.dataId),u=e.readSync(o.dataId),p=e.readSync(s.dataId),[i,l]=$f(a,n.shape,n.dtype,u,p);return e.makeTensorInfo(l,n.dtype,i)}var sE={kernelName:Ui,backendName:"webgl",kernelFunc:_H};function kH(r){let{inputs:t,backend:e,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=t,{outputShape:u}=n,{sliceRank:p,numUpdates:i,sliceSize:l,strides:c,outputSize:m}=T.calculateShapes(s,o,u),f=!1;if(s.dtype==="string"){let x=e.bufferSync(o),v=e.bufferSync(s),C=b.decodeString(e.readSync(a.dataId)[0]),_=CN(x,v,u,m,l,i,p,c,C,f);return e.makeTensorInfo(u,_.dtype,_.values)}let d=new Bo(i,p,o.shape.length,s.shape.length,c,[m,1],f),g=e.runWebGLProgram(d,[s,o,a],s.dtype),h=G({inputs:{x:g},backend:e,attrs:{shape:u}});return e.disposeIntermediateTensorInfo(g),h}var aE={kernelName:zs,backendName:"webgl",kernelFunc:kH};function EH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{numOrSizeSplits:s,axis:a}=n,u=b.parseAxisParam(a,o.shape)[0],p=T.prepareSplitSize(o,s,u),i=o.shape.length,l=new Array(i).fill(0),c=o.shape.slice();return p.map(m=>{let f=[...c];f[u]=m;let d=Vr({inputs:{x:o},backend:e,attrs:{begin:l,size:f}});return l[u]+=m,d})}var iE={kernelName:Bi,backendName:"webgl",kernelFunc:EH};var uE="return sqrt(x);",$H=Q({opSnippet:uE,packedOpSnippet:uE,cpuKernelImpl:kN}),pE={kernelName:lo,backendName:"webgl",kernelFunc:$H};var AH="return x * x;",DH=Q({opSnippet:AH}),lE={kernelName:Sc,backendName:"webgl",kernelFunc:DH};var cE="return (a - b) * (a - b);",RH=_t({opSnippet:cE,packedOpSnippet:cE}),mE={kernelName:co,backendName:"webgl",kernelFunc:RH};function FH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(o.dataId),a=T.fromUint8ToStringArray(s),u=EN(a,"string",n);return e.makeTensorInfo(o.shape,"string",u)}var fE={kernelName:Wi,backendName:"webgl",kernelFunc:FH};function OH({inputs:r,attrs:t,backend:e}){let{x:n}=r,o=ae+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new ye(n.shape,o);return e.runWebGLProgram(s,[n],n.dtype)}var dE={kernelName:js,backendName:"webgl",kernelFunc:OH};var Yd=class{constructor(t,e,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=it(n.length),a=it(n.length),u="";if(o===1)u="coords * strides + begin";else{let p=0;u=n.map((i,l)=>(p++,n.length===1?`coords * strides[${l}] + begin[${l}]`:`coords[${p-1}] * strides[${l}] + begin[${l}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function PH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{begin:s,end:a,strides:u,beginMask:p,endMask:i,ellipsisMask:l,newAxisMask:c,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:C,strides:_}=se.sliceInfo(o.shape,s,a,u,p,i,l,c,m),$;if(g)$=G({inputs:{x:o},backend:e,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let F=se.computeOutShape(v,C,_),P=Vr({inputs:{x:o},backend:e,attrs:{begin:v,size:F}});$=G({inputs:{x:P},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(P)}else if(e.shouldExecuteOnCPU([o])){let P=e.readSync(o.dataId),L=xt(o.shape,o.dtype,P),B=$N(f,L,_,v);$=e.makeTensorInfo(d,o.dtype,B.values)}else{let P=new Yd(v,_,f);$=e.runWebGLProgram(P,[o],o.dtype)}let D=G({inputs:{x:$},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo($),D}var hE={kernelName:Hs,backendName:"webgl",kernelFunc:PH};function MH(r){let{inputs:t,backend:e,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:a,rightPad:u,padWidth:p,preserveShortSequences:i}=n,{data:l,dataSplits:c}=t,m=e.readSync(l.dataId),f=e.readSync(c.dataId),[d,g]=AN(m,f,o,s,a,u,p,i);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(c.shape,"int32",g)]}var gE={kernelName:zi,backendName:"webgl",kernelFunc:MH};function LH(r){let{inputs:t,backend:e,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let u=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[i,l,c]=DN(u,p,o),m=l.length;return[e.makeTensorInfo([m,2],"int32",i),e.makeTensorInfo([m],"string",l),e.makeTensorInfo([2],"int32",new Int32Array(c))]}var xE={kernelName:Hi,backendName:"webgl",kernelFunc:LH};function BH(r){let{inputs:t,backend:e,attrs:n}=r,{numBuckets:o}=n,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),u=RN(a,o);return e.makeTensorInfo(s.shape,"int32",u)}var yE={kernelName:qi,backendName:"webgl",kernelFunc:BH};var GH="return tan(x);",VH=Q({opSnippet:GH}),bE={kernelName:Ki,backendName:"webgl",kernelFunc:VH};var UH=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,WH=Q({opSnippet:UH}),wE={kernelName:ji,backendName:"webgl",kernelFunc:WH};function zH(r){let{inputs:t,backend:e,attrs:n}=r,{tensor:o,indices:s,updates:a}=t,{}=n,{sliceRank:u,numUpdates:p,sliceSize:i,strides:l,outputSize:c}=T.calculateShapes(a,s,o.shape),m=[c/i,i];if(c===0)return e.makeTensorInfo(o.shape,s.dtype);let f=G({inputs:{x:s},backend:e,attrs:{shape:[p,u]}}),d=G({inputs:{x:a},backend:e,attrs:{shape:[p,i]}}),g=G({inputs:{x:o},backend:e,attrs:{shape:m}}),h=new Bo(p,u,f.shape.length,d.shape.length,l,m,!1,!0),x=e.runWebGLProgram(h,[d,f,g],g.dtype),v=G({inputs:{x},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),v}var vE={kernelName:Ls,backendName:"webgl",kernelFunc:zH};var Qd=class{constructor(t,e){this.variableNames=["A"];let n=new Array(t.length);for(let a=0;a<n.length;a++)n[a]=t[a]*e[a];this.outputShape=n,this.rank=n.length;let o=it(this.rank),s=HH(t);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function HH(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${e[o]}, ${r[o]})`);return n.join()}function Dw(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let p=e.readSync(o.dataId),i=o.dtype==="string"?p.map(m=>b.decodeString(m)):p,l=xt(o.shape,o.dtype,i),c=ON(l,s);return e.makeTensorInfo(c.shape,c.dtype,c.values)}let a=new Qd(o.shape,s);return e.runWebGLProgram(a,[o],o.dtype)}var IE={kernelName:bn,backendName:"webgl",kernelFunc:Dw};var Zd=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Jd=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function ka(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function CE(r){let t=1;for(;t<r;)t*=2;return t}function qH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{k:s,sorted:a}=n,u=A().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=A().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),i=o.shape,l=i[i.length-1];if(e.shouldExecuteOnCPU([o])||l<u||s>p){let B=e.readSync(o.dataId),[U,H]=PN(B,i,o.dtype,s,a);return[e.makeTensorInfo(U.shape,U.dtype,U.values),e.makeTensorInfo(H.shape,H.dtype,H.values)]}if(s===0)return i[i.length-1]=0,[e.makeTensorInfo(i,o.dtype,[]),e.makeTensorInfo(i,"int32",[])];if(l===1)return[o,Mn({attrs:{shape:i,dtype:"int32",value:0},backend:e})];let c=e.texData.get(o.dataId),m=c!==null&&c.isPacked,f=m?e.unpackTensor(o):o,g=b.sizeFromShape(i)/l,h=G({inputs:{x:f},attrs:{shape:[g,l]},backend:e});m&&ka(e,f);let x=CE(s),v=CE(l),C=null,_=()=>C===null?[h,h]:[h,C],$=(B,U,H)=>{let tt=_(),ut=new Zd(H),$t=[[l],[C===null?1:0],[Number.NEGATIVE_INFINITY],[B],[U]],ct=C;C=e.runWebGLProgram(ut,tt,"int32",$t),ka(e,ct)};for(let B=1;B<x;B*=2){let U=B*2;for(let H=B;H>=1;H/=2)$(U,H,[g,v])}for(let B=v;B>x;B/=2){let U=_(),H=new Jd([g,B/2]),ut=[[l],[C===null?1:0],[x]],lt=C;C=e.runWebGLProgram(H,U,"int32",ut),ka(e,lt);let $t=x/2,ct=$t*2;for(let Dt=$t;Dt>=1;Dt/=2)$(ct,Dt,C.shape)}let D=C;C=Vr({inputs:{x:C},backend:e,attrs:{begin:0,size:[g,s]}}),ka(e,D);let F=Tw({inputs:{x:h,indices:C},backend:e,attrs:{axis:1,batchDims:1}});ka(e,h);let P=i.slice(0,-1);P.push(s),D=C,C=G({inputs:{x:C},attrs:{shape:P},backend:e}),ka(e,D);let L=F;return F=G({inputs:{x:F},attrs:{shape:P},backend:e}),ka(e,L),[F,C]}var SE={kernelName:qs,backendName:"webgl",kernelFunc:qH};var th=class{constructor(t,e,n,o,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let u=n==="nearest"?1:2,p;switch(o){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${u} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function KH(r){let{inputs:t,backend:e,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:a,fillMode:u,fillValue:p,outputShape:i}=n,[l,c,m,f]=o.shape,[d,g]=i??[c,m],h=[l,d,g,f],x=new th(c,m,a,u,p,h);return e.runWebGLProgram(x,[o,s],"float32")}var TE={kernelName:Ks,backendName:"webgl",kernelFunc:KH};function jH(r){let{inputs:t,attrs:e,backend:n}=r,{axis:o}=e,{x:s}=t;pn(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=n.readSync(s.dataId),{outputValues:u,outputShape:p,indices:i}=MN(a,o,s.shape,s.dtype);return[n.makeTensorInfo(p,s.dtype,u),n.makeTensorInfo([i.length],"int32",i)]}var NE={kernelName:Xi,backendName:"webgl",kernelFunc:jH};function XH(r){let{inputs:t,backend:e,attrs:n}=r,{value:o}=t,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o,u=a.shape.length,p=o.shape[s],i=new Array(u-1),l=0;for(let g=0;g<u;g++)g!==s&&(i[l++]=a.shape[g]);let c=[],m=new Array(u).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let g=0;g<d.length;g++){m[s]=g;let h=Vr({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=G({inputs:{x:h},backend:e,attrs:{shape:i}});d[g]=x,c.push(h)}return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var _E={kernelName:Yi,backendName:"webgl",kernelFunc:XH};var eh=class{constructor(t,e){this.variableNames=["x","segmentIds"];let n=t.windowSize,o=t.batchSize,s=t.inSize,a=t.numSegments,u=a*Math.ceil(s/n);this.outputShape=[o,u];let p="0.0",i="sumValue",l=Math.floor(n/4)*4,c=n%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${c===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${i});
      }
    `}};function YH(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,segmentIds:s}=t,{numSegments:a}=n,u=o.shape.length,p=[],i=0,l=T.getAxesPermutation([i],u),c=o;l!=null&&(c=Lt({inputs:{x:o},backend:e,attrs:{perm:l}}),p.push(c),i=T.getInnerMostAxes(1,u)[0]);let m=T.segment_util.computeOutShape(c.shape,i,a),f=b.sizeFromShape([c.shape[i]]),d=G({inputs:{x:c},backend:e,attrs:{shape:[-1,f]}});p.push(d);let g=ra(o.dtype),h=(_,$,D,F,P)=>{let L=_.shape[0],B=_.shape[1],U=T.segment_util.segOpComputeOptimalWindowSize(B,P),H={windowSize:U,inSize:B,batchSize:L,numSegments:P},tt=new eh(H,$),ut=e.compileAndRun(tt,[_,D],F);if(p.push(ut),ut.shape[1]===P)return ut;let lt=Aw({backend:e,attrs:{start:0,stop:P,step:1,dtype:"float32"}}),$t=Dw({inputs:{x:lt},backend:e,attrs:{reps:[B/U]}});return p.push(lt),p.push($t),h(ut,$,$t,F,P)},x=h(d,"unsortedSegmentSum",s,g,a),v=G({inputs:{x},backend:e,attrs:{shape:m}}),C=v;if(l!=null){p.push(v);let _=T.getUndoAxesPermutation(l);C=Lt({inputs:{x:C},backend:e,attrs:{perm:_}})}return p.forEach(_=>e.disposeIntermediateTensorInfo(_)),C}var kE={kernelName:Tc,backendName:"webgl",kernelFunc:YH};var QH=[l_,m_,f_,d_,g_,x_,y_,b_,I_,C_,S_,T_,N_,__,k_,E_,$_,A_,D_,R_,F_,P_,M_,L_,B_,W_,H_,q_,t_,j_,Y_,Q_,Z_,J_,t1,e1,r1,n1,o1,s1,u1,p1,l1,c1,m1,f1,d1,h1,g1,x1,y1,b1,w1,v1,I1,C1,T1,N1,_1,k1,$1,A1,D1,R1,F1,O1,P1,M1,L1,JN,B1,X_,G1,V1,U1,e_,W1,z1,H1,q1,K1,j1,X1,Y1,Q1,Z1,tk,ek,rk,nk,ok,sk,ik,pk,lk,ck,mk,fk,yk,o_,bk,wk,vk,Ik,G_,Ck,Nk,_k,kk,Ek,r_,$k,Ak,Dk,Rk,Fk,V_,dk,Ok,Pk,Mk,a_,Lk,Bk,Gk,Vk,Uk,Wk,zk,Hk,qk,Kk,jk,Xk,Yk,Qk,Zk,Jk,O_,xk,tE,eE,rE,nE,oE,sE,aE,iE,pE,lE,mE,fE,dE,hE,gE,xE,yE,gk,u_,bE,wE,vE,IE,SE,TE,p_,NE,_E,kE,Sk];for(let r of QH)_c(r);var Z;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(Z||(Z={}));var Go;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(Go||(Go={}));var EE;function ZH(r){EE=r.wasm.cwrap(fo,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function JH(r){let{inputs:t,backend:e,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=t;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:p,transposeB:i,activation:l,leakyreluAlpha:c}=n,m=e.dataIdMap.get(o.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=0;if(a!=null){let P=e.dataIdMap.get(a.dataId);if(P.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${P.shape.length}.`);d=P.id}let g=u==null?0:e.dataIdMap.get(u.dataId).id,h=Go[l];if(h==null)throw new Error(`${l} activation not yet supported for FusedConv2D in the wasm backend.`);let x=p?o.shape[2]:o.shape[1],v=i?s.shape[1]:s.shape[2],C=Sr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),_=e.makeOutput([...C,x,v],o.dtype),$=e.dataIdMap.get(_.dataId).id,D=new Uint8Array(new Int32Array(o.shape).buffer),F=new Uint8Array(new Int32Array(s.shape).buffer);return EE(m,D,o.shape.length,f,F,s.shape.length,p,i,h,d,g,c||0,$),_}var $E={kernelName:fo,backendName:"wasm",setupFunc:ZH,kernelFunc:JH};function j(r,t){let e;function n(s){e=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:a,inputs:{x:u}}=s,p=a.dataIdMap.get(u.dataId).id,i=a.makeOutput(u.shape,t||u.dtype),l=a.dataIdMap.get(i.dataId).id;return b.sizeFromShape(i.shape)===0||e(p,Z[u.dtype],l),i}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var AE=j(Qo);var DE=j(za);var RE=j(Ha);function wt(r,t,e){let n;function o(a){n=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:u,inputs:p}=a,{a:i,b:l}=p,c=u.dataIdMap.get(i.dataId).id,m=u.dataIdMap.get(l.dataId).id,f=e??i.dtype,d=T.assertAndGetBroadcastShape(i.shape,l.shape),g=u.makeOutput(d,f);if(b.sizeFromShape(d)===0)return g;let h=new Uint8Array(new Int32Array(i.shape).buffer),x=new Uint8Array(new Int32Array(l.shape).buffer),v=u.dataIdMap.get(g.dataId).id;return n(c,h,i.shape.length,m,x,l.shape.length,Z[i.dtype],v),g}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var tq=!0,FE=wt(Hr,tq);var OE;function eq(r){OE=r.wasm.cwrap(Zo,null,["array","number","number","number"])}function rq(r){let{inputs:t,backend:e}=r,n=e.makeOutput(t[0].shape,t[0].dtype);if(b.sizeFromShape(n.shape)===0)return n;let o=t.map(u=>e.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),a=e.dataIdMap.get(n.dataId).id;return OE(s,o.length,Z[n.dtype],a),n}var PE={kernelName:Zo,backendName:"wasm",setupFunc:eq,kernelFunc:rq};function Ea(r){let{inputs:{x:t},backend:e}=r;if(t.dtype==="string")return ve(e.readSync(t.dataId),t.shape,t.dtype);let n=e.makeOutput(t.shape,t.dtype),o=e.typedArrayFromHeap(t);return e.typedArrayFromHeap(n).set(o),n}var ME={kernelName:yn,backendName:"wasm",kernelFunc:Ea};var LE;function nq(r){LE=r.wasm.cwrap(qr,null,["number","array","number","number","number","array","number"])}function yr(r){let{inputs:t,backend:e,attrs:n}=r,[o,s]=sq(t.x.shape,n.perm),a=!0;for(let d=0;d<s.length;d++)s[d]!==d&&(a=!1);let u=oq(t.x.shape,n.perm),p={dataId:t.x.dataId,shape:o,dtype:t.x.dtype};if(a){let d=Ea({inputs:t,backend:e});return d.shape=u,d}let i=e.makeOutput(u,p.dtype),l=e.dataIdMap.get(p.dataId).id,c=e.dataIdMap.get(i.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),f=new Uint8Array(new Int32Array(p.shape).buffer);return LE(l,f,p.shape.length,Z[p.dtype],c,m,s.length),i}function oq(r,t){let e=new Array(r.length);for(let n=0;n<e.length;n++)e[n]=r[t[n]];return e}function sq(r,t){let e=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&e.push(r[o]),r[t[o]]!==1&&n.push(t[o]);for(let o=0;o<n.length;++o){let s=-1;for(let a=0;a<n.length;++a)n[a]>=o&&(s===-1||n[s]>n[a])&&(s=a);n[s]=o}return[e,n]}var BE={kernelName:qr,backendName:"wasm",kernelFunc:yr,setupFunc:nq};function Be(r,t,e){let n=r.shape,o=r.shape.length,s=b.parseAxisParam(t,n),a=s,u=T.getAxesPermutation(a,o),p=null,i=!1;if(u!=null){let l=new Array(o);for(let f=0;f<l.length;f++)l[f]=n[u[f]];a=T.getInnerMostAxes(a.length,o),p=yr({inputs:{x:r},attrs:{perm:u},backend:e});let c=e.dataIdMap.get(r.dataId).id;e.dataIdMap.get(p.dataId).id!==c&&(i=!0)}return{transposed:p,originalAxes:s,axes:a,inputWasTransposed:i}}var GE;function aq(r){GE=r.wasm.cwrap(Jo,null,["number, number, number"])}function iq(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t);if(f){let C=t.dataIdMap.get(l.dataId).id;i=l,p=C}let d=i.shape.length;T.assertAxesAreInnerMostDims("all",c,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=t.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;GE(p,x,C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var VE={kernelName:Jo,backendName:"wasm",setupFunc:aq,kernelFunc:iq};var UE;function uq(r){UE=r.wasm.cwrap(ts,null,["number, number, number"])}function pq(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t);if(f){let C=t.dataIdMap.get(l.dataId).id;i=l,p=C}let d=i.shape.length;T.assertAxesAreInnerMostDims("any",c,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=t.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;UE(p,x,C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var WE={kernelName:ts,backendName:"wasm",setupFunc:uq,kernelFunc:pq};function rh(r){let t;function e(o){t=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:a,attrs:u}=o,{axis:p}=u,{x:i}=a,l=s.dataIdMap.get(i.dataId).id,c=l,m=i,{transposed:f,axes:d,inputWasTransposed:g}=Be(i,p,s);if(g){let $=s.dataIdMap.get(f.dataId).id;$!==l&&(m=f,c=$)}let h=m.shape.slice(0,-1),x=s.makeOutput(h,"int32"),v=s.dataIdMap.get(x.dataId).id,C=b.sizeFromShape(x.shape),_=m.shape[d[0]];return t(c,Z[m.dtype],C,_,v),g&&s.disposeData(f.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:e,kernelFunc:n}}var zE=rh(qa);var HE=rh(Ka);var qE=j(ja);var KE=j(Xa);var jE=j(Ya);var XE=wt(Za,!1);var YE=j(Qa);var QE;function lq(r){QE=r.wasm.cwrap(es,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function cq(r){let{inputs:t,attrs:e,backend:n}=r,o=t.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:a,strides:u,pad:p,dimRoundingMode:i}=e,l=T.computePool2DInfo(o.shape,a,u,1,p,i),c=l.filterHeight,m=l.filterWidth,f=l.padInfo.top,d=l.padInfo.right,g=l.padInfo.bottom,h=l.padInfo.left,x=l.strideHeight,v=l.strideWidth,C=l.inChannels;if(l.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${l.dataFormat}'. Please use 'channelsLast'.`);if(l.dilationWidth!==1||l.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${l.dilationHeight}, ${l.dilationWidth}].`);let _=n.makeOutput(l.outShape,"float32"),$=n.dataIdMap.get(_.dataId).id;return QE(s,o.shape[0],o.shape[1],o.shape[2],c,m,f,d,g,h,x,v,C,$),_}var ZE={kernelName:es,backendName:"wasm",setupFunc:lq,kernelFunc:cq};var JE;function mq(r){JE=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function fq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{filterSize:s,strides:a,pad:u,dimRoundingMode:p,dataFormat:i}=n,l=T.computePool3DInfo(o.shape,s,a,1,u,p,i),c=e.makeOutput(l.outShape,o.dtype);return JE(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),c}var t2={kernelName:Ja,backendName:"wasm",setupFunc:mq,kernelFunc:fq};var e2;function dq(r){e2=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function hq(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,{filterSize:a,strides:u,pad:p,dimRoundingMode:i}=n,l=T.computePool3DInfo(s.shape,a,u,1,p,i),c=e.makeOutput(s.shape,s.dtype);return e2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left,l.filterDepth,l.filterHeight,l.filterWidth),c}var r2={kernelName:lc,backendName:"wasm",setupFunc:dq,kernelFunc:hq};var n2;function gq(r){n2=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function xq(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,{filterSize:a,strides:u,pad:p}=n,i=T.computePool2DInfo(s.shape,a,u,1,p),l=e.makeOutput(s.shape,s.dtype);return n2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(l.dataId).id,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left,i.filterHeight,i.filterWidth),l}var o2={kernelName:pc,backendName:"wasm",setupFunc:gq,kernelFunc:xq};function re(r){let{inputs:t,attrs:e}=r,{x:n}=t,{shape:o}=e,s=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(o,s);return b.assert(s===b.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:a,dtype:n.dtype}}var s2={kernelName:Ei,backendName:"wasm",kernelFunc:re};var a2;function yq(r){a2=r.wasm.cwrap(rs,null,["number","array","number","number","array","number","number","number","number"])}function bq(r){let{inputs:t,backend:e,attrs:n}=r,{a:o,b:s}=t,{transposeA:a,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let p=o.shape.length,i=s.shape.length,l=a?o.shape[p-2]:o.shape[p-1],c=u?s.shape[i-1]:s.shape[i-2],m=a?o.shape[p-1]:o.shape[p-2],f=u?s.shape[i-2]:s.shape[i-1],d=o.shape.slice(0,-2),g=s.shape.slice(0,-2),h=b.sizeFromShape(d),x=b.sizeFromShape(g),C=Sr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);b.assert(l===c,()=>`Error in matMul: inner shapes (${l}) and (${c}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${a} and transposeB=${u} must match.`);let _=a?[h,l,m]:[h,m,l],$=u?[x,f,c]:[x,c,f],D=re({inputs:{x:o},backend:e,attrs:{shape:_}}),F=re({inputs:{x:s},backend:e,attrs:{shape:$}}),P=e.dataIdMap.get(D.dataId).id,L=e.dataIdMap.get(F.dataId).id,B=a?D.shape[2]:D.shape[1],U=u?F.shape[1]:F.shape[2],H=Math.max(h,x),tt=e.makeOutput([H,B,U],D.dtype),ut=e.dataIdMap.get(tt.dataId).id,lt=new Uint8Array(new Int32Array(D.shape).buffer),$t=new Uint8Array(new Int32Array(F.shape).buffer);return a2(P,lt,D.shape.length,L,$t,F.shape.length,a,u,ut),e.disposeData(D.dataId),e.disposeData(F.dataId),tt.shape=C,tt}var i2={kernelName:rs,backendName:"wasm",setupFunc:yq,kernelFunc:bq};function Dr(r){let{inputs:{x:t},attrs:{begin:e,size:n},backend:o}=r,[s,a]=se.parseSliceParams(t,e,n),u=se.isSliceContinous(t.shape,s,a),p=o.readSync(t.dataId),i=o.makeOutput(a,t.dtype),l=b.computeStrides(t.shape),c=o.dataIdMap.get(i.dataId);if(u){let d=se.computeFlatOffset(s,l);return t.dtype==="string"?c.stringBytes=p.slice(d,d+b.sizeFromShape(a)):o.typedArrayFromHeap(i).set(p.subarray(d,d+b.sizeFromShape(a))),i}if(t.dtype==="string"){let d=Yu(p,s,a,t.shape,t.dtype);return c.stringBytes=d,i}let m=o.typedArrayFromHeap(i),f=t.shape.length;if(f===2)wq(p,l[0],m,s,a);else if(f===3)vq(p,l[0],l[1],m,s,a);else if(f===4)Iq(p,l[0],l[1],l[2],m,s,a);else{let d=Yu(p,s,a,t.shape,t.dtype);m.set(d)}return i}function wq(r,t,e,n,o){let s=0,a=n[0],u=n[1],p=a+o[0];for(let i=a;i<p;i++){let l=i*t+u;e.set(r.subarray(l,l+o[1]),s),s+=o[1]}}function vq(r,t,e,n,o,s){let a=0,u=o[0],p=o[1],i=o[2],l=u+s[0],c=p+s[1];for(let m=u;m<l;m++)for(let f=p;f<c;f++){let d=m*t+f*e+i;n.set(r.subarray(d,d+s[2]),a),a+=s[2]}}function Iq(r,t,e,n,o,s,a){let u=0,p=s[0],i=s[1],l=s[2],c=p+a[0],m=i+a[1],f=l+a[2],d=s[3];for(let g=p;g<c;g++)for(let h=i;h<m;h++)for(let x=l;x<f;x++){let v=g*t+h*e+x*n+d;o.set(r.subarray(v,v+a[3]),u),u+=a[3]}}var u2={kernelName:Gs,backendName:"wasm",kernelFunc:Dr};function Cq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{blockShape:s,crops:a}=n,u=s.reduce((x,v)=>x*v),p=T.getReshaped(o.shape,s,u),i=T.getPermuted(p.length,s.length),l=T.getReshapedPermuted(o.shape,s,u),c=T.getSliceBeginCoords(a,s.length),m=T.getSliceSize(l,a,s.length),f=re({inputs:{x:o},backend:e,attrs:{shape:p}}),d=yr({inputs:{x:f},backend:e,attrs:{perm:i}}),g=re({inputs:{x:d},backend:e,attrs:{shape:l}}),h=Dr({inputs:{x:g},backend:e,attrs:{begin:c,size:m}});return e.disposeData(f.dataId),e.disposeData(d.dataId),e.disposeData(g.dataId),h}var p2={kernelName:ti,backendName:"wasm",kernelFunc:Cq};var l2;function Sq(r){l2=r.wasm.cwrap(ns,null,["number","number","boolean","number","number","number"])}function Tq(r){let{backend:t,inputs:e,attrs:n}=r,{x:o,weights:s}=e,{size:a}=n,u=s.shape.reduce((c,m)=>c*m,1)!==0,p=o.shape.length===1?[a]:[o.shape[0],a],i=t.makeOutput(p,s.dtype);function l(c){return t.dataIdMap.get(c.dataId).id}return l2(l(o),a,u,l(s),Z[s.dtype],l(i)),i}var c2={kernelName:ns,backendName:"wasm",setupFunc:Sq,kernelFunc:Tq};var Nq=!0,m2=wt(Hn,Nq);function _q(r){let{inputs:t,backend:e}=r,{s0:n,s1:o}=t,s=e.typedArrayFromHeap(n),a=e.typedArrayFromHeap(o),u=T.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var f2={kernelName:ei,backendName:"wasm",kernelFunc:_q};function Ze(r){let{inputs:{x:t},attrs:{dtype:e},backend:n}=r,o=n.makeOutput(t.shape,e),s=n.typedArrayFromHeap(t);return n.typedArrayFromHeap(o).set(s),o}var d2={kernelName:xn,backendName:"wasm",kernelFunc:Ze};var h2=j(qn);var g2;function kq(r){g2=r.wasm.cwrap(os,null,["number","number","number","number"])}function Eq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{clipValueMin:s,clipValueMax:a}=n,u=e.dataIdMap.get(o.dataId).id,p=e.makeOutput(o.shape,o.dtype),i=e.dataIdMap.get(p.dataId).id;return g2(u,s,a,i),p}var x2={kernelName:os,backendName:"wasm",setupFunc:kq,kernelFunc:Eq};function Rw(r){let{inputs:t,backend:e}=r,n=b.parseAxisParam(r.attrs.axis,t[0].shape)[0],o=t.map(f=>f.shape);T.assertParamsConsistent(o,n);let s=T.computeOutShape(t.map(f=>f.shape),n),a=t.filter(f=>b.sizeFromShape(f.shape)>0);if(a.length===1)return Ea({inputs:{x:a[0]},backend:e});let u=e.makeOutput(s,t[0].dtype);if(b.sizeFromShape(s)===0)return u;if(a[0].dtype==="string"){let f=a.map(C=>{let $=[-1,b.sizeFromShape(C.shape.slice(n))];return re({inputs:{x:C},backend:e,attrs:{shape:$}})}),d=f.map(C=>({vals:e.readSync(C.dataId),shape:C.shape}));s=T.computeOutShape(f.map(C=>C.shape),1);let g=f[0].shape[0]===1,h=tl(d,s,t[0].dtype,g),x=T.computeOutShape(a.map(C=>C.shape),n);u.shape=x;let v=e.dataIdMap.get(u.dataId);return v.stringBytes=T.fromStringArrayToUint8(h),f.forEach(C=>e.disposeData(C.dataId)),u}let p=b.sizeFromShape(a[0].shape.slice(0,n)),i=0,l=a.map(f=>{let d=b.sizeFromShape(f.shape.slice(n));return i+=d,d}),c=a.map(f=>e.typedArrayFromHeap(f)),m=e.typedArrayFromHeap(u);for(let f=0;f<p;f++){let d=f*i;for(let g=0;g<c.length;g++){let h=l[g],x=f*h,v=c[g].subarray(x,x+h);m.set(v,d),d+=h}}return u}var y2={kernelName:ri,backendName:"wasm",kernelFunc:Rw};var b2;function $q(r){b2=r.wasm.cwrap(ss,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Aq(r){let{inputs:t,attrs:e,backend:n}=r,{x:o,filter:s}=t,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:p,dilations:i,pad:l,dimRoundingMode:c,dataFormat:m}=e,f=T.convertConv2DDataFormat(m),d=T.computeConv2DInfo(o.shape,s.shape,p,i,l,c,!1,f),g=d.filterHeight,h=d.filterWidth,x=d.padInfo.top,v=d.padInfo.right,C=d.padInfo.bottom,_=d.padInfo.left,$=d.dilationHeight,D=d.dilationWidth,F=d.strideHeight,P=d.strideWidth,L=d.inChannels,B=d.outChannels,U=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let H=n.makeOutput(d.outShape,"float32"),tt=n.dataIdMap.get(H.dataId).id;return b2(a,o.shape[0],o.shape[1],o.shape[2],u,g,h,x,v,C,_,U,$,D,F,P,L,B,tt),H}var w2={kernelName:ss,backendName:"wasm",setupFunc:$q,kernelFunc:Aq};var v2;function Dq(r){v2=r.wasm.cwrap(as,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Rq(r){let{backend:t,inputs:e,attrs:n}=r,{dy:o,filter:s}=e,{strides:a,pad:u,dataFormat:p,dimRoundingMode:i,inputShape:l}=n,c=1,m=T.convertConv2DDataFormat(p),f=T.computeConv2DInfo(l,s.shape,a,c,u,i,!1,m),{batchSize:d,filterHeight:g,filterWidth:h,inChannels:x,inHeight:v,inWidth:C,outChannels:_,outHeight:$,outWidth:D,strideHeight:F,strideWidth:P}=f,L=g-1-f.padInfo.top,B=h-1-f.padInfo.left,U=f.dataFormat==="channelsLast",H=b.computeStrides(f.inShape),tt=b.computeStrides(o.shape),[ut,lt,$t]=b.computeStrides(s.shape),ct=H[0],Dt=U?H[1]:H[2],Yt=U?H[2]:1,le=U?1:H[1],De=tt[0],Jt=U?tt[1]:tt[2],oe=U?tt[2]:1,Ft=U?1:tt[1],br=t.makeOutput(f.inShape,"float32"),cr=t.dataIdMap.get(br.dataId).id,cn=t.dataIdMap.get(o.dataId).id,cp=t.dataIdMap.get(s.dataId).id;return v2(cn,cp,d,g,h,v,C,x,$,D,_,F,P,L,B,ut,lt,$t,ct,Dt,Yt,le,De,Jt,oe,Ft,cr),br}var I2={kernelName:as,backendName:"wasm",setupFunc:Dq,kernelFunc:Rq};var C2;function Fq(r){C2=r.wasm.cwrap(is,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Oq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dilations:p}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(o.shape,s.shape,a,p,u),l=e.makeOutput(i.outShape,o.dtype);return C2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var S2={kernelName:is,backendName:"wasm",setupFunc:Fq,kernelFunc:Oq};var T2;function Pq(r){T2=r.wasm.cwrap(Tp,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Mq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,dy:s}=t,{strides:a,pad:u,filterShape:p}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(o.shape,p,a,1,u),l=e.makeOutput(i.filterShape,s.dtype);return T2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var N2={kernelName:Tp,backendName:"wasm",setupFunc:Pq,kernelFunc:Mq};var _2;function Lq(r){_2=r.wasm.cwrap(us,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Bq(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,filter:s}=t,{pad:a,strides:u,inputShape:p}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=T.computeConv3DInfo(p,s.shape,u,1,a),l=e.makeOutput(i.inShape,o.dtype);return _2(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(l.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),l}var k2={kernelName:us,backendName:"wasm",setupFunc:Lq,kernelFunc:Bq};var E2=j(ni);var $2=j(oi);var Fw;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(Fw||(Fw={}));var A2;function Gq(r){A2=r.wasm.cwrap(cs,null,["number","number","number","number","array","number","number","number","number","number"])}function Vq(r){let{backend:t,inputs:e,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:a}=n,{image:u,boxes:p,boxInd:i}=e,l=p.shape[0],[c,m]=a,f=[l,c,m,u.shape[3]],d=t.dataIdMap.get(u.dataId),g;u.dtype!=="float32"&&(g=Ze({backend:t,inputs:{x:u},attrs:{dtype:"float32"}}),d=t.dataIdMap.get(g.dataId));let h=d.id,x=t.dataIdMap.get(p.dataId).id,v=t.dataIdMap.get(i.dataId).id,C=t.makeOutput(f,"float32"),_=t.dataIdMap.get(C.dataId).id,$=new Uint8Array(new Int32Array(u.shape).buffer);return A2(h,x,v,l,$,c,m,Fw[o],s,_),g!=null&&t.disposeData(g.dataId),C}var D2={kernelName:cs,backendName:"wasm",setupFunc:Gq,kernelFunc:Vq};var R2;function Uq(r){R2=r.wasm.cwrap(ps,null,["number","number","number","number","number","number"])}function Wq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,exclusive:a,reverse:u}=n,p=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let i=T.getAxesPermutation([s],p),l=o;i!==null&&(l=yr({inputs:{x:o},attrs:{perm:i},backend:e}));let c=T.getInnerMostAxes(1,p)[0];T.assertAxesAreInnerMostDims("cumprod",[c],p);let m=e.makeOutput(l.shape,l.dtype),f=l.shape[c],d=e.dataIdMap.get(l.dataId).id,g=e.dataIdMap.get(m.dataId).id;R2(d,a?1:0,u?1:0,f,g,Z[o.dtype]);let h=m;if(i!==null){let x=T.getUndoAxesPermutation(i);h=yr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(l.dataId),e.disposeData(m.dataId)}return h}var F2={kernelName:ps,backendName:"wasm",setupFunc:Uq,kernelFunc:Wq};var O2;function zq(r){O2=r.wasm.cwrap(ls,null,["number","number","number","number","number","number"])}function Hq(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{axis:s,exclusive:a,reverse:u}=n,p=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let i=T.getAxesPermutation([s],p),l=o;i!==null&&(l=yr({inputs:{x:o},attrs:{perm:i},backend:e}));let c=T.getInnerMostAxes(1,p)[0];T.assertAxesAreInnerMostDims("cumsum",[c],p);let m=e.makeOutput(l.shape,l.dtype),f=l.shape[c],d=e.dataIdMap.get(l.dataId).id,g=e.dataIdMap.get(m.dataId).id;O2(d,a?1:0,u?1:0,f,g,Z[o.dtype]);let h=m;if(i!==null){let x=T.getUndoAxesPermutation(i);h=yr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(l.dataId),e.disposeData(m.dataId)}return h}var P2={kernelName:ls,backendName:"wasm",setupFunc:zq,kernelFunc:Hq};var M2;function qq(r){M2=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function Kq(r){let{backend:t,inputs:e,attrs:n}=r,{x:o,weights:s}=e,{size:a,binaryOutput:u}=n,p=s.shape.reduce((m,f)=>m*f,1)!==0,i=o.shape.length===1?[a]:[o.shape[0],a],l=t.makeOutput(i,s.dtype);function c(m){return t.dataIdMap.get(m.dataId).id}return M2(c(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,a,p,c(s),Z[s.dtype],u,c(l)),l}var L2={kernelName:si,backendName:"wasm",setupFunc:qq,kernelFunc:Kq};var B2;function jq(r){B2=r.wasm.cwrap(ms,null,["number","number","number","array","number","array","array","number","number"])}function Xq(r){let{backend:t,inputs:e,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:a}=n,u=o.shape[0],p=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],l=a==="NHWC"?o.shape[3]:o.shape[1],c=p*s,m=i*s,f=l/(s*s),d=a==="NHWC"?[u,c,m,f]:[u,f,c,m],g=t.makeOutput(d,"float32"),x=t.dataIdMap.get(o.dataId).id,v=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),C=new Uint8Array(new Int32Array(d).buffer),_=new Uint8Array(new Int32Array(b.computeStrides(d)).buffer),$=t.dataIdMap.get(g.dataId).id;return B2(x,s,a==="NHWC"?1:0,v,o.shape.length-1,C,_,d.length,$),g}var G2={kernelName:ms,backendName:"wasm",setupFunc:jq,kernelFunc:Xq};var V2;function Yq(r){V2=r.wasm.cwrap(fs,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function Qq(r){let{inputs:t,attrs:e,backend:n}=r,{x:o,filter:s}=t,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:p,dilations:i,pad:l,dimRoundingMode:c}=e,m=i??[1,1],f=T.computeConv2DInfo(o.shape,s.shape,p,m,l,c,!0),d=f.filterHeight,g=f.filterWidth,h=f.padInfo.top,x=f.padInfo.right,v=f.padInfo.bottom,C=f.padInfo.left,_=f.dilationHeight,$=f.dilationWidth,D=f.strideHeight,F=f.strideWidth,P=f.inChannels,L=f.outChannels,B=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let U=n.makeOutput(f.outShape,"float32"),H=n.dataIdMap.get(U.dataId).id;return V2(a,o.shape[0],o.shape[1],o.shape[2],u,d,g,h,x,v,C,B,_,$,D,F,P,L,H),U}var U2={kernelName:fs,backendName:"wasm",setupFunc:Yq,kernelFunc:Qq};var W2;function Zq(r){W2=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function Jq(r){let{inputs:t,backend:e}=r,{x:n}=t,o=b.sizeFromShape(n.shape),s=e.makeOutput([...n.shape,...n.shape],n.dtype);return W2(e.dataIdMap.get(n.dataId).id,Z[n.dtype],o,e.dataIdMap.get(s.dataId).id),s}var z2={kernelName:ai,backendName:"wasm",setupFunc:Zq,kernelFunc:Jq};var H2;function tK(r){H2=r.wasm.cwrap(ds,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function eK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s}=t,{strides:a,pad:u,dilations:p}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let i=T.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",p),l=e.makeOutput(i.outShape,o.dtype);return H2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(l.dataId).id,Z[o.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),l}var q2={kernelName:ds,backendName:"wasm",setupFunc:tK,kernelFunc:eK};var K2;function rK(r){K2=r.wasm.cwrap(vy,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function nK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s,dy:a}=t,{strides:u,pad:p,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let l=T.computeDilation2DInfo(o.shape,s.shape,u,p,"NHWC",i),c=e.makeOutput(s.shape,s.dtype);return K2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(c.dataId).id,Z[o.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),c}var j2={kernelName:vy,backendName:"wasm",setupFunc:rK,kernelFunc:nK};var X2;function oK(r){X2=r.wasm.cwrap(wy,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function sK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,filter:s,dy:a}=t,{strides:u,pad:p,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let l=T.computeDilation2DInfo(o.shape,s.shape,u,p,"NHWC",i),c=e.makeOutput(o.shape,o.dtype);return X2(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(c.dataId).id,Z[o.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),c}var Y2={kernelName:wy,backendName:"wasm",setupFunc:oK,kernelFunc:sK};var Q2=j(ui);var Z2;function aK(r){Z2=r.wasm.cwrap(Np,null,["number","number","number"])}function iK(r){let{inputs:t,backend:e}=r,{dy:n,y:o}=t,s=e.makeOutput(o.shape,"float32"),a=u=>e.dataIdMap.get(u.dataId).id;return Z2(a(o),a(n),a(s)),s}var J2={kernelName:Np,backendName:"wasm",setupFunc:aK,kernelFunc:iK};var uK=!1,t$=wt(Kn,uK,"bool");var e$=j(pi);var r$=j(jn,"float32");function nh(r){let{inputs:t,attrs:e,backend:n}=r,{input:o}=t,{dim:s}=e,a=o.shape.length,u=o.shape.slice(),p=s;return s<0&&(b.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),u.splice(p,0,1),re({inputs:{x:o},backend:n,attrs:{shape:u}})}var n$={kernelName:li,backendName:"wasm",kernelFunc:nh};var o$=j(Xn,"float32");function Ow(r){let{attrs:{shape:t,value:e},backend:n}=r,{attrs:{dtype:o}}=r;o=o||b.inferDtype(e);let s=n.makeOutput(t,o);return n.typedArrayFromHeap(s).fill(e),s}var s$={kernelName:ci,backendName:"wasm",kernelFunc:Ow};var a$;function pK(r){a$=r.wasm.cwrap(hs,null,["number","number","number","number","number","number"])}function lK(r){let{inputs:t,backend:e}=r,{image:n}=t,o=e.makeOutput(n.shape,n.dtype),s=e.dataIdMap.get(n.dataId).id,a=e.dataIdMap.get(o.dataId).id,[u,p,i,l]=n.shape;return a$(s,u,p,i,l,a),o}var i$={kernelName:hs,backendName:"wasm",kernelFunc:lK,setupFunc:pK};var u$=j(Yn);var cK=!1,p$=wt(Qn,cK);var l$;function mK(r){l$=r.wasm.cwrap(gs,null,["number","number","number","number","number","number","number"])}function fK(r){let{backend:t,inputs:e,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:a,variance:u,offset:p,scale:i}=e,l=t.dataIdMap.get(s.dataId).id,c=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(u.dataId).id,f=p!=null?t.dataIdMap.get(p.dataId).id:0,d=i!=null?t.dataIdMap.get(i.dataId).id:0,g=t.makeOutput(s.shape,s.dtype);if(b.sizeFromShape(s.shape)===0)return g;let h=t.dataIdMap.get(g.dataId).id;return l$(l,c,m,f,d,o,h),g}var c$={kernelName:gs,backendName:"wasm",setupFunc:mK,kernelFunc:fK};var m$;function dK(r){m$=r.wasm.cwrap(ho,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function hK(r){let{inputs:t,attrs:e,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=t,{strides:p,pad:i,dilations:l,dataFormat:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,g=T.computeConv2DInfo(o.shape,s.shape,p,l,i,m),h=Go[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,C=g.outChannels,_=0;if(a!=null){let oe=n.dataIdMap.get(a.dataId);if(oe.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${oe.shape.length}.`);if(oe.shape[0]!==C)throw new Error(`FusedConv2D bias shape (${oe.shape}) does not match the number of output channels (${C})`);_=oe.id}let $=g.filterHeight,D=g.filterWidth,F=g.padInfo.top,P=g.padInfo.right,L=g.padInfo.bottom,B=g.padInfo.left,U=g.dilationHeight,H=g.dilationWidth,tt=g.strideHeight,ut=g.strideWidth,lt=g.inChannels,$t=g.padInfo.type==="SAME"?1:0,ct=g.batchSize,Dt=g.inHeight,Yt=g.inWidth;if(c!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${c}'. Please use 'NHWC'.`);let le=n.makeOutput(g.outShape,"float32"),De=n.dataIdMap.get(le.dataId).id,Jt=u==null?0:n.dataIdMap.get(u.dataId).id;return m$(x,ct,Dt,Yt,v,$,D,_,F,P,L,B,$t,U,H,tt,ut,lt,C,h,Jt,d||0,De),le}var f$={kernelName:ho,backendName:"wasm",setupFunc:dK,kernelFunc:hK};var d$;function gK(r){d$=r.wasm.cwrap(go,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function xK(r){let{inputs:t,attrs:e,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=t,{strides:p,pad:i,dilations:l,dataFormat:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,g=T.computeConv2DInfo(o.shape,s.shape,p,l,i,m,!0),h=Go[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,C=g.outChannels,_=0;if(a!=null){let oe=n.dataIdMap.get(a.dataId);if(oe.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${oe.shape.length}.`);if(oe.shape[0]!==C)throw new Error(`FusedDepthwiseConv2D bias shape (${oe.shape}) does not match the number of output channels (${C})`);_=oe.id}let $=g.filterHeight,D=g.filterWidth,F=g.padInfo.top,P=g.padInfo.right,L=g.padInfo.bottom,B=g.padInfo.left,U=g.dilationHeight,H=g.dilationWidth,tt=g.strideHeight,ut=g.strideWidth,lt=g.inChannels,$t=g.padInfo.type==="SAME"?1:0,ct=g.batchSize,Dt=g.inHeight,Yt=g.inWidth;if(c!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${c}'. Please use 'NHWC'.`);let le=n.makeOutput(g.outShape,"float32"),De=n.dataIdMap.get(le.dataId).id,Jt=u==null?0:n.dataIdMap.get(u.dataId).id;return d$(x,ct,Dt,Yt,v,$,D,_,F,P,L,B,$t,U,H,tt,ut,lt,C,h,Jt,d||0,De),le}var h$={kernelName:go,backendName:"wasm",setupFunc:gK,kernelFunc:xK};var g$;function yK(r){g$=r.wasm.cwrap(xs,null,["number","number","number","number","number","number","array","number"])}function bK(r){let{backend:t,inputs:e}=r,{params:n,indices:o}=e,[s,a,u,p]=ff.prepareAndValidate(n,o),i=t.makeOutput(s,n.dtype);if(a===0)return i;let l=o.shape,c=l[l.length-1],f=t.dataIdMap.get(n.dataId).id,g=t.dataIdMap.get(o.dataId).id,h=new Uint8Array(new Int32Array(p).buffer),x=t.dataIdMap.get(i.dataId).id;return g$(f,Z[n.dtype],g,a,c,u,h,x),i}var x$={kernelName:xs,backendName:"wasm",setupFunc:yK,kernelFunc:bK};var y$;function wK(r){y$=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function vK(r){let{backend:t,inputs:e,attrs:n}=r,{x:o,indices:s}=e,{axis:a,batchDims:u}=n,p=b.parseAxisParam(a,o.shape)[0],i=t.readSync(s.dataId),l=o.shape[p];for(let L=0;L<i.length;++L){let B=i[L];b.assert(B<=l-1&&B>=0,()=>`GatherV2: the index value ${B} is not in [0, ${l-1}]`)}let c=T.segment_util.collectGatherOpShapeInfo(o,s,p,u),m=re({inputs:{x:o},attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]},backend:t}),f=b.sizeFromShape(s.shape),d=re({inputs:{x:s},attrs:{shape:[c.batchSize,f/c.batchSize]},backend:t}),g=[c.batchSize,c.outerSize,f/c.batchSize,c.sliceSize],h=t.makeOutput(g,o.dtype);if(b.sizeFromShape(o.shape)===0)return h;let x=m.shape.length-1,C=t.dataIdMap.get(m.dataId).id,$=t.dataIdMap.get(d.dataId).id,D=t.dataIdMap.get(h.dataId).id,F=new Uint8Array(new Int32Array(b.computeStrides(m.shape)).buffer),P=new Uint8Array(new Int32Array(b.computeStrides(g)).buffer);return y$(C,Z[o.dtype],F,x,$,c.batchSize,P,D),t.disposeData(m.dataId),t.disposeData(d.dataId),h.shape=c.outputShape,h}var b$={kernelName:mi,backendName:"wasm",setupFunc:wK,kernelFunc:vK};var IK=!1,w$=wt(Zn,IK,"bool");var CK=!1,v$=wt(Jn,CK,"bool");var I$=j(fi,"bool");var C$=j(di,"bool");var S$=j(hi,"bool");var T$;function SK(r){T$=r.wasm.cwrap(ys,null,["number","number","number","number"])}function TK(r){let{inputs:{x:t},attrs:{alpha:e},backend:n}=r,o=n.dataIdMap.get(t.dataId).id,s=n.makeOutput(t.shape,"float32");if(b.sizeFromShape(t.shape)!==0){let a=n.dataIdMap.get(s.dataId).id;T$(o,Z[t.dtype],e,a)}return s}var N$={kernelName:ys,backendName:"wasm",setupFunc:SK,kernelFunc:TK};var NK=!1,_$=wt(to,NK,"bool");var _K=!1,k$=wt(eo,_K,"bool");var E$;function kK(r){E$=r.wasm.cwrap(bs,null,["number","number","number","number"])}function EK(r){let{attrs:t,backend:e}=r,{start:n,stop:o,num:s}=t,a=Math.floor(s),u=e.makeOutput([a],"float32");return E$(e.dataIdMap.get(u.dataId).id,n,o,a),u}var $$={kernelName:bs,backendName:"wasm",setupFunc:kK,kernelFunc:EK};var A$=j(ro);var D$=j(gi);var $K=!1,R$=wt(xi,$K,"bool");var F$=j(yi);var AK=!1,O$=wt(bi,AK,"bool");var DK=!1,P$=wt(Pv,DK,"bool");var M$;function RK(r){M$=r.wasm.cwrap(ws,null,["number","number","number","number","number","number","number"])}function FK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{depthRadius:s,bias:a,alpha:u,beta:p}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let i=e.makeOutput(o.shape,o.dtype);return M$(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(i.dataId).id,o.shape[3],s,a,u,p),i}var L$={kernelName:ws,backendName:"wasm",setupFunc:RK,kernelFunc:FK};var B$;function OK(r){B$=r.wasm.cwrap(_p,null,["number","number","number","number","number","number","number","number","number"])}function PK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o,y:s,dy:a}=t,{depthRadius:u,bias:p,alpha:i,beta:l}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||a.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let c=e.makeOutput(o.shape,o.dtype);return B$(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(c.dataId).id,a.shape[3],u,p,i,l),c}var G$={kernelName:_p,backendName:"wasm",setupFunc:OK,kernelFunc:PK};var V$;function MK(r){V$=r.wasm.cwrap(vs,null,["number","number","number","number"])}function LK(r){let{backend:t,inputs:e,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t);if(f){let C=t.dataIdMap.get(l.dataId).id;i=l,p=C}let d=i.shape.length;T.assertAxesAreInnerMostDims("max",c,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=t.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;V$(p,Z[a.dtype],x,C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var U$={kernelName:vs,backendName:"wasm",setupFunc:MK,kernelFunc:LK};var BK=!1,W$=wt(no,BK);var z$;function GK(r){z$=r.wasm.cwrap(Is,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function VK(r){let{inputs:t,attrs:e,backend:n}=r,o=t.x,s=n.dataIdMap.get(o.dataId).id;b.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:a,strides:u,pad:p,dimRoundingMode:i}=e,l=T.computePool2DInfo(o.shape,a,u,1,p,i),c=l.filterHeight,m=l.filterWidth,f=l.padInfo.top,d=l.padInfo.right,g=l.padInfo.bottom,h=l.padInfo.left,x=l.dilationHeight,v=l.dilationWidth,C=l.strideHeight,_=l.strideWidth,$=l.inChannels,D=l.outChannels;if(l.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${l.dataFormat}'. Please use 'channelsLast'.`);let F=n.makeOutput(l.outShape,"float32"),P=n.dataIdMap.get(F.dataId).id;return z$(s,o.shape[0],o.shape[1],o.shape[2],c,m,f,d,g,h,x,v,C,_,$,D,P),F}var H$={kernelName:Is,backendName:"wasm",setupFunc:GK,kernelFunc:VK};var q$;function UK(r){q$=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function WK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{filterSize:s,strides:a,pad:u,dimRoundingMode:p,dataFormat:i}=n,l=T.computePool3DInfo(o.shape,s,a,1,u,p,i),c=e.makeOutput(l.outShape,o.dtype);return q$(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),c}var K$={kernelName:wi,backendName:"wasm",setupFunc:UK,kernelFunc:WK};var j$;function zK(r){j$=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function HK(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,{filterSize:a,strides:u,pad:p,dimRoundingMode:i}=n,l=T.computePool3DInfo(s.shape,a,u,1,p,i),c=e.makeOutput(s.shape,s.dtype);return j$(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,l.batchSize,l.inChannels,l.inDepth,l.inHeight,l.inWidth,l.outDepth,l.outHeight,l.outWidth,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.effectiveFilterDepth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),c}var X$={kernelName:wc,backendName:"wasm",setupFunc:zK,kernelFunc:HK};var Y$;function qK(r){Y$=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function KK(r){let{inputs:t,backend:e,attrs:n}=r,{dy:o,input:s}=t,{filterSize:a,strides:u,pad:p,dimRoundingMode:i}=n,l=T.computePool2DInfo(s.shape,a,u,1,p,i),c=e.makeOutput(s.shape,s.dtype);return Y$(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left),c}var Q$={kernelName:bc,backendName:"wasm",setupFunc:qK,kernelFunc:KK};var Z$;function jK(r){Z$=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function XK(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{filterSize:s,strides:a,pad:u,includeBatchInIndex:p}=n;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let i=[1,1];b.assert(T.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let l=T.computePool2DInfo(o.shape,s,a,[1,1],u),c=e.makeOutput(l.outShape,o.dtype),m=e.makeOutput(l.outShape,"int32");return Z$(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(c.dataId).id,e.dataIdMap.get(m.dataId).id,Z[o.dtype],p,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left),[c,m]}var J$={kernelName:vi,backendName:"wasm",setupFunc:jK,kernelFunc:XK};var tA;function YK(r){tA=r.wasm.cwrap(Cs,null,["number, number, number"])}function QK(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,u=t.dataIdMap.get(a.dataId).id,p=u,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t),d=c;if(f){let _=t.dataIdMap.get(l.dataId).id;_!==u&&(i=l,p=_,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("mean",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=i;i.dtype!=="float32"&&(v=Ze({backend:t,inputs:{x:i},attrs:{dtype:"float32"}}),p=t.dataIdMap.get(v.dataId).id);let C=t.makeOutput(g,"float32");if(b.sizeFromShape(i.shape)!==0){let _=t.dataIdMap.get(C.dataId).id;tA(p,x,_)}if(f&&t.disposeData(l.dataId),s){let _=T.expandShapeToKeepDim(C.shape,m);C.shape=_}return i.dtype!=="float32"&&t.disposeData(v.dataId),C}var eA={kernelName:Cs,backendName:"wasm",setupFunc:YK,kernelFunc:QK};var rA;function ZK(r){rA=r.wasm.cwrap(Ss,null,["number","number","number","number"])}function JK(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,u=t.dataIdMap.get(a.dataId).id,p=u,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t);if(f){let C=t.dataIdMap.get(l.dataId).id;C!==u&&(i=l,p=C)}let d=i.shape.length;T.assertAxesAreInnerMostDims("min",c,d);let[g,h]=T.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=t.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;rA(p,Z[a.dtype],x,C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var nA={kernelName:Ss,backendName:"wasm",setupFunc:ZK,kernelFunc:JK};var t6=!1,oA=wt(oo,t6);var Pw;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(Pw||(Pw={}));var sA;function e6(r){sA=r.wasm.cwrap(Ts,null,["number","array","number","number","array","array","number","number"])}function r6(r){let{inputs:{x:t},backend:e,attrs:{paddings:n,mode:o}}=r,s=n.map((d,g)=>d[0]+t.shape[g]+d[1]),a=e.dataIdMap.get(t.dataId).id,u=e.makeOutput(s,t.dtype),p=e.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(t.shape).buffer),l=n.map(d=>d[0]),c=n.map(d=>d[1]),m=new Uint8Array(new Int32Array(l).buffer),f=new Uint8Array(new Int32Array(c).buffer);return sA(a,i,t.shape.length,Z[t.dtype],m,f,Pw[o],p),u}var aA={kernelName:Ts,backendName:"wasm",kernelFunc:r6,setupFunc:e6};var iA;function n6(r){iA=r.wasm.cwrap(Us,null,["number","number","number","number"])}function Mw(r){let{backend:t,inputs:{logits:e},attrs:{dim:n}}=r,o=t.dataIdMap.get(e.dataId).id,s=t.makeOutput(e.shape,e.dtype),a=t.dataIdMap.get(s.dataId).id,u=e.shape[n],p=b.sizeFromShape(e.shape)/u;return b.sizeFromShape(s.shape)===0||iA(o,a,u,p),s}var uA={kernelName:Us,backendName:"wasm",setupFunc:n6,kernelFunc:Mw};var pA;function o6(r){pA=r.wasm.cwrap(Ns,null,["number","number","number","number","number","number"])}function s6(r){let{inputs:t,backend:e,attrs:n}=r,{logits:o}=t,{numSamples:s,seed:a,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let p=u?o:Mw({inputs:{logits:o},backend:e,attrs:{dim:o.shape.length-1}}),[i,l]=p.shape,c=e.makeOutput([i,s],"int32");return pA(e.dataIdMap.get(p.dataId).id,i,l,s,a,e.dataIdMap.get(c.dataId).id),u||e.disposeData(p.dataId),c}var lA={kernelName:Ns,backendName:"wasm",setupFunc:o6,kernelFunc:s6};var cA=wt(Ii,!0);var a6=!0,mA=wt(so,a6);var fA=j(_s);function ip(r,t){let e=new Int32Array(r.wasm.HEAPU8.buffer,t,4),n=e[0],o=e[1],s=e[2],a=e[3];return r.wasm._free(t),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:a}}var dA;function i6(r){dA=r.wasm.cwrap(ks,"number",["number","number","number","number","number"])}function u6(r){let{backend:t,inputs:e,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a}=n,{boxes:u,scores:p}=e,i=t.dataIdMap.get(u.dataId).id,l=t.dataIdMap.get(p.dataId).id,c=dA(i,l,s,o,a),{pSelectedIndices:m,selectedSize:f,pSelectedScores:d,pValidOutputs:g}=ip(t,c);return t.wasm._free(d),t.wasm._free(g),t.makeOutput([f],"int32",m)}var hA={kernelName:ks,backendName:"wasm",setupFunc:i6,kernelFunc:u6};var gA;function p6(r){gA=r.wasm.cwrap(Es,"number",["number","number","number","number","number","bool"])}function l6(r){let{backend:t,inputs:e,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:u}=n,{boxes:p,scores:i}=e,l=t.dataIdMap.get(p.dataId).id,c=t.dataIdMap.get(i.dataId).id,m=gA(l,c,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=ip(t,m);t.wasm._free(g);let x=t.makeOutput([d],"int32",f),v=t.makeOutput([],"int32",h);return[x,v]}var xA={kernelName:Es,backendName:"wasm",setupFunc:p6,kernelFunc:l6};var yA;function c6(r){yA=r.wasm.cwrap($s,"number",["number","number","number","number","number","number"])}function m6(r){let{backend:t,inputs:e,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,softNmsSigma:u}=n,{boxes:p,scores:i}=e,l=t.dataIdMap.get(p.dataId).id,c=t.dataIdMap.get(i.dataId).id,m=yA(l,c,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=ip(t,m);t.wasm._free(h);let x=t.makeOutput([d],"int32",f),v=t.makeOutput([d],"float32",g);return[x,v]}var bA={kernelName:$s,backendName:"wasm",setupFunc:c6,kernelFunc:m6};var f6=!1,wA=wt(ao,f6,"bool");var vA;function d6(r){vA=r.wasm.cwrap(As,null,["number","number","number","number","number"])}function h6(r){let{inputs:t,backend:e,attrs:n}=r,{indices:o}=t,{dtype:s,depth:a,onValue:u,offValue:p}=n,i=e.makeOutput([...o.shape,a],s),l=e.dataIdMap.get(i.dataId).id,m=e.dataIdMap.get(o.dataId).id;return vA(m,a,u,p,l),i}var IA={kernelName:As,backendName:"wasm",setupFunc:d6,kernelFunc:h6};function g6(r){let{inputs:{x:t},backend:e}=r,n=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(n).fill(1),n}var CA={kernelName:Ci,backendName:"wasm",kernelFunc:g6};function x6(r){let{inputs:t,backend:e,attrs:n}=r,{axis:o}=n;if(t.length===1)return nh({inputs:{input:t[0]},backend:e,attrs:{dim:o}});let s=t[0].shape,a=t[0].dtype;t.forEach(l=>{b.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],p=t.map(l=>{let c=nh({inputs:{input:l},backend:e,attrs:{dim:o}});return u.push(c),c}),i=Rw({inputs:p,backend:e,attrs:{axis:o}});return u.forEach(l=>e.disposeData(l.dataId)),i}var SA={kernelName:Si,backendName:"wasm",kernelFunc:x6};var TA;function y6(r){TA=r.wasm.cwrap(Ds,null,["number","array","number","number","array","array","number","number"])}function b6(r){let{inputs:{x:t},backend:e,attrs:{paddings:n,constantValue:o}}=r,s=n.map((g,h)=>g[0]+t.shape[h]+g[1]);if(b.sizeFromShape(t.shape)===0)return Ow({backend:e,attrs:{shape:s,value:o,dtype:t.dtype}});let a=e.dataIdMap.get(t.dataId).id,u=e.makeOutput(s,t.dtype),i=e.dataIdMap.get(u.dataId).id,l=new Uint8Array(new Int32Array(t.shape).buffer),c=n.map(g=>g[0]),m=n.map(g=>g[1]),f=new Uint8Array(new Int32Array(c).buffer),d=new Uint8Array(new Int32Array(m).buffer);return TA(a,l,t.shape.length,Z[t.dtype],f,d,o,i),u}var oh={kernelName:Ds,backendName:"wasm",kernelFunc:b6,setupFunc:y6};var w6=!1,NA=wt(Ti,w6);var _A;function v6(r){_A=r.wasm.cwrap(Rs,null,["number","number","number"])}function I6(r){let{inputs:t,backend:e}=r,{x:n,alpha:o}=t,s=e.dataIdMap.get(n.dataId).id,a=e.dataIdMap.get(o.dataId).id,u=s,p=n,i=p;p.dtype!=="float32"&&(i=Ze({backend:e,inputs:{x:n},attrs:{dtype:"float32"}}),u=e.dataIdMap.get(i.dataId).id);let l=e.makeOutput(n.shape,"float32"),c=e.dataIdMap.get(l.dataId).id;return _A(u,a,c),p.dtype!=="float32"&&e.disposeData(i.dataId),l}var kA={kernelName:Rs,backendName:"wasm",setupFunc:v6,kernelFunc:I6};var EA;function C6(r){EA=r.wasm.cwrap(io,null,["number","number","number","number"])}function S6(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,u=t.dataIdMap.get(a.dataId).id,p=u,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t),d=c;if(f){let C=t.dataIdMap.get(l.dataId).id;C!==u&&(i=l,p=C,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("prod",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=t.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;EA(p,x,Z[v.dtype],C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var $A={kernelName:io,backendName:"wasm",setupFunc:C6,kernelFunc:S6};var T6=r=>{let{backend:t,attrs:e}=r,{start:n,stop:o,step:s,dtype:a}=e,u=rl(n,o,s,a),p=t.makeOutput([u.length],a);return t.typedArrayFromHeap(p).set(u),p},AA={kernelName:Ni,backendName:"wasm",kernelFunc:T6};var N6=!0,DA=wt(ii,N6);var RA=j(_i);var FA=j(ki);var OA=j($i);var PA;function _6(r){PA=r.wasm.cwrap(Os,null,["number","number","number","number","number","number","number","number","number","number"])}function k6(r){let{backend:t,inputs:e,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[p,i]=u,[l,c,m,f]=o.shape,d=[l,p,i,f],g=t.dataIdMap.get(o.dataId),h;g.dtype!=="float32"&&(h=Ze({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),g=t.dataIdMap.get(h.dataId));let x=g.id,v=t.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return v;let C=t.dataIdMap.get(v.dataId).id;return PA(x,l,c,m,f,p,i,s?1:0,a?1:0,C),h!=null&&t.disposeData(h.dataId),v}var MA={kernelName:Os,backendName:"wasm",setupFunc:_6,kernelFunc:k6};var LA;function E6(r){LA=r.wasm.cwrap($p,null,["number","number","number","array","array","boolean"])}function $6(r){let{inputs:t,backend:e,attrs:n}=r,{images:o,dy:s}=t,{alignCorners:a}=n,u=e.makeOutput(o.shape,"float32"),p=e.dataIdMap.get(o.dataId),i;return p.dtype!=="float32"&&(i=Ze({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),p=e.dataIdMap.get(i.dataId)),LA(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&e.disposeData(i.dataId),u}var BA={kernelName:$p,backendName:"wasm",setupFunc:E6,kernelFunc:$6};var GA;function A6(r){GA=r.wasm.cwrap(Fs,null,["number","number","number","number","number","number","number","number","number","number"])}function D6(r){let{backend:t,inputs:e,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[p,i]=u,[l,c,m,f]=o.shape,d=[l,p,i,f],g=t.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return g;let h=t.dataIdMap.get(o.dataId),x;h.dtype!=="float32"&&(x=Ze({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),h=t.dataIdMap.get(x.dataId));let v=h.id,C=t.dataIdMap.get(g.dataId).id;return GA(v,l,c,m,f,p,i,s?1:0,a?1:0,C),x!=null&&t.disposeData(x.dataId),g}var VA={kernelName:Fs,backendName:"wasm",setupFunc:A6,kernelFunc:D6};var UA;function R6(r){UA=r.wasm.cwrap(Ep,null,["number","number","number","array","array","boolean"])}function F6(r){let{inputs:t,backend:e,attrs:n}=r,{images:o,dy:s}=t,{alignCorners:a}=n,u=e.makeOutput(o.shape,"float32"),p=e.dataIdMap.get(o.dataId),i;return p.dtype!=="float32"&&(i=Ze({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),p=e.dataIdMap.get(i.dataId)),UA(e.dataIdMap.get(o.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&e.disposeData(i.dataId),u}var WA={kernelName:Ep,backendName:"wasm",setupFunc:R6,kernelFunc:F6};var zA;function O6(r){zA=r.wasm.cwrap(Ps,null,["number","array","number","array","number","number"])}function P6(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{dims:s}=n,a=b.parseAxisParam(s,o.shape);if(o.shape.length===0)return Ea({inputs:{x:o},backend:e});let u=e.makeOutput(o.shape,o.dtype),p=e.dataIdMap.get(o.dataId).id,i=e.dataIdMap.get(u.dataId).id,l=new Uint8Array(new Int32Array(a).buffer),c=new Uint8Array(new Int32Array(o.shape).buffer);zA(p,l,a.length,c,o.shape.length,i);let m=re({inputs:{x:u},attrs:{shape:o.shape},backend:e});return e.disposeData(u.dataId),m}var HA={kernelName:Ps,backendName:"wasm",kernelFunc:P6,setupFunc:O6};var qA;function M6(r){qA=r.wasm.cwrap(Xs,null,["number","number","number","number","number","number","number","number","array","number","number"])}function L6(r){let{inputs:t,backend:e,attrs:n}=r,{image:o}=t,{radians:s,fillValue:a,center:u}=n,p=e.makeOutput(o.shape,o.dtype),i=e.dataIdMap.get(o.dataId).id,l=e.dataIdMap.get(p.dataId).id,[c,m,f,d]=o.shape,[g,h]=T.getImageCenter(u,m,f),x=a===0,v=255,C=typeof a=="number"?[a,a,a,x?0:v]:[...a,v],_=new Uint8Array(new Int32Array(C).buffer);return qA(i,c,m,f,d,s,g,h,_,C.length,l),p}var KA={kernelName:Xs,backendName:"wasm",kernelFunc:L6,setupFunc:M6};var jA=j(Ai);var XA=j(uo);var YA;function B6(r){YA=r.wasm.cwrap(Ms,null,["number","number","number","number","number","number","array","number","number"])}function G6(r){let{backend:t,inputs:e,attrs:n}=r,{indices:o,updates:s}=e,{shape:a}=n,u=t.makeOutput(a,s.dtype);if(b.sizeFromShape(a)===0)return u;let{sliceRank:p,numUpdates:i,sliceSize:l,strides:c,outputSize:m}=ko.calculateShapes(s,o,a),d=t.dataIdMap.get(o.dataId).id,h=t.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(c).buffer),v=t.dataIdMap.get(u.dataId).id;return YA(d,h,Z[s.dtype],p,i,l,x,m,v),u}var QA={kernelName:Ms,backendName:"wasm",setupFunc:B6,kernelFunc:G6};var ZA;function V6(r){ZA=r.wasm.cwrap(Bs,null,["number","number","number","number","number","number","bool","number"])}function U6(r){let{inputs:t,backend:e,attrs:n}=r,{sortedSequence:o,values:s}=t,{side:a}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=e.makeOutput(s.shape,"int32");function p(i){return e.dataIdMap.get(i.dataId).id}return ZA(p(o),p(s),o.shape[0],o.shape[1],s.shape[1],Z[o.dtype],a==="left",p(u)),u}var JA={kernelName:Bs,backendName:"wasm",setupFunc:V6,kernelFunc:U6};var tD;function W6(r){tD=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function z6(r){let{inputs:t,backend:e}=r,{condition:n,t:o,e:s}=t,a=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,p=e.dataIdMap.get(s.dataId).id,i=e.makeOutput(o.shape,o.dtype),l=e.dataIdMap.get(i.dataId).id,c=n.shape.length,m=o.shape.length,f=c===0||c>1||m===1?1:b.sizeFromShape(o.shape.slice(1));return tD(a,u,p,f,l),i}var eD={kernelName:Di,backendName:"wasm",kernelFunc:z6,setupFunc:W6};var rD=j(Ri);var nD;function H6(r){nD=r.wasm.cwrap(po,null,["number","number"])}function q6(r){let{backend:t,inputs:{x:e}}=r,n=t.dataIdMap.get(e.dataId).id,o=t.makeOutput(e.shape,e.dtype),s=t.dataIdMap.get(o.dataId).id;return b.sizeFromShape(o.shape)===0||nD(n,s),o}var oD={kernelName:"Sigmoid",backendName:"wasm",setupFunc:H6,kernelFunc:q6};var sD=j(Pi);var aD=j(Fi);var iD=j(Oi);var uD=j(Mi);function K6(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,{blockShape:s,paddings:a}=n,u=b.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let D=1+s.length;D<o.shape.length;++D)p.push([0,0]);let i=oh.kernelFunc({inputs:{x:o},backend:e,attrs:{paddings:p,constantValue:0}}),l=T.getReshaped(i.shape,s,u,!1),c=T.getPermuted(l.length,s.length,!1),m=T.getReshapedPermuted(i.shape,s,u,!1),g=re({inputs:{x:i},backend:e,attrs:{shape:l}}),v=yr({inputs:{x:g},backend:e,attrs:{perm:c}}),$=re({inputs:{x:v},backend:e,attrs:{shape:m}});return e.disposeData(i.dataId),e.disposeData(g.dataId),e.disposeData(v.dataId),$}var pD={kernelName:Li,backendName:"wasm",kernelFunc:K6};var lD;function j6(r){lD=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function X6(r){let{backend:t,inputs:e}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=e,u=n.shape[0],p=n.shape[1],i=t.readSync(s.dataId)[0],l=[u+i,p],c=t.dataIdMap.get(n.dataId).id,m=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(a.dataId).id,d=t.makeOutput(l,n.dtype),g=t.dataIdMap.get(d.dataId).id,h=t.makeOutput(l.slice(0,1),o.dtype),x=t.dataIdMap.get(h.dataId).id,v=t.makeOutput([i],"bool"),C=t.dataIdMap.get(v.dataId).id,_=t.makeOutput([u],n.dtype),$=t.dataIdMap.get(_.dataId).id,D=t.makeOutput([4],"int32"),F=t.dataIdMap.get(D.dataId).id,P=lD(c,m,Z[o.dtype],u,i,p,f,g,x,C,$,F),L=t.readSync(D.dataId),B;switch(L[0]){case 1:{B=T.getSparseFillEmptyRowsIndicesDenseShapeMismatch(L[1]);break}case 2:{B=T.getSparseFillEmptyRowsNegativeIndexErrorMessage(L[1],L[2]);break}case 3:B=T.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(L[1],L[2],L[3]);break;default:B=""}if(t.disposeData(D.dataId),B)throw t.disposeData(d.dataId),t.disposeData(h.dataId),t.disposeData(v.dataId),t.disposeData(_.dataId),new Error(B);let U=d,H=h;return P!==l[0]&&(U=Dr({inputs:{x:d},attrs:{begin:0,size:[P,p]},backend:t}),H=Dr({inputs:{x:h},attrs:{begin:0,size:P},backend:t}),t.disposeData(d.dataId),t.disposeData(h.dataId)),[U,H,v,_]}var cD={kernelName:Gi,backendName:"wasm",setupFunc:j6,kernelFunc:X6};var mD;function Y6(r){mD=r.wasm.cwrap(Ws,null,["number","number","number","number","number","number","number"])}function Q6(r){let{backend:t,inputs:e}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,p=t.dataIdMap.get(s.dataId).id,i=n.shape[0],l=b.sizeFromShape(s.shape),c=t.makeOutput([i,l],n.dtype),m=t.dataIdMap.get(c.dataId).id,f=t.makeOutput([l],s.dtype),d=t.dataIdMap.get(f.dataId).id,g=t.makeOutput([3],"int32"),h=t.dataIdMap.get(g.dataId).id;mD(a,u,p,i,m,d,h);let x=t.readSync(g.dataId),v;switch(x[0]){case 0:{v=T.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{v=T.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:v=T.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let C=Array.from(t.readSync(o.dataId)),_=Array.from(t.readSync(f.dataId));v=T.getSparseReshapeInputOutputMultipleErrorMessage(C,_);break}case 4:{let C=Array.from(t.readSync(o.dataId)),_=Array.from(t.readSync(f.dataId));v=T.getSparseReshapeInputOutputMismatchErrorMessage(C,_);break}default:v=""}if(t.disposeData(g.dataId),v)throw t.disposeData(c.dataId),t.disposeData(f.dataId),new Error(v);return[c,f]}var fD={kernelName:Ws,backendName:"wasm",setupFunc:Y6,kernelFunc:Q6};var dD;function sh(r){dD=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function ah(r,t){let{backend:e,inputs:n}=r,{data:o,indices:s,segmentIds:a}=n,u=s.shape[0],p=e.readSync(a.dataId,u-1,u)[0],l=u>0?p+1:0;if(l<0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let c=o.shape.slice();c[0]=l;let m=e.dataIdMap.get(o.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=e.dataIdMap.get(a.dataId).id,g=e.makeOutput(c,o.dtype),h=e.dataIdMap.get(g.dataId).id,x=e.makeOutput([4],"int32"),v=e.dataIdMap.get(x.dataId).id;dD(m,Z[o.dtype],o.shape[0],f,d,h,v,t,0);let C=e.readSync(x.dataId),_;switch(C[0]){case 0:{_=T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{_=T.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:_=T.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(C[1],C[2]);break;case 3:_=T.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(C[1],C[2],C[3]);break;default:_=""}if(e.disposeData(x.dataId),_)throw e.disposeData(g.dataId),new Error(_);return g}function Z6(r){return ah(r,!0)}var hD={kernelName:Vi,backendName:"wasm",setupFunc:sh,kernelFunc:Z6};function J6(r){return ah(r,!1)}var gD={kernelName:Ui,backendName:"wasm",setupFunc:sh,kernelFunc:J6};var xD;function tj(r){xD=r.wasm.cwrap(zs,null,["number","number","number","number","number","number","number","number","array","number","number"])}function ej(r){let{backend:t,inputs:e,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=e,{outputShape:u}=n,p=t.makeOutput(u,a.dtype);if(b.sizeFromShape(u)===0)return p;let{sliceRank:i,numUpdates:l,sliceSize:c,strides:m,outputSize:f}=T.calculateShapes(s,o,u),d=t.dataIdMap.get(o.dataId).id,g=t.dataIdMap.get(s.dataId).id,h=t.dataIdMap.get(a.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),v=t.dataIdMap.get(p.dataId).id;return xD(d,g,s.shape.length,h,Z[a.dtype],i,l,c,x,f,v),p}var yD={kernelName:zs,backendName:"wasm",setupFunc:tj,kernelFunc:ej};function rj(r){let{inputs:t,attrs:e,backend:n}=r,{x:o}=t,{numOrSizeSplits:s,axis:a}=e,u=b.parseAxisParam(a,o.shape)[0],p=T.prepareSplitSize(o,s,u),i=new Array(o.shape.length).fill(0),l=o.shape.slice();return p.map(c=>{let m=[...l];m[u]=c;let f=Dr({inputs:{x:o},attrs:{begin:i,size:m},backend:n});return i[u]+=c,f})}var bD={kernelName:Bi,backendName:"wasm",kernelFunc:rj};var wD=j(lo);var vD=j(Sc);var nj=!0,ID=wt(co,nj);var CD;function oj(r){CD=r.wasm.cwrap(js,null,["number","number","number","number"])}function sj(r){let{backend:t,inputs:e,attrs:n}=r,{alpha:o}=n,{x:s}=e,a=t.dataIdMap.get(s.dataId).id,u=t.makeOutput(s.shape,s.dtype),p=t.dataIdMap.get(u.dataId).id;return CD(a,o,Z[s.dtype],p),u}var SD={kernelName:js,backendName:"wasm",setupFunc:oj,kernelFunc:sj};var TD;function aj(r){TD=r.wasm.cwrap(Hs,null,["number","array","number","array","array","array","array","array","number","number"])}function ij(r){let{backend:t,inputs:e,attrs:n}=r,{x:o}=e,{begin:s,end:a,strides:u,beginMask:p,endMask:i,ellipsisMask:l,newAxisMask:c,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:C,strides:_}=se.sliceInfo(o.shape,s,a,u,p,i,l,c,m),$;if(g)$=re({inputs:{x:o},backend:t,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let D=se.computeOutShape(v,C,_),F=Dr({inputs:{x:o},backend:t,attrs:{begin:v,size:D}});$=re({inputs:{x:F},backend:t,attrs:{shape:d}}),t.disposeData(F.dataId)}else{let D=t.makeOutput(f,"float32"),F=t.dataIdMap.get(o.dataId).id,P=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),L=new Uint8Array(new Int32Array(v).buffer),B=new Uint8Array(new Int32Array(C).buffer),U=new Uint8Array(new Int32Array(_).buffer),H=new Uint8Array(new Int32Array(f).buffer),tt=new Uint8Array(new Int32Array(b.computeStrides(f)).buffer),ut=t.dataIdMap.get(D.dataId).id;TD(F,P,o.shape.length,L,B,U,H,tt,f.length,ut),$=re({inputs:{x:D},backend:t,attrs:{shape:d}}),t.disposeData(D.dataId)}return $}var ND={kernelName:Hs,backendName:"wasm",setupFunc:aj,kernelFunc:ij};function uj(r){let{backend:t,inputs:e,attrs:n}=r,{data:o,dataSplits:s}=e,{separator:a,nGramWidths:u,leftPad:p,rightPad:i,padWidth:l,preserveShortSequences:c}=n,m=t.readSync(o.dataId),f=t.readSync(s.dataId),[d,g]=nl(m,f,a,u,p,i,l,c),h=t.makeOutput([d.length],"string"),x=t.dataIdMap.get(h.dataId);x.stringBytes=d;let v=t.makeOutput(s.shape,"int32");return t.typedArrayFromHeap(v).set(g),[h,v]}var _D={kernelName:zi,backendName:"wasm",kernelFunc:uj};function pj(r){let{backend:t,inputs:e,attrs:n}=r,{input:o,delimiter:s}=e,{skipEmpty:a}=n,u=t.readSync(o.dataId),p=t.readSync(s.dataId),[i,l,c]=ol(u,p[0],a),m=l.length,f=t.makeOutput([m,2],"int32");t.typedArrayFromHeap(f).set(i);let g=t.makeOutput([m],"string"),h=t.dataIdMap.get(g.dataId);h.stringBytes=l;let x=t.makeOutput([2],"int32");return t.typedArrayFromHeap(x).set(c),[f,g,x]}var kD={kernelName:Hi,backendName:"wasm",kernelFunc:pj};function lj(r){let{backend:t,inputs:e,attrs:n}=r,{input:o}=e,{numBuckets:s}=n,a=t.readSync(o.dataId),u=sl(a,s),p=t.makeOutput(o.shape,"int32");return t.typedArrayFromHeap(p).set(u),p}var ED={kernelName:qi,backendName:"wasm",kernelFunc:lj};var cj=!0,$D=wt(mo,cj);var AD;function mj(r){AD=r.wasm.cwrap(Vs,null,["number","number","number","number"])}function fj(r){let{backend:t,inputs:e,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=e,u=t.dataIdMap.get(a.dataId).id,p=u,i=a,{transposed:l,axes:c,originalAxes:m,inputWasTransposed:f}=Be(a,o,t),d=c;if(f){let C=t.dataIdMap.get(l.dataId).id;C!==u&&(i=l,p=C,d=T.getInnerMostAxes(d.length,i.shape.length))}T.assertAxesAreInnerMostDims("sum",d,i.shape.length);let[g,h]=T.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=t.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let C=t.dataIdMap.get(v.dataId).id;AD(p,x,Z[v.dtype],C)}if(f&&t.disposeData(l.dataId),s){let C=T.expandShapeToKeepDim(v.shape,m);v.shape=C}return v}var DD={kernelName:Vs,backendName:"wasm",setupFunc:mj,kernelFunc:fj};var RD=j(Ki);var FD=j(ji);var OD;function dj(r){OD=r.wasm.cwrap(Ls,null,["number","number","number","number","number","number","array","number","number","number"])}function hj(r){let{backend:t,inputs:e,attrs:n}=r,{tensor:o,indices:s,updates:a}=e,{}=n,u=t.makeOutput(o.shape,o.dtype);if(b.sizeFromShape(o.shape)===0)return u;let{sliceRank:p,numUpdates:i,sliceSize:l,strides:c,outputSize:m}=ko.calculateShapes(a,s,o.shape),d=t.dataIdMap.get(s.dataId).id,h=t.dataIdMap.get(a.dataId).id,v=t.dataIdMap.get(o.dataId).id,C=new Uint8Array(new Int32Array(c).buffer),_=t.dataIdMap.get(u.dataId).id;return OD(d,h,Z[a.dtype],p,i,l,C,m,_,v),u}var PD={kernelName:Ls,backendName:"wasm",setupFunc:dj,kernelFunc:hj};var MD;function gj(r){MD=r.wasm.cwrap(bn,null,["number","array","number","array","number","number"])}function xj(r){let{inputs:t,backend:e,attrs:n}=r,{x:o}=t,s=e.dataIdMap.get(o.dataId).id,{reps:a}=n,u=new Array(o.shape.length);for(let m=0;m<u.length;m++)u[m]=o.shape[m]*a[m];let p=new Uint8Array(new Int32Array(o.shape).buffer),i=new Uint8Array(new Int32Array(u).buffer),l=e.makeOutput(u,o.dtype),c=e.dataIdMap.get(l.dataId).id;return MD(s,p,o.shape.length,i,u.length,Z[l.dtype],c),l}var LD={kernelName:bn,backendName:"wasm",setupFunc:gj,kernelFunc:xj};var BD;function yj(r){BD=r.wasm.cwrap(qs,null,["number","array","number","number","number","bool","number","number"])}var bj=({inputs:r,backend:t,attrs:e})=>{let{x:n}=r,{k:o,sorted:s}=e,a=t.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),p=n.shape.slice();p[p.length-1]=o;let i=t.makeOutput(p,n.dtype),l=t.dataIdMap.get(i.dataId).id,c=t.makeOutput(p,"int32"),m=t.dataIdMap.get(c.dataId).id;return BD(a,u,n.shape.length,Z[n.dtype],o,s,l,m),[i,c]},GD={kernelName:qs,backendName:"wasm",setupFunc:yj,kernelFunc:bj};var VD;function wj(r){VD=r.wasm.cwrap(Ks,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function vj(r){let{backend:t,inputs:e,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:a,fillMode:u,fillValue:p,outputShape:i}=n,[l,c,m,f]=o.shape,[d,g]=i??[c,m],h=[l,d,g,f],x=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),v=new Uint8Array(new Int32Array(b.computeStrides(h)).buffer),C=t.makeOutput(h,o.dtype),_=t.dataIdMap.get(C.dataId).id,D=t.dataIdMap.get(o.dataId).id,P=t.dataIdMap.get(s.dataId).id,L=a==="nearest"?1:2,B;switch(u){case"constant":B=1;break;case"reflect":B=2;break;case"wrap":B=3;break;case"nearest":B=4;break;default:B=1;break}return VD(D,P,s.shape[0]>1,l,d,g,f,m,c,x,o.shape.length-1,v,h.length-1,L,B,p,_),C}var UD={kernelName:Ks,backendName:"wasm",setupFunc:wj,kernelFunc:vj};function Ij(r){let{inputs:t,attrs:e,backend:n}=r,{axis:o}=e,{x:s}=t,{outputValues:a,outputShape:u,indices:p}=il(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,a),n.makeOutput([p.length],"int32",void 0,p)]}var WD={kernelName:Xi,backendName:"wasm",kernelFunc:Ij};function Cj(r){let{inputs:t,backend:e,attrs:n}=r,{value:o}=t,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o.shape[s],u=o.shape.length,p=new Array(u-1),i=0;for(let f=0;f<u;f++)f!==s&&(p[i++]=o.shape[f]);let l=new Array(a),c=new Array(u).fill(0),m=o.shape.slice();m[s]=1;for(let f=0;f<l.length;f++)c[s]=f,l[f]=Dr({inputs:{x:o},attrs:{begin:c,size:m},backend:e});return l.map(({dataId:f,dtype:d})=>({dataId:f,dtype:d,shape:p}))}var zD={kernelName:Yi,backendName:"wasm",kernelFunc:Cj};function Sj(r){let{inputs:{x:t},backend:e}=r,n=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(n).fill(0),n}var HD={kernelName:Qi,backendName:"wasm",kernelFunc:Sj};var Tj=[$E,AE,DE,RE,FE,PE,VE,WE,zE,HE,qE,KE,jE,XE,YE,ZE,o2,t2,r2,i2,p2,c2,m2,f2,d2,h2,x2,y2,w2,I2,S2,N2,k2,E2,$2,D2,F2,P2,L2,G2,U2,z2,q2,j2,Y2,Q2,J2,t$,e$,r$,n$,o$,s$,i$,u$,p$,c$,f$,h$,x$,b$,w$,v$,ME,I$,C$,S$,N$,_$,k$,$$,D$,A$,R$,F$,O$,P$,L$,G$,U$,W$,H$,K$,X$,Q$,J$,eA,nA,oA,aA,lA,cA,mA,fA,hA,xA,bA,wA,IA,CA,SA,oh,NA,kA,$A,AA,DA,RA,FA,OA,s2,MA,BA,VA,WA,HA,KA,jA,XA,QA,JA,eD,rD,oD,sD,aD,iD,u2,uA,uD,pD,cD,fD,hD,gD,yD,bD,wD,vD,ID,SD,ND,_D,kD,ED,$D,DD,RD,FD,PD,LD,GD,UD,BE,WD,zD,HD];for(let r of Tj)_c(r);var Lw=A();Lw.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});Lw.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(Lw.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var qw=wp(XD()),eR=wp(QD()),Kw=wp(ZD());var JD=qw.default||qw,Nj=Kw.default||Kw,gl=class extends hn{constructor(t){super(),this.wasm=t,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount($j),Aj=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new qo(this,kr())}write(t,e,n){let o={id:this.dataIdNextNumber++};return this.move(o,t,e,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(t){let e=b.now();return t(),{kernelMs:b.now()-e}}move(t,e,n,o,s){let a=this.dataIdNextNumber++;if(o==="string"){let l=e;this.dataIdMap.set(t,{id:a,stringBytes:l,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=b.sizeFromShape(n),p=u*b.bytesPerElement(o),i=this.wasm._malloc(p)>>>0;this.dataIdMap.set(t,{id:a,memoryOffset:i,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(a,u,i),e!=null&&this.wasm.HEAPU8.set(new Uint8Array(e.buffer,e.byteOffset,p),i)}async read(t){return this.readSync(t)}readSync(t,e,n){let{memoryOffset:o,dtype:s,shape:a,stringBytes:u}=this.dataIdMap.get(t);if(s==="string")return(e==null||e===0)&&(n==null||n>=u.length)?u:u.slice(e,n);e=e||0,n=n||b.sizeFromShape(a);let p=b.bytesPerElement(s),i=this.wasm.HEAPU8.slice(o+e*p,o+n*p);return kj(i.buffer,s)}disposeData(t,e=!1){if(this.dataIdMap.has(t)){let n=this.dataIdMap.get(t);if(n.refCount--,!e&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(t)}return!0}refCount(t){return this.dataIdMap.has(t)?this.dataIdMap.get(t).refCount:0}incRef(t){let e=this.dataIdMap.get(t);e!=null&&e.refCount++}floatPrecision(){return 32}getMemoryOffset(t){return this.dataIdMap.get(t).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(t,e,n,o){let s;if(n==null)s=this.write(o??null,t,e);else{let a=this.dataIdNextNumber++;s={id:a},this.dataIdMap.set(s,{id:a,memoryOffset:n,shape:t,dtype:e,refCount:1});let u=b.sizeFromShape(t);this.wasm.tfjs.registerTensor(a,u,n)}return{dataId:s,shape:t,dtype:e}}typedArrayFromHeap({shape:t,dtype:e,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),a=b.sizeFromShape(t);switch(e){case"float32":return new Float32Array(o,s,a);case"int32":return new Int32Array(o,s,a);case"bool":return new Uint8Array(o,s,a);default:throw new Error(`Unknown dtype ${e}`)}}};function _j(r){return(t,e)=>(b.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||t.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,t).then(s=>{e(s.instance,s.module)})})}),{})}function tR(r,t,e){if(Hw!=null)return Hw;let n="tfjs-backend-wasm.wasm";return r&&t?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),hl!=null&&hl[n]!=null?hl[n]:e+n}async function rR(){let[r,t]=await Promise.all([A().getAsync("WASM_HAS_SIMD_SUPPORT"),A().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((e,n)=>{let o={};o.locateFile=(u,p)=>{if(u.endsWith(".worker.js")){let i=eR.wasmWorkerContents.replace(/\n/g,"\\n"),l=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(l)}return u.endsWith(".wasm")?tR(r,t,dl??p):p+u},nR&&(o.instantiateWasm=_j(tR(r,t,dl??"")));let s=!1;o.onAbort=()=>{if(s||ph)return;ph=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;t&&r&&Hw==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+JD.toString()],{type:"text/javascript"}),a=JD(o)):a=Nj(o),a.then(u=>{s=!0,ph=!1;let p=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",p,["number"]),dispose:u.cwrap("dispose",p,[])},e({wasm:u})}).catch(n)})}function kj(r,t){switch(t){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${t}`)}}var Ej=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Hw=null,dl=null,hl={},ph=!1,nR=!1;function oR(r,t=!1){if(ph)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")dl=r;else{hl=r;let e=Ej.filter(n=>hl[n]==null);if(e.length>0)throw new Error(`There were no entries found for the following binaries: ${e.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}nR=t}var $j=-1,Aj=-1;var Dj=2;jm("wasm",async()=>{let{wasm:r}=await rR();return new gl(r)},Dj);var Rj=A();Rj.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var Je;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(Je||(Je={}));var sR;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(sR||(sR={}));var Oj={};function lh(r){return Oj[r]}function y(r,t,e,n,o){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let u=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?u+1:s.inputIndexEnd,i=u<0?t.inputNames.length+u:u;if(s.type==="tensor")return ne(t.inputNames[i],e,n,o);if(s.type==="tensors"){let m=t.inputs.slice(u,p);return t.inputNames.slice(u,p).filter((d,g)=>{var h;return((h=m[g])===null||h===void 0?void 0:h.op)!=="NoOp"}).map(d=>ne(d,e,n,o))}let l=ne(t.inputNames[i],e,n,o),c=l.dataSync();return s.type==="number"?c[0]:b.toNestedArray(l.shape,c)}let a=t.attrParams[r];return a&&a.value}function ne(r,t,e,n){let[o,s]=Ge(r,e);if(n!=null){let u=n.getHashTableHandleByName(o);if(u!=null)return u}let a=e.currentContextIds.find(u=>!!t[ch(o,u)]);return a!==void 0?t[ch(o,a)][s]:void 0}function jw(r,t,e){return t[ch(r,e.currentContextId)]}function Ur(r,t){let[e,n,o]=Ge(r,t);return[ch(e,t&&t.currentContextId),n,o]}function ch(r,t){return t?`${r}-${t}`:r}function Ge(r,t){if(r==="")return["",0,void 0];let e=t!=null&&t.parseNodeNameCache!=null;if(e){let s=t.parseNodeNameCache.get(r);if(s!=null)return s}let n=r.split(":"),o;if(n.length===1)o=[r,0,void 0];else{let s=n[0],a=n.length===3?n[1]:void 0,u=Number(n[n.length-1]);o=[s,u,a]}return e&&t.parseNodeNameCache.set(r,o),o}function xl(r,t,e){let n=y("pad",r,t,e);if(n==="explicit"){n=y("explicitPaddings",r,t,e);let o=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)o[s][0]=n[s*2],o[s][1]=n[s*2+1];return o}return n}function Wr(r){return r.kept?r:or(r)}var Xw={};At(Xw,{json:()=>Pj});var Pj=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Yw={};At(Yw,{json:()=>Mj});var Mj=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Qw={};At(Qw,{json:()=>Lj});var Lj=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Zw={};At(Zw,{json:()=>Bj});var Bj=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var Jw={};At(Jw,{json:()=>Gj});var Gj=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var tv={};At(tv,{json:()=>Vj});var Vj=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var ev={};At(ev,{json:()=>Uj});var Uj=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var rv={};At(rv,{json:()=>Wj});var Wj=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var nv={};At(nv,{json:()=>zj});var zj=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var ov={};At(ov,{json:()=>Hj});var Hj=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var sv={};At(sv,{json:()=>qj});var qj=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var av={};At(av,{json:()=>Kj});var Kj=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var iv={};At(iv,{json:()=>jj});var jj=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var uv={};At(uv,{json:()=>Xj});var Xj=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var pv={};At(pv,{json:()=>Yj});var Yj=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var lv={};At(lv,{json:()=>Qj});var Qj=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var cv={};At(cv,{json:()=>Zj});var Zj=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var mv={};At(mv,{json:()=>Jj});var Jj=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var fv={};At(fv,{json:()=>tX});var tX=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var yl=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[Xw,Yw,Qw,Zw,Jw,tv,ev,rv,nv,ov,sv,av,iv,uv,pv,lv,cv,mv,fv],e=[].concat(...t.map(n=>n.json));this.opMappers=e.reduce((n,o)=>(n[o.tfOpName]=o,n),{})}transformGraph(t,e={}){let n=t.node,o=[],s=[],a=[],u=n.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?o.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),p=[],i=[],l={},c={};e!=null&&(l=this.mapSignatureEntries(e.inputs),c=this.mapSignatureEntries(e.outputs));let m=Object.keys(u);m.forEach(g=>{let h=u[g];h.inputNames.forEach((x,v)=>{let[C,,_]=Ur(x),$=u[C];if($.outputs!=null){let D=$.outputs.indexOf(_);if(D!==-1){let F=`${C}:${D}`;h.inputNames[v]=F}}h.inputs.push($),$.children.push(h)})}),Object.keys(c).length===0?m.forEach(g=>{let h=u[g];h.children.length===0&&i.push(h)}):Object.keys(c).forEach(g=>{let[h]=Ur(g),x=u[h];x!=null&&(x.signatureKey=c[g],i.push(x))}),Object.keys(l).length>0?Object.keys(l).forEach(g=>{let[h]=Ur(g),x=u[h];x&&(x.signatureKey=l[g],p.push(x))}):p=o;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:u,inputs:p,outputs:i,weights:s,placeholders:o,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,n)=>(e[t[n].name]=n,e),{})}mapNode(t){let e=lh(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let n={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(o=>o.startsWith("^")?o.slice(1):o),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(n.inputParams=e.inputs.reduce((o,s)=>(o[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},o),{})),e.attrs!=null&&(n.attrParams=e.attrs.reduce((o,s)=>{let a=s.type,u;switch(s.type){case"string":u=mh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=mh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":u=bh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=bh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":u=dh(t.attr,s.tfName,s.defaultValue||0),u===void 0&&s.tfDeprecatedName&&(u=dh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":u=yh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=yh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":u=fh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=fh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":u=vh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=vh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":u=xh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=xh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":u=wh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=wh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":u=hh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=hh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":u=gh(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=gh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":u=aR(t.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=aR(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return o[s.name]={value:u,type:a},o},{})),n}mapFunction(t){let e=t.nodeDef,n=[],o=[],s={};e!=null&&(s=e.reduce((c,m)=>(c[m.name]=this.mapNode(m),m.op==="Const"&&o.push(c[m.name]),c),{}));let a=[],u=[];t.signature.inputArg.forEach(c=>{let[m]=Ur(c.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:dv(c.type),type:"dtype"}},children:[]};f.signatureKey=c.name,a.push(f),s[m]=f}),Object.keys(s).forEach(c=>{let m=s[c];m.inputNames.forEach((f,d)=>{let[g,,h]=Ur(f),x=s[g];if(x.outputs!=null){let v=x.outputs.indexOf(h);if(v!==-1){let C=`${g}:${v}`;m.inputNames[d]=C}}m.inputs.push(x),x.children.push(m)})});let i=t.ret;t.signature.outputArg.forEach(c=>{let[m,f]=Ur(i[c.name]),d=s[m];d!=null&&(d.defaultOutput=f,u.push(d))});let l=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:u,weights:o,placeholders:n,signature:l}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,n)=>(e[n.name]=this.mapArgToTensorInfo(n),e),{}),outputs:t.signature.outputArg.reduce((e,n)=>(e[n.name]=this.mapArgToTensorInfo(n,t.ret),e),{})}}mapArgToTensorInfo(t,e){let n=t.name;return e!=null&&(n=e[n]),{name:n,dtype:t.type}}};function eX(r){let t=A().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function iR(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):eX(r);return t?e:e.toLowerCase()}function mh(r,t,e,n=!1){let o=r[t];return o!=null?iR(o.s,n):e}function fh(r,t,e){let n=r[t];return n?n.b:e}function dh(r,t,e){let n=r[t]||{},o=n.i!=null?n.i:n.f!=null?n.f:e;return typeof o=="number"?o:parseInt(o,10)}function dv(r){switch(typeof r=="string"&&(r=Je[r]),r){case Je.DT_FLOAT:case Je.DT_HALF:return"float32";case Je.DT_INT32:case Je.DT_INT64:case Je.DT_INT8:case Je.DT_UINT8:return"int32";case Je.DT_BOOL:return"bool";case Je.DT_DOUBLE:return"float32";case Je.DT_STRING:return"string";case Je.DT_COMPLEX64:case Je.DT_COMPLEX128:return"complex64";default:return null}}function aR(r,t,e){let n=r[t];return n&&n.func?n.func.name:e}function hh(r,t,e){let n=r[t];return n&&n.type?dv(n.type):e}function gh(r,t,e){let n=r[t];return n&&n.list&&n.list.type?n.list.type.map(o=>dv(o)):e}function uR(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function xh(r,t,e){let n=r[t];return n&&n.shape?uR(n.shape):e}function yh(r,t,e){let n=r[t];return n?((n.list.f&&n.list.f.length?n.list.f:n.list.i)||[]).map(o=>typeof o=="number"?o:parseInt(o,10)):e}function bh(r,t,e,n=!1){let o=r[t];return o&&o.list&&o.list.s?o.list.s.map(s=>iR(s,n)):e}function wh(r,t,e){let n=r[t];return n&&n.list&&n.list.shape?n.list.shape.map(o=>uR(o)):e}function vh(r,t,e){let n=r[t];return n&&n.list&&n.list.b?n.list.b:e}var Ih=class{constructor(t,e,n){this.node=t,this.tensorMap=e,this.context=n,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(o=>this.getInput(o)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((o,s)=>(o[s]=this.getAttr(s),o),{}))}getInput(t){return ne(t,this.tensorMap,this.context)}getAttr(t,e){let n=this.node.rawAttrs[t];if(n.tensor!=null)return ne(t,this.tensorMap,this.context);if(n.i!=null||n.f!=null)return dh(this.node.rawAttrs,t,e);if(n.s!=null)return mh(this.node.rawAttrs,t,e);if(n.b!=null)return fh(this.node.rawAttrs,t,e);if(n.shape!=null)return xh(this.node.rawAttrs,t,e);if(n.type!=null)return hh(this.node.rawAttrs,t,e);if(n.list!=null){if(n.list.i!=null||n.list.f!=null)return yh(this.node.rawAttrs,t,e);if(n.list.s!=null)return bh(this.node.rawAttrs,t,e);if(n.list.shape!=null)return wh(this.node.rawAttrs,t,e);if(n.list.b!=null)return vh(this.node.rawAttrs,t,e);if(n.list.type!=null)return gh(this.node.rawAttrs,t,e)}return e}};var Tt={};At(Tt,{OP_SCOPE_SUFFIX:()=>Ly,abs:()=>ue,acos:()=>Mc,acosh:()=>Lc,add:()=>Y,addN:()=>cI,all:()=>Bc,any:()=>Gc,argMax:()=>Vc,argMin:()=>Uc,asin:()=>Wc,asinh:()=>zc,atan:()=>Hc,atan2:()=>qc,atanh:()=>Kc,avgPool:()=>su,avgPool3d:()=>dI,basicLSTMCell:()=>hI,batchNorm:()=>Xr,batchNorm2d:()=>xI,batchNorm3d:()=>yI,batchNorm4d:()=>bI,batchToSpaceND:()=>au,bincount:()=>jc,bitwiseAnd:()=>wI,booleanMaskAsync:()=>XL,broadcastArgs:()=>vI,broadcastTo:()=>Yr,buffer:()=>xt,cast:()=>st,ceil:()=>Xc,clipByValue:()=>Yc,clone:()=>or,complex:()=>Ue,concat:()=>Ot,concat1d:()=>II,concat2d:()=>CI,concat3d:()=>SI,concat4d:()=>TI,conv1d:()=>Qc,conv2d:()=>Zr,conv2dTranspose:()=>Jc,conv3d:()=>NI,conv3dTranspose:()=>kI,cos:()=>tm,cosh:()=>em,cosineWindow:()=>Gp,cumprod:()=>rm,cumsum:()=>nm,denseBincount:()=>EI,depthToSpace:()=>om,depthwiseConv2d:()=>bo,diag:()=>$I,dilation2d:()=>sm,div:()=>bt,divNoNan:()=>im,dot:()=>um,dropout:()=>p3,einsum:()=>wo,elu:()=>pu,enclosingPowerOfTwo:()=>Zy,ensureShape:()=>DI,equal:()=>uu,erf:()=>pm,euclideanNorm:()=>lm,exp:()=>sr,expandDims:()=>gr,expm1:()=>cm,eye:()=>mm,fft:()=>So,fill:()=>Qr,floor:()=>lu,floorDiv:()=>iu,fused:()=>Jy,gather:()=>cu,gatherND:()=>i3,greater:()=>Tn,greaterEqual:()=>mu,ifft:()=>$n,imag:()=>vo,image:()=>kS,inTopKAsync:()=>c3,irfft:()=>_u,isFinite:()=>fm,isInf:()=>dm,isNaN:()=>hm,leakyRelu:()=>fu,less:()=>ia,lessEqual:()=>Io,linalg:()=>fB,linspace:()=>OI,localResponseNormalization:()=>gm,log:()=>Pr,log1p:()=>du,logSigmoid:()=>xm,logSoftmax:()=>ym,logSumExp:()=>gu,logicalAnd:()=>Nn,logicalNot:()=>xu,logicalOr:()=>yu,logicalXor:()=>bm,losses:()=>dB,lowerBound:()=>PI,matMul:()=>It,max:()=>Tr,maxPool:()=>bu,maxPool3d:()=>MI,maxPoolWithArgmax:()=>LI,maximum:()=>wu,mean:()=>_n,meshgrid:()=>BI,min:()=>aa,minimum:()=>kn,mirrorPad:()=>vm,mod:()=>Im,moments:()=>GI,movingAverage:()=>t3,mul:()=>V,multiRNNCell:()=>VI,multinomial:()=>UI,neg:()=>me,norm:()=>Sn,notEqual:()=>vu,oneHot:()=>ua,ones:()=>tn,onesLike:()=>Cm,op:()=>I,outerProduct:()=>WI,pad:()=>_r,pad1d:()=>zI,pad2d:()=>HI,pad3d:()=>qI,pad4d:()=>KI,pool:()=>Sm,pow:()=>Or,prelu:()=>Cu,print:()=>Tm,prod:()=>Nm,raggedGather:()=>jI,raggedRange:()=>XI,raggedTensorToTensor:()=>YI,rand:()=>QI,randomGamma:()=>hC,randomNormal:()=>Am,randomStandardNormal:()=>gC,randomUniform:()=>Su,randomUniformInt:()=>xC,range:()=>Co,real:()=>En,reciprocal:()=>Dm,relu:()=>en,relu6:()=>Tu,reshape:()=>R,reverse:()=>ze,reverse1d:()=>yC,reverse2d:()=>bC,reverse3d:()=>wC,reverse4d:()=>vC,rfft:()=>To,round:()=>Nu,rsqrt:()=>Rm,scalar:()=>rt,scatterND:()=>r3,searchSorted:()=>Bp,selu:()=>Fm,separableConv2d:()=>Om,setdiff1dAsync:()=>IC,sigmoid:()=>Cr,sign:()=>Pm,signal:()=>mB,sin:()=>Mm,sinh:()=>Lm,slice:()=>yt,slice1d:()=>CC,slice2d:()=>SC,slice3d:()=>TC,slice4d:()=>NC,softmax:()=>Bm,softplus:()=>hu,spaceToBatchND:()=>Iu,sparse:()=>hB,sparseToDense:()=>s3,spectral:()=>cB,split:()=>Mr,sqrt:()=>Ae,square:()=>pe,squaredDifference:()=>ku,squeeze:()=>No,stack:()=>we,step:()=>Eu,stridedSlice:()=>Gm,string:()=>gB,sub:()=>et,sum:()=>St,tan:()=>Vm,tanh:()=>sa,tensor:()=>ve,tensor1d:()=>ge,tensor2d:()=>_o,tensor3d:()=>Um,tensor4d:()=>_C,tensor5d:()=>kC,tensor6d:()=>EC,tensorScatterUpdate:()=>AC,tile:()=>Jr,topk:()=>Wm,transpose:()=>Eo,truncatedNormal:()=>DC,unique:()=>zm,unsortedSegmentSum:()=>Hm,unstack:()=>He,upperBound:()=>RC,variable:()=>FC,where:()=>We,whereAsync:()=>Km,zeros:()=>Nr,zerosLike:()=>ee});var pR=(r,t,e,n=Tt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[n.add(y("a",r,t,e),y("b",r,t,e))];case"AddN":return[n.addN(y("tensors",r,t,e))];case"FloorMod":case"Mod":return[n.mod(y("a",r,t,e),y("b",r,t,e))];case"Mul":return[n.mul(y("a",r,t,e),y("b",r,t,e))];case"RealDiv":case"Div":return[n.div(y("a",r,t,e),y("b",r,t,e))];case"DivNoNan":return[n.divNoNan(y("a",r,t,e),y("b",r,t,e))];case"FloorDiv":return[n.floorDiv(y("a",r,t,e),y("b",r,t,e))];case"Sub":return[n.sub(y("a",r,t,e),y("b",r,t,e))];case"Minimum":return[n.minimum(y("a",r,t,e),y("b",r,t,e))];case"Maximum":return[n.maximum(y("a",r,t,e),y("b",r,t,e))];case"Pow":return[n.pow(y("a",r,t,e),y("b",r,t,e))];case"SquaredDifference":return[n.squaredDifference(y("a",r,t,e),y("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var lR=(r,t,e,n=Tt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[n.abs(y("x",r,t,e))];case"Acos":return[n.acos(y("x",r,t,e))];case"Acosh":return[n.acosh(y("x",r,t,e))];case"Asin":return[n.asin(y("x",r,t,e))];case"Asinh":return[n.asinh(y("x",r,t,e))];case"Atan":return[n.atan(y("x",r,t,e))];case"Atan2":return[n.atan2(y("x",r,t,e),y("y",r,t,e))];case"Atanh":return[n.atanh(y("x",r,t,e))];case"Ceil":return[n.ceil(y("x",r,t,e))];case"Complex":return[n.complex(y("real",r,t,e),y("imag",r,t,e))];case"Cos":return[n.cos(y("x",r,t,e))];case"Cosh":return[n.cosh(y("x",r,t,e))];case"Elu":return[n.elu(y("x",r,t,e))];case"Erf":return[n.erf(y("x",r,t,e))];case"Exp":return[n.exp(y("x",r,t,e))];case"Expm1":return[n.expm1(y("x",r,t,e))];case"Floor":return[n.floor(y("x",r,t,e))];case"Log":return[n.log(y("x",r,t,e))];case"Log1p":return[n.log1p(y("x",r,t,e))];case"Imag":return[n.imag(y("x",r,t,e))];case"Neg":return[n.neg(y("x",r,t,e))];case"Reciprocal":return[n.reciprocal(y("x",r,t,e))];case"Real":return[n.real(y("x",r,t,e))];case"Relu":return[n.relu(y("x",r,t,e))];case"Round":return[n.round(y("x",r,t,e))];case"Selu":return[n.selu(y("x",r,t,e))];case"Sigmoid":return[n.sigmoid(y("x",r,t,e))];case"Sin":return[n.sin(y("x",r,t,e))];case"Sign":return[n.sign(y("x",r,t,e))];case"Sinh":return[n.sinh(y("x",r,t,e))];case"Softplus":return[n.softplus(y("x",r,t,e))];case"Sqrt":return[n.sqrt(y("x",r,t,e))];case"Square":return[n.square(y("x",r,t,e))];case"Tanh":return[n.tanh(y("x",r,t,e))];case"Tan":return[n.tan(y("x",r,t,e))];case"ClipByValue":return[n.clipByValue(y("x",r,t,e),y("clipValueMin",r,t,e),y("clipValueMax",r,t,e))];case"Relu6":return[n.relu6(y("x",r,t,e))];case"Rsqrt":return[n.rsqrt(ne(r.inputNames[0],t,e))];case"LeakyRelu":return[n.leakyRelu(y("x",r,t,e),y("alpha",r,t,e))];case"Prelu":return[n.prelu(y("x",r,t,e),y("alpha",r,t,e))];case"IsNan":return[n.isNaN(ne(r.inputNames[0],t,e))];case"IsInf":return[n.isInf(ne(r.inputNames[0],t,e))];case"IsFinite":return[n.isFinite(ne(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function lr(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){b.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let n=0;n<r.length;n++){let o=r[n],s=t[n];b.assert(o<0||s<0||o===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function cR(r){return!(typeof r=="number"||r.some(t=>t<0))}function up(r,t,e){let n=Ch(r,e),o=!cR(n);if(o&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${n}`);if(o&&t.forEach(s=>{n=Ch(s.shape,n)}),!cR(n))throw new Error(`Non-fully-defined elementShape: ${n}`);return n}function Ch(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let n=0;n<r.length;++n){let o=r[n],s=t[n];if(o>=0&&s>=0&&o!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[n]=o>=0?o:s}return e}var Sh=class{constructor(t,e,n,o,s,a,u){this.name=t,this.dtype=e,this.maxSize=n,this.elementShape=o,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=rt(0),qe(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let n=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),lr(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),n.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(n.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);n.tensor=e,qe(e),n.written=!0,this.tensors[t]=n}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((n,o)=>this.write(n,e[o]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let o=0;o<this.size();o++)t.push(o)}if(t.length===0)return ve([],[0].concat(this.elementShape));let n=this.readMany(t);return lr(this.elementShape,n[0].shape,"TensorArray shape mismatch: "),we(n,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return ve([],[0].concat(this.elementShape));let e=[];for(let o=0;o<this.size();o++)e.push(o);let n=this.readMany(e);return lr(this.elementShape,n[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${n[0].shape})`),Ot(n,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let n=Math.max(...t);if(!this.dynamicSize&&n>=this.maxSize)throw new Error(`Max index must be < array size (${n}  vs. ${this.maxSize})`);this.writeMany(t,He(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let n=0,o=t.map(p=>(n+=p,n));if(n!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=n===0?0:e.size/n,a=[];pt(()=>{e=R(e,[1,n,s]);for(let p=0;p<t.length;++p){let l=[0,p===0?0:o[p-1],0],c=[1,t[p],s];a[p]=R(yt(e,l,c),this.elementShape)}return a});let u=[];for(let p=0;p<t.length;p++)u[p]=p;this.writeMany(u,a)}};var pp=class r{get id(){return this.idTensor.id}constructor(t,e,n,o=-1){this.tensors=t,this.elementShape=e,this.elementDtype=n,t?.forEach(s=>{if(n!==s.dtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${s.dtype}`);lr(e,s.shape,"TensorList shape mismatch: "),qe(s)}),this.idTensor=rt(0),this.maxNumElements=o,qe(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,n=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(n!==-1&&this.tensors.length!==n)throw new Error(`Operation expected a list with ${n} elements but got a list with ${this.tensors.length} elements.`);lr(t,this.elementShape,"TensorList shape mismatch: ");let o=up(this.elementShape,this.tensors,t);return pt(()=>{let s=this.tensors.map(a=>R(a,o));return we(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let n=up(this.elementShape,this.tensors,t),o=this.tensors.pop();return o.kept=!1,lr(o.shape,t,"TensorList shape mismatch: "),R(o,n)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(lr(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");qe(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let n=0;n<Math.min(this.tensors.length,t);++n)e.tensors[n]=this.tensors[n];return e}getItem(t,e,n){if(n!==this.elementDtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);lr(this.tensors[t].shape,e,"TensorList shape mismatch: ");let o=up(this.elementShape,this.tensors,e);return R(this.tensors[t],o)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);lr(this.elementShape,e.shape,"TensorList shape mismatch: "),qe(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,n){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);lr(this.elementShape,n,"TensorList shape mismatch: "),t=t.slice(0,this.size());let o=up(this.elementShape,this.tensors,n);return t.length===0?ve([],[0].concat(o)):pt(()=>{let s=t.map(a=>R(this.tensors[a],o));return we(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);lr(this.elementShape,e,"TensorList shape mismatch: ");let n=up(this.elementShape,this.tensors,e);return this.size()===0?ve([],[0].concat(n)):pt(()=>{let o=this.tensors.map(s=>R(s,n));return Ot(o,0)})}};function mR(r,t,e){let n=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let o=r.shape.slice(1);lr(o,t,"TensorList shape mismatch: ");let s=He(r);return new pp(s,t,n)}function fR(r,t,e,n){return new pp([],r,t,n)}function dR(r,t,e,n){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let o=Math.max(...t);if(n!=null&&n!==-1&&o>=n)throw new Error(`Max index must be < array size (${o}  vs. ${n})`);let s=new pp([],e,r.dtype,n),a=He(r,0);return t.forEach((u,p)=>{s.setItem(u,a[p])}),s}function hR(r,t,e){let n=0,o=t.map(l=>(n+=l,n));if(n!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Ch(s,e),u=n===0?0:r.size/n,p=pt(()=>{let l=[];r=R(r,[1,n,u]);for(let c=0;c<t.length;++c){let f=[0,c===0?0:o[c-1],0],d=[1,t[c],u];l[c]=R(yt(r,f,d),a)}return r.dispose(),l}),i=new pp([],e,r.dtype,t.length);for(let l=0;l<p.length;l++)i.setItem(l,p[l]);return i}var gR=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let n=y("thenBranch",r,t,e),o=y("elseBranch",r,t,e),s=y("cond",r,t,e),a=y("args",r,t,e);return(await s.data())[0]?e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let n=y("body",r,t,e),o=y("cond",r,t,e),s=y("args",r,t,e),a=await e.functionMap[o].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),u=s.map(l=>l.id),p=await a[0].data();a.forEach(l=>{!l.kept&&u.indexOf(l.id)===-1&&l.dispose()});let i=s;for(;p[0];){let l=i;i=await e.functionMap[n].executeFunctionAsync(i,e.tensorArrayMap,e.tensorListMap);let c=i.map(f=>f.id);l.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[o].executeFunctionAsync(i,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()})}return i}case"LoopCond":{let n=y("pred",r,t,e);return[Wr(n)]}case"Switch":{let n=y("pred",r,t,e),o=y("data",r,t,e);return o.kept||(o=Wr(o)),(await n.data())[0]?[void 0,o]:[o,void 0]}case"Merge":{let n=r.inputNames.find(o=>ne(o,t,e)!==void 0);if(n){let o=ne(n,t,e);return[Wr(o)]}return}case"Enter":{let n=y("frameName",r,t,e),o=y("tensor",r,t,e);return e.enterFrame(n),[Wr(o)]}case"Exit":{let n=y("tensor",r,t,e);return e.exitFrame(),[Wr(n)]}case"NextIteration":{let n=y("tensor",r,t,e);return e.nextIteration(),[Wr(n)]}case"TensorArrayV3":{let n=y("size",r,t,e),o=y("dtype",r,t,e),s=y("elementShape",r,t,e),a=y("dynamicSize",r,t,e),u=y("clearAfterRead",r,t,e),p=y("identicalElementShapes",r,t,e),i=y("name",r,t,e),l=new Sh(i,o,n,s,p,a,u);return e.addTensorArray(l),[l.idTensor,rt(1)]}case"TensorArrayWriteV3":{let n=y("tensorArrayId",r,t,e),o=y("index",r,t,e),s=y("tensor",r,t,e),a=e.getTensorArray(n.id);return a.write(o,s),[a.idTensor]}case"TensorArrayReadV3":{let n=y("tensorArrayId",r,t,e),o=y("index",r,t,e);return[e.getTensorArray(n.id).read(o)]}case"TensorArrayGatherV3":{let n=y("tensorArrayId",r,t,e),o=y("indices",r,t,e),s=y("dtype",r,t,e);return[e.getTensorArray(n.id).gather(o,s)]}case"TensorArrayScatterV3":{let n=y("tensorArrayId",r,t,e),o=y("indices",r,t,e),s=y("tensor",r,t,e),a=e.getTensorArray(n.id);return a.scatter(o,s),[a.idTensor]}case"TensorArrayConcatV3":{let n=y("tensorArrayId",r,t,e),o=e.getTensorArray(n.id),s=y("dtype",r,t,e);return[o.concat(s)]}case"TensorArraySplitV3":{let n=y("tensorArrayId",r,t,e),o=y("tensor",r,t,e),s=y("lengths",r,t,e),a=e.getTensorArray(n.id);return a.split(s,o),[a.idTensor]}case"TensorArraySizeV3":{let n=y("tensorArrayId",r,t,e),o=e.getTensorArray(n.id);return[rt(o.size(),"int32")]}case"TensorArrayCloseV3":{let n=y("tensorArrayId",r,t,e),o=e.getTensorArray(n.id);return o.clearAndClose(),[o.idTensor]}case"TensorListSetItem":{let n=y("tensorListId",r,t,e),o=y("index",r,t,e),s=y("tensor",r,t,e),a=e.getTensorList(n.id);return a.setItem(o,s),[a.idTensor]}case"TensorListGetItem":{let n=y("tensorListId",r,t,e),o=y("index",r,t,e),s=y("elementShape",r,t,e),a=y("elementDType",r,t,e);return[e.getTensorList(n.id).getItem(o,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let n=y("indices",r,t,e),o=y("tensor",r,t,e),s=y("elementShape",r,t,e),a=y("numElements",r,t,e),u=dR(o,n,s,a);return e.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let n=y("elementShape",r,t,e),o=y("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=y(s,r,t,e),u=r.op==="TensorListReserve"?-1:a,p=fR(n,o,a,u);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let n=y("tensorListId",r,t,e),o=y("indices",r,t,e),s=y("elementShape",r,t,e),a=y("elementDType",r,t,e);return[e.getTensorList(n.id).gather(o,a,s)]}case"TensorListStack":{let n=y("tensorListId",r,t,e),o=y("elementShape",r,t,e),s=y("elementDType",r,t,e),a=y("numElements",r,t,e);return[e.getTensorList(n.id).stack(o,s,a)]}case"TensorListFromTensor":{let n=y("tensor",r,t,e),o=y("elementShape",r,t,e),s=y("elementDType",r,t,e),a=mR(n,o,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let n=y("tensorListId",r,t,e),o=e.getTensorList(n.id),s=y("dtype",r,t,e),a=y("elementShape",r,t,e);return[o.concat(s,a)]}case"TensorListPushBack":{let n=y("tensorListId",r,t,e),o=y("tensor",r,t,e),s=e.getTensorList(n.id);return s.pushBack(o),[s.idTensor]}case"TensorListPopBack":{let n=y("tensorListId",r,t,e),o=y("elementShape",r,t,e),s=y("elementDType",r,t,e);return[e.getTensorList(n.id).popBack(o,s)]}case"TensorListSplit":{let n=y("tensor",r,t,e),o=y("elementShape",r,t,e),s=y("lengths",r,t,e),a=hR(n,s,o);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let n=y("tensorListId",r,t,e),o=e.getTensorList(n.id);return[rt(o.size(),"int32")]}case"TensorListResize":{let n=y("tensorListId",r,t,e),o=y("size",r,t,e),a=e.getTensorList(n.id).resize(o);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function xR(r,t,e){let[n,o]=y("fusedOps",r,t,e),s=n==="biasadd",a=!s,u=o==="prelu",p=n==="fusedbatchnorm",i=y("numArgs",r,t,e);if(s){if(u&&i!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&s&&i!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let l=y("strides",r,t,e),c=xl(r,t,e),m=y("dataFormat",r,t,e).toUpperCase(),f=y("dilations",r,t,e),[d,g]=y("args",r,t,e);a&&(g=d,d=void 0);let h=y("leakyreluAlpha",r,t,e);return{stride:l,pad:c,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:o,leakyreluAlpha:h}}var yR=(r,t,e,n=Tt)=>{switch(r.op){case"Conv1D":{let o=y("stride",r,t,e),s=y("pad",r,t,e),a=y("dataFormat",r,t,e).toUpperCase(),u=y("dilation",r,t,e);return[n.conv1d(y("x",r,t,e),y("filter",r,t,e),o,s,a,u)]}case"Conv2D":{let o=y("strides",r,t,e),s=xl(r,t,e),a=y("dataFormat",r,t,e).toUpperCase(),u=y("dilations",r,t,e);return[n.conv2d(y("x",r,t,e),y("filter",r,t,e),[o[1],o[2]],s,a,[u[1],u[2]])]}case"_FusedConv2D":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:p,preluArg:i,activationFunc:l,leakyreluAlpha:c}=xR(r,t,e);return[n.fused.conv2d({x:y("x",r,t,e),filter:y("filter",r,t,e),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:p,activation:l,preluActivationWeights:i,leakyreluAlpha:c})]}case"FusedDepthwiseConv2dNative":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:p,preluArg:i,activationFunc:l,leakyreluAlpha:c}=xR(r,t,e);return[n.fused.depthwiseConv2d({x:y("x",r,t,e),filter:y("filter",r,t,e),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:p,activation:l,preluActivationWeights:i,leakyreluAlpha:c})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let o=y("outputShape",r,t,e),s=y("strides",r,t,e),a=xl(r,t,e);return[n.conv2dTranspose(y("x",r,t,e),y("filter",r,t,e),o,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let o=y("strides",r,t,e),s=xl(r,t,e),a=y("dilations",r,t,e),u=y("dataFormat",r,t,e).toUpperCase();return[n.depthwiseConv2d(y("input",r,t,e),y("filter",r,t,e),[o[1],o[2]],s,u,[a[1],a[2]])]}case"Conv3D":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("dataFormat",r,t,e).toUpperCase(),u=y("dilations",r,t,e);return[n.conv3d(y("x",r,t,e),y("filter",r,t,e),[o[1],o[2],o[3]],s,a,[u[1],u[2],u[3]])]}case"AvgPool":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("kernelSize",r,t,e);return[n.avgPool(y("x",r,t,e),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPool":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("kernelSize",r,t,e);return[n.maxPool(y("x",r,t,e),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPoolWithArgmax":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("kernelSize",r,t,e),u=y("includeBatchInIndex",r,t,e),{result:p,indexes:i}=n.maxPoolWithArgmax(y("x",r,t,e),[a[1],a[2]],[o[1],o[2]],s,u);return[p,i]}case"AvgPool3D":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("kernelSize",r,t,e);return[n.avgPool3d(y("x",r,t,e),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"MaxPool3D":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("kernelSize",r,t,e);return[n.maxPool3d(y("x",r,t,e),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"Dilation2D":{let o=y("strides",r,t,e),s=y("pad",r,t,e),a=y("dilations",r,t,e),u=o[1],p=o[2],i=a[1],l=a[2];return[n.dilation2d(y("x",r,t,e),y("filter",r,t,e),[u,p],s,[i,l],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var bR=(r,t,e,n=Tt)=>{switch(r.op){case"Fill":{let o=y("shape",r,t,e),s=y("dtype",r,t,e),a=y("value",r,t,e);return[n.fill(o,a,s)]}case"LinSpace":{let o=y("start",r,t,e),s=y("stop",r,t,e),a=y("num",r,t,e);return[n.linspace(o,s,a)]}case"Multinomial":{let o=y("logits",r,t,e),s=y("numSamples",r,t,e),a=y("seed",r,t,e);return[n.multinomial(o,s,a)]}case"OneHot":{let o=y("indices",r,t,e),s=y("depth",r,t,e),a=y("onValue",r,t,e),u=y("offValue",r,t,e),p=y("dtype",r,t,e);return[n.oneHot(o,s,a,u,p)]}case"Ones":return[n.ones(y("shape",r,t,e),y("dtype",r,t,e))];case"OnesLike":return[n.onesLike(y("x",r,t,e))];case"RandomStandardNormal":return[n.randomStandardNormal(y("shape",r,t,e),y("dtype",r,t,e),y("seed",r,t,e))];case"RandomUniform":return[n.randomUniform(y("shape",r,t,e),y("minval",r,t,e),y("maxval",r,t,e),y("dtype",r,t,e))];case"RandomUniformInt":return[n.randomUniformInt(y("shape",r,t,e),y("minval",r,t,e),y("maxval",r,t,e),y("seed",r,t,e))];case"Range":{let o=y("start",r,t,e),s=y("stop",r,t,e),a=y("step",r,t,e);return[n.range(o,s,a,y("dtype",r,t,e))]}case"TruncatedNormal":{let o=y("shape",r,t,e),s=y("mean",r,t,e),a=y("stdDev",r,t,e),u=y("seed",r,t,e);return[n.truncatedNormal(o,s,a,y("dtype",r,t,e),u)]}case"Zeros":return[n.zeros(y("shape",r,t,e),y("dtype",r,t,e))];case"ZerosLike":return[n.zerosLike(y("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function hv(r,t,e){let n=y("boxes",r,t,e),o=y("scores",r,t,e),s=y("maxOutputSize",r,t,e),a=y("iouThreshold",r,t,e),u=y("scoreThreshold",r,t,e),p=y("softNmsSigma",r,t,e);return{boxes:n,scores:o,maxOutputSize:s,iouThreshold:a,scoreThreshold:u,softNmsSigma:p}}var wR=async(r,t,e,n,o=Tt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:p,scoreThreshold:i,softNmsSigma:l}=hv(r,t,e),c=await o.image.nonMaxSuppressionWithScoreAsync(s,a,u,p,i,l);return[c.selectedIndices,c.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:p,scoreThreshold:i}=hv(r,t,e),l=y("padToMaxOutputSize",r,t,e),c=await o.image.nonMaxSuppressionPaddedAsync(s,a,u,p,i,l);return[c.selectedIndices,c.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:p,scoreThreshold:i}=hv(r,t,e);return[await o.image.nonMaxSuppressionAsync(s,a,u,p,i)]}case"Where":{let s=o.cast(y("condition",r,t,e),"bool"),a=[await o.whereAsync(s)];return s.dispose(),a}case"ListDiff":return o.setdiff1dAsync(y("x",r,t,e),y("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var vR=(r,t,e,n=Tt)=>{switch(r.op){case"LowerBound":{let o=y("sortedSequence",r,t,e),s=y("values",r,t,e);return[n.lowerBound(o,s)]}case"TopKV2":{let o=y("x",r,t,e),s=y("k",r,t,e),a=y("sorted",r,t,e),u=n.topk(o,s,a);return[u.values,u.indices]}case"UpperBound":{let o=y("sortedSequence",r,t,e),s=y("values",r,t,e);return[n.upperBound(o,s)]}case"Unique":{let o=y("x",r,t,e),s=n.unique(o);return[s.values,s.indices]}case"UniqueV2":{let o=y("x",r,t,e),s=y("axis",r,t,e),a=n.unique(o,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var IR=(r,t,e,n=Tt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let o=y("default",r,t,e);return[ne(r.name,t,e)||o];case"Placeholder":return[ne(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let l=y("x",r,t,e);return[Wr(l)]}case"IdentityN":return y("x",r,t,e).map(l=>Wr(l));case"Snapshot":let s=y("x",r,t,e);return[Wr(s)];case"Shape":return[n.tensor1d(y("x",r,t,e).shape,"int32")];case"ShapeN":return y("x",r,t,e).map(l=>n.tensor1d(l.shape));case"Size":return[n.scalar(y("x",r,t,e).size,"int32")];case"Rank":return[n.scalar(y("x",r,t,e).rank,"int32")];case"NoOp":return[n.scalar(1)];case"Print":let a=y("x",r,t,e),u=y("data",r,t,e),p=y("message",r,t,e),i=y("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let l=0;l<u.length;l++)console.log(Array.prototype.slice.call(u[l].dataSync()).slice(0,i));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Th=class{get id(){return this.handle.id}constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=rt(0),this.tensorMap=new Map,qe(this.handle)}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return rt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let n=await t.data();return this.tensorMap.forEach(o=>o.dispose()),this.tensorMap.clear(),pt(()=>{let o=He(e),s=n.length,a=o.length;b.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let u=0;u<s;u++){let p=n[u],i=o[u];qe(i),this.tensorMap.set(p,i)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let n=await t.data();return pt(()=>{let o=[];for(let s=0;s<n.length;s++){let a=n[s],u=this.findWithDefault(a,e);o.push(u)}return we(o)})}findWithDefault(t,e){let n=this.tensorMap.get(t);return n??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var CR=async(r,t,e,n)=>{switch(r.op){case"HashTable":case"HashTableV2":{let o=n.getHashTableHandleByName(r.name);if(o!=null)return[o];{let s=y("keyDType",r,t,e),a=y("valueDType",r,t,e),u=new Th(s,a);return n.addHashTable(r.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let o=y("tableHandle",r,t,e,n),s=y("keys",r,t,e),a=y("values",r,t,e);return[await n.getHashTableById(o.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let o=y("tableHandle",r,t,e,n),s=y("keys",r,t,e),a=y("defaultValue",r,t,e);return[await n.getHashTableById(o.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let o=y("tableHandle",r,t,e,n);return[n.getHashTableById(o.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var SR=(r,t,e,n=Tt)=>{switch(r.op){case"ResizeBilinear":{let o=y("images",r,t,e),s=y("size",r,t,e),a=y("alignCorners",r,t,e),u=y("halfPixelCenters",r,t,e);return[n.image.resizeBilinear(o,[s[0],s[1]],a,u)]}case"ResizeNearestNeighbor":{let o=y("images",r,t,e),s=y("size",r,t,e),a=y("alignCorners",r,t,e),u=y("halfPixelCenters",r,t,e);return[n.image.resizeNearestNeighbor(o,[s[0],s[1]],a,u)]}case"CropAndResize":{let o=y("image",r,t,e),s=y("boxes",r,t,e),a=y("boxInd",r,t,e),u=y("cropSize",r,t,e),p=y("method",r,t,e),i=y("extrapolationValue",r,t,e);return[n.image.cropAndResize(o,s,a,u,p,i)]}case"ImageProjectiveTransformV3":{let o=y("images",r,t,e),s=y("transforms",r,t,e),a=y("outputShape",r,t,e),u=y("fillValue",r,t,e),p=y("interpolation",r,t,e),i=y("fillMode",r,t,e);return[n.image.transform(o,s,p.toLowerCase(),i.toLowerCase(),u,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var TR=(r,t,e,n=Tt)=>{switch(r.op){case"Equal":return[n.equal(y("a",r,t,e),y("b",r,t,e))];case"NotEqual":return[n.notEqual(y("a",r,t,e),y("b",r,t,e))];case"Greater":return[n.greater(y("a",r,t,e),y("b",r,t,e))];case"GreaterEqual":return[n.greaterEqual(y("a",r,t,e),y("b",r,t,e))];case"Less":return[n.less(y("a",r,t,e),y("b",r,t,e))];case"LessEqual":return[n.lessEqual(y("a",r,t,e),y("b",r,t,e))];case"LogicalAnd":return[n.logicalAnd(y("a",r,t,e),y("b",r,t,e))];case"LogicalNot":return[n.logicalNot(y("a",r,t,e))];case"LogicalOr":return[n.logicalOr(y("a",r,t,e),y("b",r,t,e))];case"Select":case"SelectV2":return[n.where(y("condition",r,t,e),y("a",r,t,e),y("b",r,t,e))];case"BitwiseAnd":return[n.bitwiseAnd(y("a",r,t,e),y("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var NR=(r,t,e,n=Tt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[n.matMul(y("a",r,t,e),y("b",r,t,e),y("transposeA",r,t,e),y("transposeB",r,t,e))];case"Einsum":return[n.einsum(y("equation",r,t,e),...y("tensors",r,t,e))];case"Transpose":return[n.transpose(y("x",r,t,e),y("perm",r,t,e))];case"_FusedMatMul":let[o,s]=y("fusedOps",r,t,e),a=o==="biasadd",u=s==="prelu",p=y("numArgs",r,t,e),i=y("leakyreluAlpha",r,t,e);if(a){if(u&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[l,c]=y("args",r,t,e);return[n.fused.matMul({a:y("a",r,t,e),b:y("b",r,t,e),transposeA:y("transposeA",r,t,e),transposeB:y("transposeB",r,t,e),bias:l,activation:s,preluActivationWeights:c,leakyreluAlpha:i})];case"MatrixBandPart":return[n.linalg.bandPart(y("a",r,t,e),y("numLower",r,t,e),y("numUpper",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var _R=(r,t,e,n=Tt)=>{switch(r.op){case"EuclideanNorm":return[n.euclideanNorm(y("x",r,t,e),y("axis",r,t,e),y("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[n.batchNorm(y("x",r,t,e),y("mean",r,t,e),y("variance",r,t,e),y("offset",r,t,e),y("scale",r,t,e),y("epsilon",r,t,e))];case"FusedBatchNormV3":return[n.batchNorm(y("x",r,t,e),y("mean",r,t,e),y("variance",r,t,e),y("offset",r,t,e),y("scale",r,t,e),y("epsilon",r,t,e))];case"LRN":return[n.localResponseNormalization(y("x",r,t,e),y("radius",r,t,e),y("bias",r,t,e),y("alpha",r,t,e),y("beta",r,t,e))];case"Softmax":return[n.softmax(y("x",r,t,e))];case"LogSoftmax":return[n.logSoftmax(y("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var kR=(r,t,e,n=Tt)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:o,outputDenseValues:s}=n.raggedGather(y("paramsNestedSplits",r,t,e),y("paramsDenseValues",r,t,e),y("indices",r,t,e),y("outputRaggedRank",r,t,e));return o.concat(s)}case"RaggedRange":{let{rtNestedSplits:o,rtDenseValues:s}=n.raggedRange(y("starts",r,t,e),y("limits",r,t,e),y("splits",r,t,e));return[o,s]}case"RaggedTensorToTensor":return[n.raggedTensorToTensor(y("shape",r,t,e),y("values",r,t,e),y("defaultValue",r,t,e),y("rowPartitionTensors",r,t,e),y("rowPartitionTypes",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var ER=(r,t,e,n=Tt)=>{switch(r.op){case"Max":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.max(y("x",r,t,e),u,p)]}case"Mean":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.mean(y("x",r,t,e),u,p)]}case"Min":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.min(y("x",r,t,e),u,p)]}case"Sum":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.sum(y("x",r,t,e),u,p)]}case"All":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.all(y("x",r,t,e),u,p)]}case"Any":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.any(y("x",r,t,e),u,p)]}case"ArgMax":{let u=y("axis",r,t,e);return[n.argMax(y("x",r,t,e),u)]}case"ArgMin":{let u=y("axis",r,t,e);return[n.argMin(y("x",r,t,e),u)]}case"Prod":{let u=y("axis",r,t,e),p=y("keepDims",r,t,e);return[n.prod(y("x",r,t,e),u,p)]}case"Cumprod":{let u=y("axis",r,t,e),p=y("exclusive",r,t,e),i=y("reverse",r,t,e);return[n.cumprod(y("x",r,t,e),u,p,i)]}case"Cumsum":{let u=y("axis",r,t,e),p=y("exclusive",r,t,e),i=y("reverse",r,t,e);return[n.cumsum(y("x",r,t,e),u,p,i)]}case"Bincount":let o=y("x",r,t,e),s=y("weights",r,t,e),a=y("size",r,t,e);return[n.bincount(o,s,a)];case"DenseBincount":{let u=y("x",r,t,e),p=y("weights",r,t,e),i=y("size",r,t,e),l=y("binaryOutput",r,t,e);return[n.denseBincount(u,p,i,l)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var $R=(r,t,e,n=Tt)=>{switch(r.op){case"ConcatV2":case"Concat":{let o=y("n",r,t,e),s=y("axis",r,t,e),a=y("tensors",r,t,e);return a=a.slice(0,o),[n.concat(a,s)]}case"Gather":{let o=y("x",r,t,e),s=y("indices",r,t,e);return[n.gather(o,n.cast(s,"int32"),0)]}case"GatherV2":{let o=y("axis",r,t,e),s=y("batchDims",r,t,e),a=y("x",r,t,e),u=y("indices",r,t,e);return[n.gather(a,n.cast(u,"int32"),o,s)]}case"Reverse":{let o=y("dims",r,t,e),s=[];for(let u=0;u<o.length;u++)o[u]&&s.push(u);let a=y("x",r,t,e);return[n.reverse(a,s)]}case"ReverseV2":{let o=y("axis",r,t,e),s=y("x",r,t,e);return[n.reverse(s,o)]}case"Slice":{let o=y("begin",r,t,e),s=y("size",r,t,e);return[n.slice(y("x",r,t,e),o,s)]}case"StridedSlice":{let o=y("begin",r,t,e),s=y("end",r,t,e),a=y("strides",r,t,e),u=y("beginMask",r,t,e),p=y("endMask",r,t,e),i=y("ellipsisMask",r,t,e),l=y("newAxisMask",r,t,e),c=y("shrinkAxisMask",r,t,e),m=y("x",r,t,e);return[n.stridedSlice(m,o,s,a,u,p,i,l,c)]}case"Pack":return pt(()=>{let o=y("axis",r,t,e),s=y("tensors",r,t,e),a=s[0].shape,u=n.squeeze(s[0]).shape,p=s.map(i=>{let l=b.arraysEqual(i.shape,a);if(!l&&!b.arraysEqual(n.squeeze(i).shape,u))throw new Error("the input tensors shape does not match");return l?i:n.reshape(i,a)});return[n.stack(p,o)]});case"Unpack":{let o=y("axis",r,t,e),s=y("tensor",r,t,e);return n.unstack(s,o)}case"Tile":{let o=y("reps",r,t,e);return[n.tile(y("x",r,t,e),o)]}case"Split":case"SplitV":{let o=y("axis",r,t,e),s=y("numOrSizeSplits",r,t,e),a=y("x",r,t,e);return n.split(a,s,o)}case"ScatterNd":{let o=y("indices",r,t,e),s=y("values",r,t,e),a=y("shape",r,t,e);return[n.scatterND(o,s,a)]}case"GatherNd":{let o=y("x",r,t,e),s=y("indices",r,t,e);return[n.gatherND(o,s)]}case"SparseToDense":{let o=y("sparseIndices",r,t,e),s=y("outputShape",r,t,e),a=y("sparseValues",r,t,e),u=y("defaultValue",r,t,e);return[n.sparseToDense(o,a,s,a.dtype===u.dtype?u:n.cast(u,a.dtype))]}case"TensorScatterUpdate":{let o=y("indices",r,t,e),s=y("values",r,t,e),a=y("tensor",r,t,e);return[n.tensorScatterUpdate(a,o,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var AR=(r,t,e,n=Tt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:o,outputValues:s,emptyRowIndicator:a,reverseIndexMap:u}=n.sparse.sparseFillEmptyRows(y("indices",r,t,e),y("values",r,t,e),y("denseShape",r,t,e),y("defaultValue",r,t,e));return[o,s,a,u]}case"SparseReshape":{let{outputIndices:o,outputShape:s}=n.sparse.sparseReshape(y("inputIndices",r,t,e),y("inputShape",r,t,e),y("newShape",r,t,e));return[o,s]}case"SparseSegmentMean":return[n.sparse.sparseSegmentMean(y("data",r,t,e),y("indices",r,t,e),y("segmentIds",r,t,e))];case"SparseSegmentSum":return[n.sparse.sparseSegmentSum(y("data",r,t,e),y("indices",r,t,e),y("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var DR=(r,t,e,n=Tt)=>{switch(r.op){case"FFT":return[n.fft(y("x",r,t,e))];case"IFFT":return[n.ifft(y("x",r,t,e))];case"RFFT":return[n.rfft(y("x",r,t,e))];case"IRFFT":return[n.irfft(y("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var RR=(r,t,e,n=Tt)=>{switch(r.op){case"StaticRegexReplace":return[n.string.staticRegexReplace(y("input",r,t,e),y("pattern",r,t,e),y("rewrite",r,t,e),y("replaceGlobal",r,t,e))];case"StringNGrams":{let{nGrams:o,nGramsSplits:s}=n.string.stringNGrams(y("data",r,t,e),y("dataSplits",r,t,e),y("separator",r,t,e),y("nGramWidths",r,t,e),y("leftPad",r,t,e),y("rightPad",r,t,e),y("padWidth",r,t,e),y("preserveShortSequences",r,t,e));return[o,s]}case"StringSplit":{let{indices:o,values:s,shape:a}=n.string.stringSplit(y("input",r,t,e),y("delimiter",r,t,e),y("skipEmpty",r,t,e));return[o,s,a]}case"StringToHashBucketFast":return[n.string.stringToHashBucketFast(y("input",r,t,e),y("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var FR=(r,t,e,n=Tt)=>{switch(r.op){case"Cast":return[n.cast(y("x",r,t,e),y("dtype",r,t,e))];case"ExpandDims":{let o=y("axis",r,t,e);return[n.expandDims(y("x",r,t,e),o)]}case"Squeeze":{let o=y("axis",r,t,e);return[n.squeeze(y("x",r,t,e),o)]}case"Reshape":return[n.reshape(y("x",r,t,e),y("shape",r,t,e))];case"EnsureShape":return[n.ensureShape(y("x",r,t,e),y("shape",r,t,e))];case"MirrorPad":return[n.mirrorPad(y("x",r,t,e),y("padding",r,t,e),y("mode",r,t,e))];case"PadV2":case"Pad":return[n.pad(y("x",r,t,e),y("padding",r,t,e),y("constantValue",r,t,e))];case"SpaceToBatchND":{let o=y("blockShape",r,t,e),s=y("paddings",r,t,e);return[n.spaceToBatchND(y("x",r,t,e),o,s)]}case"BatchToSpaceND":{let o=y("blockShape",r,t,e),s=y("crops",r,t,e);return[n.batchToSpaceND(y("x",r,t,e),o,s)]}case"DepthToSpace":{let o=y("blockSize",r,t,e),s=y("dataFormat",r,t,e).toUpperCase();return[n.depthToSpace(y("x",r,t,e),o,s)]}case"BroadcastTo":return[n.broadcastTo(y("x",r,t,e),y("shape",r,t,e))];case"BroadcastArgs":return[n.broadcastArgs(y("s0",r,t,e),y("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function gv(r,t,e,n,o=pt){let s=((a,u,p)=>{switch(a.category){case"arithmetic":return o(()=>pR(a,u,p));case"basic_math":return o(()=>lR(a,u,p));case"control":return gR(a,u,p);case"convolution":return o(()=>yR(a,u,p));case"creation":return o(()=>bR(a,u,p));case"dynamic":return wR(a,u,p);case"evaluation":return o(()=>vR(a,u,p));case"image":return o(()=>SR(a,u,p));case"graph":return o(()=>IR(a,u,p));case"logical":return o(()=>TR(a,u,p));case"matrices":return o(()=>NR(a,u,p));case"normalization":return o(()=>_R(a,u,p));case"ragged":return o(()=>kR(a,u,p));case"reduction":return o(()=>ER(a,u,p));case"slice_join":return o(()=>$R(a,u,p));case"sparse":return o(()=>AR(a,u,p));case"spectral":return o(()=>DR(a,u,p));case"string":return o(()=>RR(a,u,p));case"transformation":return o(()=>FR(a,u,p));case"hash_table":return CR(a,u,p,n);case"custom":let i=lh(a.op);if(i&&i.customExecutor)return i.customExecutor(new Ih(a,u,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return b.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var bl=class{constructor(t={},e={},n={},o={},s){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=n,this.functionMap=o,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let n=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(n))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function xv(r,t,e,n){let o=new Set,s=[],a=null,u=null,p=new Set,i=new Set(Object.keys(r).map(m=>Ge(m)[0]));n=n||[];let l=new Set(n.map(m=>Ge(m.name)[0])),c=[...t];for(;c.length>0;){let m=c.pop();if((Vo(m)||_X(m)||kX(m))&&a==null&&(a=m,u=a.children.map(f=>f.name).filter(f=>o.has(f))),o.add(m.name),e[m.name]==null&&!i.has(m.name)&&!l.has(m.name)){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),c.push(f))})}}return{inputs:r,outputs:t,usedNodes:o,missingInputs:s,dynamicNode:a,syncInputs:u}}function OR(r,t){let{usedNodes:e,inputs:n}=t,o=Object.keys(n).map(h=>Ge(h)[0]).map(h=>r.nodes[h]),s=r.initNodes||[],a=h=>e.has(typeof h=="string"?h:h.name);function u(h){return[...new Map(h.map(x=>[x.name,x])).values()]}let p=u([...o,...r.weights,...s]).filter(a),i=u([...p,...Object.values(r.nodes)]).filter(a),l=new Map(i.map(h=>[h.name,h])),c={};for(let h of i){c[h.name]=c[h.name]||0;for(let x of h.children)a(x)||(c[x.name]=Number.POSITIVE_INFINITY),c[x.name]=(c[x.name]||0)+1}let m=Object.entries(c).filter(([,h])=>h===0).map(([h])=>h),f=[...m];for(;m.length>0;){let h=m.pop(),x=l.get(h);for(let v of x.children.filter(a))--c[v.name]===0&&(f.push(v.name),m.push(v.name))}let d=f.map(h=>l.get(h)),g=IX(d,p);return CX(g,p),g}function IX(r,t){let e=new Map(r.map(a=>[a.name,a])),n=t.map(a=>a.name),o=new Set(n);for(;n.length>0;){let a=n.pop(),u=e.get(a);for(let p of u.children)!e.has(p.name)||o.has(p.name)||(o.add(p.name),n.push(p.name))}return r.filter(a=>o.has(a.name))}var lp=class extends Error{constructor(t){super(`NodesExecutionOrderError: ${t}`)}};function CX(r,t){let e=new Map(r.map((u,p)=>[u.name,p])),n=new Set(t.map(u=>u.name)),o=u=>n.has(typeof u=="string"?u:u.name),s=new Set(r.map(u=>u.name)),a=u=>s.has(typeof u=="string"?u:u.name);for(let u of r){for(let p of u.children.filter(a)){if(!e.has(p.name))throw new lp(`Child ${p.name} of node ${u.name} is unreachable.`);if(e.get(u.name)>e.get(p.name))throw new lp(`Node ${u.name} is scheduled to run after its child ${p.name}.`)}if(!o(u))for(let p of u.inputs){if(!e.has(p.name))throw new lp(`Input ${p.name} of node ${u.name} is unreachable.`);if(e.get(p.name)>e.get(u.name))throw new lp(`Node ${u.name} is scheduled to run before its input ${p.name}.`)}}}function PR(r){let t=new Map(r.map((u,p)=>[u.name,p])),e=Number.MAX_SAFE_INTEGER,n=r.map((u,p)=>Vo(u)?e:p),o=u=>{let p=n[t.get(u.name)];return p??-1},s=r.map((u,p)=>u.children.map(o).reduce((i,l)=>Math.max(i,l),n[p])),a=new Map;for(let u=0;u<r.length;++u){let p=s[u];if(p===e)continue;let i=r[u],l=r[p];a.has(l.name)||a.set(l.name,[]),a.get(l.name).push(i)}return a}var SX=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),TX=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),NX=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Vo(r){return SX.has(r.op)}function _X(r){return TX.has(r.op)}function kX(r){return NX.has(r.op)}var wl=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(n=>t[n].map(o=>o.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(n=>{this._functionExecutorMap[n]=new r(t.functions[n],this)})}getCompilationKey(t,e){let n=t.map(s=>s.name).sort(),o=e.map(s=>s.name).sort();return n.join(this.SEPARATOR)+"--"+o.join(this.SEPARATOR)}compile(t,e){let n=xv(t,e,this.weightMap,this._initNodes),{missingInputs:o,dynamicNode:s,syncInputs:a}=n;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(o.length>0){let i=e.map(c=>c.name),l=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${l}]. Missing the following inputs: [${o}]`)}let u=OR(this.graph,n),p=PR(u);return{orderedNodes:u,nodeLiveUntilMap:p}}cloneAndKeepTensor(t){if(t==null)return null;let e=t.clone();return qe(e),e}cloneTensorList(t){return t?t.map(n=>this.cloneAndKeepTensor(n)):null}cloneTensorMap(t){return Object.fromEntries(Object.entries(t).map(([e,n])=>[e,this.cloneTensorList(n)]))}execute(t,e){this.disposeIntermediateTensors(),t=this.mapInputs(t);let n=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let o=n.map(m=>this.graph.nodes[Ge(m)[0]]),s=e.map(m=>Ge(m)[0]),a=new Set(s),u=s.map(m=>this.graph.nodes[m]);u.length===0&&(u=this._outputs);let p=this.getCompilationKey(o,u),i=this.compiledMap.get(p);i==null&&(i=this.compile(t,u),this.compiledMap.set(p,i));try{this.keepIntermediateTensors=A().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let l={},c={};return pt(()=>{let m=new bl(this.weightMap,l,c,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(t).forEach(x=>{let[v,C]=Ge(x,m),_=[];_[C]=t[x],f[v]=_,this.keepIntermediateTensors&&(this.clonedTensorsMap[v]=this.cloneTensorList(_))});let d=this.getFrozenTensorIds(f),{orderedNodes:g,nodeLiveUntilMap:h}=i;for(let x of g){if(f[x.name])continue;let v=gv(x,f,m,this._resourceManager);if(b.isPromise(v))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);f[x.name]=v,this.keepIntermediateTensors&&(this.clonedTensorsMap[x.name]=this.cloneTensorList(v)),this.checkTensorForDisposalWithNodeLiveUntilInfo(x,f,m,d,a,h.get(x.name))}return this.parent==null&&m.dispose(d),e.map(x=>ne(x,f,m))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(n=>t[n]).map(n=>n.map(o=>o.id)));return new Set(e)}checkTensorForDisposal(t,e,n,o,s,a,u){if(!(Vo(e)||a.has(t))){for(let p of n[t])p!=null&&(u[p.id]=(u[p.id]||0)+e.children.length);for(let p of e.inputs){if(Vo(p))continue;let i=jw(p.name,n,o);if(i!=null)for(let l of i){if(!l||l.kept||s.has(l.id))continue;let c=u[l.id];c===1?(l.dispose(),delete u[l.id]):c!=null&&u[l.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(t,e,n,o,s,a){function u(p){return Vo(p)||s.has(p.name)}if(!(Vo(t)||a==null))for(let p of a){if(u(p))continue;let i=jw(p.name,e,n);for(let l of i)!l||l.kept||o.has(l.id)||l.dispose()}}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(t=>{for(let e of t)e&&!e.isDisposed&&e.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(t,e,n=!1,o={},s={}){this.disposeIntermediateTensors(),n||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepIntermediateTensors=A().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let a=new bl(this.weightMap,o,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let u=await this.executeWithControlFlow(t,a,e,n),p=e.map(m=>ne(m,u,a)),i=p.map(m=>m.id),l=Object.keys(t).map(m=>t[m].id),c=new Set([...i,...l,...this.weightIds]);return Object.values(u).forEach(m=>{m.forEach(f=>{f&&!f.isDisposed&&!c.has(f.id)&&f.dispose()})}),this.parent==null&&a.dispose(c),p}async executeFunctionAsync(t,e,n){let o=t.reduce((s,a,u)=>(s[this.inputs[u].name]=a,s),{});return this._executeAsync(o,this.outputNodes,!0,e,n)}async executeWithControlFlow(t,e,n,o){let s=Object.keys(t),a=s.map(_=>this.graph.nodes[Ge(_)[0]]),u=n.map(_=>Ge(_)[0]),p=new Set(u),i=u.map(_=>this.graph.nodes[_]);i.length===0&&(i=this._outputs);let{usedNodes:l,missingInputs:c,dynamicNode:m,syncInputs:f}=xv(t,i,this.weightMap,this._initNodes),d=[...a,...this.graph.weights,...this._initNodes||[]].map(_=>({node:_,contexts:e.currentContext})),g=Object.assign({},this.weightMap);Object.keys(t).forEach(_=>{let[$,D]=Ge(_),F=[];F[D]=t[_],g[$]=F});let h={},x=this.getFrozenTensorIds(g),v={};for(;d.length>0;){let _=this.processStack(a,d,e,g,v,x,p,h,l);await Promise.all(_)}m==null&&!o&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let C=i.filter(_=>!Vo(_)&&!ne(_.name,g,e)).map(_=>_.name);if(C.length>0){let _="";throw m!=null&&(_=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${C}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${_}`)}return g}processStack(t,e,n,o,s,a,u,p,i){let l=[];for(;e.length>0;){let c=e.pop();n.currentContext=c.contexts;let m="";if(c.node.op==="Enter"&&y("isConstant",c.node,o,n)&&([m]=Ur(c.node.name,n)),o[c.node.name]==null){let f=gv(c.node,o,n,this._resourceManager);m||([m]=Ur(c.node.name,n));let d=n.currentContext;b.isPromise(f)?l.push(f.then(g=>(o[m]=g,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(g)),n.currentContext=d,this.checkTensorForDisposal(m,c.node,o,n,a,u,p),this.processChildNodes(c.node,e,n,o,s,i),g))):(o[m]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(f)),this.checkTensorForDisposal(m,c.node,o,n,a,u,p),this.processChildNodes(c.node,e,n,o,s,i))}else this.processChildNodes(c.node,e,n,o,s,i)}return l}processChildNodes(t,e,n,o,s,a){t.children.forEach(u=>{let[p]=Ur(u.name,n);s[p]||!a.has(u.name)||(u.op==="Merge"?u.inputNames.some(i=>!!ne(i,o,n))&&(s[p]=!0,e.push({contexts:n.currentContext,node:u})):u.inputNames.every(i=>!!ne(i,o,n))&&(s[p]=!0,e.push({contexts:n.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let n=t[e],[o]=Ge(e),s=this.graph.nodes[o];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,u=a.length===n.shape.length&&n.shape.every((p,i)=>a[i]===-1||a[i]===p);b.assert(u,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${n.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&b.assert(n.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${n.dtype}`)})}mapInputs(t){var e,n;let o={};for(let s in t){let a=(n=(e=this._signature)===null||e===void 0?void 0:e.inputs)===null||n===void 0?void 0:n[s];a!=null?o[a.name]=t[s]:o[s]=t[s]}return o}checkInputs(t){let e=Object.keys(t).filter(n=>{let[o]=Ge(n);return this.graph.nodes[o]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>{var n,o;let s=(o=(n=this._signature)===null||n===void 0?void 0:n.outputs)===null||o===void 0?void 0:o[e];return s!=null?s.name:e},{})}checkOutputs(t){t.forEach(e=>{let[n]=Ge(e);if(!this.graph.nodes[n])throw new Error(`The output '${e}' is not found in the graph`)})}};var Nh=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var EX="?tfjs-format=file",$X="model.json",_h=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(t,e={},n=zp){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=n,e==null&&(this.loadOptions={}),this.resourceManager=new Nh}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return b.isPromise(t)?t.then(e=>e.getWeightStream==null?this.loadSync(e):this.loadStreaming(e)):this.loadSync(t)}loadSync(t){let e=this.io.decodeWeights(t.weightData,t.weightSpecs);return this.loadWithWeightMap(t,e)}async loadStreaming(t){if(t.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let e=await nf(t.getWeightStream(),t.weightSpecs);return this.loadWithWeightMap(t,e)}loadWithWeightMap(t,e){this.artifacts=t;let n=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=o,this.version=`${n.versions.producer}.${n.versions.minConsumer}`,this.executor=new wl(yl.Instance.transformGraph(n,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(e),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=yl.Instance.transformGraph(t.modelInitializer);this.initializer=new wl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=t.initializerSignature}return!0}async save(t,e){if(typeof t=="string"){let n=this.io.getSaveHandlers(t);if(n.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(n.length>1)throw new Error(`Found more than one (${n.length}) save handlers for URL '${t}'`);t=n[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}addStructuredOutputNames(t){if(this.structuredOutputKeys){let e=t instanceof Rt?[t]:t,n={};return e.forEach((o,s)=>n[this.structuredOutputKeys[s]]=o),n}return t}predict(t,e){let n=this.execute(t,this.outputNodes);return this.addStructuredOutputNames(n)}async predictAsync(t,e){let n=await this.executeAsync(t,this.outputNodes);return this.addStructuredOutputNames(n)}normalizeInputs(t){var e;if(!(t instanceof Rt)&&!Array.isArray(t)){let s=(e=this.signature)===null||e===void 0?void 0:e.inputs;if(s!=null)for(let a in s){let u=s[a];u.resourceId!=null&&(t[a]=this.resourceIdToCapturedInput[u.resourceId])}return t}t=Array.isArray(t)?t:[t];let n=Object.keys(this.resourceIdToCapturedInput).length;if(t.length+n!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-n} non-resource placeholders, while there are ${t.length} input tensors provided.`);let o=0;return this.inputNodes.reduce((s,a)=>{var u,p,i;let l=(i=(p=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||p===void 0?void 0:p[a])===null||i===void 0?void 0:i.resourceId;return l!=null?s[a]=this.resourceIdToCapturedInput[l]:s[a]=t[o++],s},{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(t){if(this.resourceIdToCapturedInput={},this.initializerSignature){let e=this.initializerSignature.outputs,n=Object.keys(e);for(let o=0;o<n.length;o++){let s=n[o],a=e[s];this.resourceIdToCapturedInput[a.resourceId]=t[o]}}}execute(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let n=this.executor.execute(t,e);return n.length>1?n:n[0]}async executeAsync(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let n=await this.executor.executeAsync(t,e);return n.length>1?n:n[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,n)=>(e[n]=[t[n]],e),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&Zt(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function MR(r,t={},e=zp){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=AX(r));let n=new _h(r,t,e);return await n.load(),n}function AX(r){return r.endsWith("/")||(r=r+"/"),`${r}${$X}${EX}`}export{bb as browser,kr as engine,A as env,Qy as getBackend,kS as image,MR as loadGraphModel,QL as ready,YL as setBackend,oR as setWasmPaths,pt as tidy};
