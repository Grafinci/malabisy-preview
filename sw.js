(()=>{var E=class{constructor(e,t,s,i,a){this.kind=e,this.input=t,this.begin=s,this.end=i,this.file=a}getText(){return this.input.slice(this.begin,this.end)}getPosition(){let[e,t]=[1,1];for(let s=0;s<this.begin;s++)this.input[s]===`
`?(e++,t=1):t++;return[e,t]}size(){return this.end-this.begin}},I=class{liquidMethodMissing(e,t){}},_=[0,0,0,0,0,0,0,0,0,20,4,4,4,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,2,8,0,0,0,0,8,0,0,0,64,0,65,0,0,33,33,33,33,33,33,33,33,33,33,0,0,2,2,2,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],li=1,_e=4,Ht=8,gs=16,ci=32,di=64,hi=128,ms=Uint8Array.from(_);function _t(n){return n>=128?_[n]:ms[n]}function Ie(n){let e=n.charCodeAt(0);return e>=128?!_[e]:!!(ms[e]&li)}_[160]=_[5760]=_[6158]=_[8192]=_[8193]=_[8194]=_[8195]=_[8196]=_[8197]=_[8198]=_[8199]=_[8200]=_[8201]=_[8202]=_[8232]=_[8233]=_[8239]=_[8287]=_[12288]=_e;_[8220]=_[8221]=hi;function ws(n,e,t){for(;e<t&&_t(n.charCodeAt(e))&ci;)e++;return e}function bs(n,e=0,t=n.length){let s=e<t&&_t(n.charCodeAt(e))&di?e+1:e,i=ws(n,s,t);return i>s?i:e}function ys(n,e=0,t=n.length){let s=bs(n,e,t);return s===e||s>=t||n[s]!=="."||s+1<t&&n[s+1]==="."?s:ws(n,s+1,t)}var ui=Object.prototype.toString,It=String.prototype.toLowerCase,hn=Object.hasOwnProperty;function w(n){return typeof n=="string"}function C(n){return typeof n=="function"}function oe(n){return n&&C(n.then)}function G(n){return typeof n=="object"&&n!==null&&C(n.next)&&C(n.throw)&&C(n.return)}function f(n){return n=m(n),w(n)?n:x(n)?"":T(n)?n.map(e=>f(e)).join(""):String(n)}function ve(n,e,t){let s=e;for(let i=0;i<t&&s<n.length;i++)s+=n.codePointAt(s)>65535?2:1;return s}function vt(n){let e=0;for(let t=0;t<n.length;t=ve(n,t,1))e++;return e}function Pe(n,e,t){if(e<0&&(e=n.length+e),!(t&&!hn.call(n,e)))return n[e]}function Ee(n){return n=m(n),T(n)?n:w(n)&&n.length>0?[n]:fi(n)?Array.from(n):un(n)?Object.keys(n).map(e=>[e,n[e]]):[]}function A(n){return n=m(n),x(n)?[]:T(n)?n:[n]}function m(n){return n instanceof I&&C(n.valueOf)?n.valueOf():n}function vn(n){return n=m(n),typeof n=="string"&&(n=n.trim(),ys(n)!==n.length&&(n=n.slice(0,bs(n)))),+n||0}function Se(n){return typeof n=="number"}function _s(n){return n&&C(n.toLiquid)?_s(n.toLiquid()):n}function x(n){return n==null}function pi(n){return n===void 0}function T(n){return ui.call(n)==="[object Array]"}function vs(n){return n&&Se(n.length)}function ks(n){if(hn.call(n,"size")||n.size!==void 0)return n.size;if(w(n))return vt(n);if(T(n))return n.length;if(typeof n=="object")return Object.keys(n).length}function fi(n){return un(n)&&Symbol.iterator in n}function $t(n,e){n=n||{};for(let t in n)if(hn.call(n,t)&&e(n[t],t,n)===!1)break;return n}function gi(n){return n[n.length-1]}function un(n){let e=typeof n;return n!==null&&(e==="object"||e==="function")}function xs(n,e,t=1){let s=[];for(let i=n;i<e;i+=t)s.push(i);return s}function ge(n,e,t=" "){return Ss(n,e,t,(s,i)=>i+s)}function mi(n,e,t=" "){return Ss(n,e,t,(s,i)=>s+i)}function Ss(n,e,t,s){n=String(n);let i=e-n.length;return i<=0?n:s(n,t.repeat(i))}function js(n){return n}function wi(n){return[...n].some(t=>t>="a"&&t<="z")?n.toUpperCase():n.toLowerCase()}function bi(n,e){return n.length>e?n.slice(0,e-3)+"...":n}function yi(n,e){return x(n)&&x(e)?0:x(n)?1:x(e)||n<e?-1:n>e?1:0}function _i(n,e){return x(n)&&x(e)?0:x(n)?1:x(e)||(n=It.call(n),e=It.call(e),n<e)?-1:n>e?1:0}function pn(n){return function(...e){return n.call(this,...e.map(m))}}function X(n){return function(...e){return n.call(this,...e.map(vn))}}function*Ne(n){let e=new Set;for(let t of n){let s=JSON.stringify(t);e.has(s)||(e.add(s),yield t)}}var Jt="__liquidClass__",te=class extends Error{constructor(e,t){super(typeof e=="string"?e:e.message),this.context="",typeof e!="string"&&Object.defineProperty(this,"originalError",{value:e,enumerable:!1}),Object.defineProperty(this,"token",{value:t,enumerable:!1}),Object.defineProperty(this,Jt,{value:"LiquidError",enumerable:!1})}update(){Object.defineProperty(this,"context",{value:vi(this.token),enumerable:!1}),this.message=ki(this.message,this.token),this.stack=this.message+`
`+this.context+`
`+this.stack,this.originalError&&(this.stack+=`
From `+this.originalError.stack)}static is(e){return e?.[Jt]==="LiquidError"}},kn=class extends te{constructor(e,t){super(e,t),this.name="TokenizationError",super.update()}},xn=class extends te{constructor(e,t){super(e,t),this.name="ParseError",this.message=e.message,super.update()}},Sn=class extends te{constructor(e,t){super(e,t.token),this.name="RenderError",this.message=e.message,super.update()}static is(e){return e.name==="RenderError"}},Je=class extends te{constructor(e){super(e[0],e[0].token),this.errors=e,this.name="LiquidErrors";let t=e.length>1?"s":"";this.message=`${e.length} error${t} found`,super.update()}static is(e){return e.name==="LiquidErrors"}},jn=class extends te{constructor(e,t){super(e,t),this.name="UndefinedVariableError",this.message=e.message,super.update()}},Ln=class extends Error{constructor(e){super(`undefined variable: ${e}`),this.name="InternalUndefinedVariableError",this.variableName=e}},Mn=class extends Error{constructor(e){super(e),this.name="AssertionError",this.message=e+""}};function vi(n){let[e,t]=n.getPosition(),s=n.input.split(`
`),i=Math.max(e-2,1),a=Math.min(e+3,s.length);return xs(i,a+1).map(l=>{let o=l===e?">> ":"   ",h=ge(String(l),String(a).length),d=`${o}${h}| `,c=l===e?`
`+ge("^",t+d.length):"";return d+=s[l-1],d+=c,d}).join(`
`)}function ki(n,e){e.file&&(n+=`, file:${e.file}`);let[t,s]=e.getPosition();return n+=`, line:${t}, col:${s}`,n}function q(n,e){if(!n){let t=typeof e=="function"?e():e||`expect ${n} to be true`;throw new Mn(t)}}function Ue(n,e=`unexpected ${JSON.stringify(n)}`){q(!n,e)}var ke=class n extends I{*equals(e){return e instanceof n?!1:(e=yield m(e),w(e)||T(e)?e.length===0:un(e)?Object.keys(e).length===0:!1)}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return""}static is(e){return e instanceof n}},Tn=class extends I{*equals(e){return e instanceof ke?yield e.equals(this):x(yield m(e))}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return null}},qn=class n extends ke{*equals(e){return e===!1||x(yield m(e))?!0:w(e)?/^\s*$/.test(e):yield super.equals(e)}static is(e){return e instanceof n}},Ae=class extends I{constructor(e,t,s,i=null){super(),this.i=0,this.length=e,this.name=`${s}-${t}`,this.parentloop=i}next(){this.i++}index0(){return this.i}index(){return this.i+1}first(){return this.i===0}last(){return this.i===this.length-1}rindex(){return this.length-this.i}rindex0(){return this.length-this.i-1}valueOf(){return JSON.stringify(this)}},Ge=class{constructor(){this.buffer=""}write(e){this.buffer+=f(e)}},Cn=class{constructor(){throw this.buffer="",this.stream=null,new Error("streaming not supported in browser")}},An=class{constructor(){this.buffer=""}write(e){e=m(e),typeof e!="string"&&this.buffer===""?this.buffer=e:this.buffer=f(this.buffer)+f(e)}},Xe=class extends I{constructor(e=()=>""){super(),this.superBlockRender=e}*super(){let e=new Ge;return yield this.superBlockRender(e),e.buffer}};function U(n){return n&&C(n.equals)&&C(n.gt)&&C(n.geq)&&C(n.lt)&&C(n.leq)}var Ut=new Tn,Ls={true:!0,false:!1,nil:Ut,null:Ut,empty:new ke,blank:new qn},Gt=new WeakMap;function Xt(n){let e=Gt.get(n);if(e)return e;let t={};for(let[s,i]of Object.entries(n)){let a=t;for(let r=0;r<s.length;r++){let l=s[r];a[l]=a[l]||{},r===s.length-1&&Ie(s[r])&&(a[l].needBoundary=!0),a=a[l]}a.data=i,a.end=!0}return Gt.set(n,t),t}var Ye=function(){return Ye=Object.assign||function(e){for(var t,s=1,i=arguments.length;s<i;s++){t=arguments[s];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},Ye.apply(this,arguments)};function S(n,e,t,s){function i(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{h(s.next(d))}catch(c){r(c)}}function o(d){try{h(s.throw(d))}catch(c){r(c)}}function h(d){d.done?a(d.value):i(d.value).then(l,o)}h((s=s.apply(n,e||[])).next())})}function zn(n,e){let t=e||n;return(s,...i)=>s?t(...i):n(...i)}function Q(n){return S(this,void 0,void 0,function*(){if(!G(n))return n;let e,t=!1,s="next";do{let i=n[s](e);t=!!i.done,e=i.value,s="next";try{G(e)&&(e=Q(e)),oe(e)&&(e=yield e)}catch(a){s="throw",e=a}}while(!t);return e})}function K(n){if(!G(n))return n;let e,t=!1,s="next";do{let i=n[s](e);if(t=!!i.done,e=i.value,s="next",G(e))try{e=K(e)}catch(a){s="throw",e=a}}while(!t);return e}var xi=/%([-_0^#:]+)?(\d+)?([EO])?(.)/;function Si(n){return[31,ji(n)?29:28,31,30,31,30,31,31,30,31,30,31]}function kt(n){let e=0;for(let t=0;t<n.getMonth();++t)e+=Si(n)[t];return e+n.getDate()}function Yt(n,e){let t=(n.getDay()-e+7)%7;return String(Math.floor((kt(n)-1-t+7)/7))}function Zt(n){let e=t=>((t+Math.floor(t/4)-Math.floor(t/100)+Math.floor(t/400))%7+7)%7;return e(n)===4||e(n-1)===3?53:52}function yn(n){let e=n.getFullYear(),t=Math.floor((kt(n)-(n.getDay()||7)+10)/7);return t<1?(e-=1,t=Zt(e)):t>Zt(e)&&(e+=1,t=1),{year:e,week:t}}function ji(n){let e=n.getFullYear();return!!((e&3)===0&&(e%100||e%400===0&&e))}function Li(n){let e=n.getDate();if([11,12,13].includes(e))return"th";switch(e%10){case 1:return"st";case 2:return"nd";case 3:return"rd";default:return"th"}}function Mi(n){return Math.floor(n.getFullYear()/100)}var Ti={C:2,d:2,e:2,g:2,G:4,H:2,I:2,j:3,k:2,l:2,L:3,m:2,M:2,S:2,U:2,V:2,W:2,y:2,Y:4},qi=new Set("aAbBceklpPDFrRT"),Ci={D:"%m/%d/%y",F:"%Y-%m-%d",r:"%I:%M:%S %p",R:"%H:%M",T:"%H:%M:%S"};function Qt(n,e){let t=Math.abs(n.getTimezoneOffset()),s=Math.floor(t/60),i=t%60;return(n.getTimezoneOffset()>0?"-":"+")+ge(s,2,"0")+(e.flags[":"]?":":"")+ge(i,2,"0")}var Ze={a:n=>n.getShortWeekdayName(),A:n=>n.getLongWeekdayName(),b:n=>n.getShortMonthName(),B:n=>n.getLongMonthName(),c:n=>n.toLocaleString(),C:n=>Mi(n),d:n=>n.getDate(),e:n=>n.getDate(),g:n=>(yn(n).year%100+100)%100,G:n=>yn(n).year,H:n=>n.getHours(),I:n=>String(n.getHours()%12||12),j:n=>kt(n),k:n=>n.getHours(),l:n=>String(n.getHours()%12||12),L:n=>n.getMilliseconds(),m:n=>n.getMonth()+1,M:n=>n.getMinutes(),N:(n,e)=>{var t;let s=Number(e.width)||9,i=ge(String(n.getMilliseconds()),3,"0").slice(0,s);return(t=e.memoryLimit)===null||t===void 0||t.use(s-i.length),mi(i,s,"0")},p:n=>n.getHours()<12?"AM":"PM",P:n=>n.getHours()<12?"am":"pm",q:n=>Li(n),s:n=>Math.floor(n.dateValue()/1e3),S:n=>n.getSeconds(),u:n=>n.getDay()||7,U:n=>Yt(n,0),V:n=>yn(n).week,w:n=>n.getDay(),W:n=>Yt(n,1),x:n=>n.toLocaleDateString(),X:n=>n.toLocaleTimeString(),y:n=>(n.getFullYear()%100+100)%100,Y:n=>n.getFullYear(),z:Qt,Z:(n,e)=>n.getTimeZoneName()||Qt(n,e),t:()=>"	",n:()=>`
`,"%":()=>"%"};Ze.h=Ze.b;for(let[n,e]of Object.entries(Ci))Ze[n]=(t,s)=>ye(t,e,s.memoryLimit);function ye(n,e,t){let s="",i=e,a;for(;a=xi.exec(i);)s+=i.slice(0,a.index),i=i.slice(a.index+a[0].length),s+=Ai(n,a,t);return s+i}function Ai(n,e,t){let[s,i="",a,r,l]=e,o=Ze[l];if(!o)return s;let h={};for(let p of i)h[p]=!0;let d=String(o(n,{flags:h,width:a,modifier:r,memoryLimit:t})),c=qi.has(l)?" ":"0",u=Number(a)||Ti[l]||0;return h["^"]?d=d.toUpperCase():h["#"]&&(d=wi(d)),h._?c=" ":h[0]&&(c="0"),h["-"]&&(u=0),t?.use(Number(u)-d.length),c==="0"&&d[0]==="-"?"-"+ge(d.slice(1),u-1,c):ge(d,u,c)}function xt(){return typeof Intl<"u"?Intl.DateTimeFormat:void 0}var Kt=6e4,zi=/([zZ]|([+-])(\d{2}):?(\d{2}))$/,Ms=["January","February","March","April","May","June","July","August","September","October","November","December"],Fi=Ms.map(n=>n.slice(0,3)),Ts=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Oi=Ts.map(n=>n.slice(0,3)),Bi=100,Ve=new Map,Pi=100,He=new Map;function es(n,e){let t=xt();if(!t||isNaN(n.getTime()))return n.toLocaleString("en-US",{timeZone:e});let s=Ve.get(e);return s||(s=new t("en-US",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Ve.size>=Bi&&Ve.clear(),Ve.set(e,s)),s.format(n)}var ae=class n{constructor(e,t,s){this.locale=t,this.DateTimeFormat=xt(),this.date=new Date(e),this.timezoneFixed=s!==void 0,s===void 0&&(s=this.date.getTimezoneOffset()),this.timezoneOffset=w(s)?n.getTimezoneOffset(s,this.date):s,this.timezoneName=w(s)?s:""}get displayDate(){let e=(this.date.getTimezoneOffset()-this.timezoneOffset)*Kt,t=this.date.getTime()+e;return new Date(this.date.getTime()+(new Date(t).getTimezoneOffset()-this.timezoneOffset)*Kt)}getTime(){return this.displayDate.getTime()}dateValue(){return this.date.getTime()}getMilliseconds(){return this.displayDate.getMilliseconds()}getSeconds(){return this.displayDate.getSeconds()}getMinutes(){return this.displayDate.getMinutes()}getHours(){return this.displayDate.getHours()}getDay(){return this.displayDate.getDay()}getDate(){return this.displayDate.getDate()}getMonth(){return this.displayDate.getMonth()}getFullYear(){return this.displayDate.getFullYear()}toLocaleString(e,t){return t?.timeZone?this.date.toLocaleString(e,t):this.displayDate.toLocaleString(e,t)}toLocaleTimeString(e){return this.displayDate.toLocaleTimeString(e)}toLocaleDateString(e){return this.displayDate.toLocaleDateString(e)}getTimezoneOffset(){return this.timezoneOffset}getTimeZoneName(){if(this.timezoneFixed)return this.timezoneName;if(this.DateTimeFormat)return this.DateTimeFormat().resolvedOptions().timeZone}getLongMonthName(){var e;return(e=this.format({month:"long"}))!==null&&e!==void 0?e:Ms[this.getMonth()]}getShortMonthName(){var e;return(e=this.format({month:"short"}))!==null&&e!==void 0?e:Fi[this.getMonth()]}getLongWeekdayName(){var e;return(e=this.format({weekday:"long"}))!==null&&e!==void 0?e:Ts[this.displayDate.getDay()]}getShortWeekdayName(){var e;return(e=this.format({weekday:"short"}))!==null&&e!==void 0?e:Oi[this.displayDate.getDay()]}valid(){return!isNaN(this.getTime())}format(e){if(!this.DateTimeFormat)return;let t=`${this.locale}|${JSON.stringify(e)}`,s=He.get(t);return s||(s=this.DateTimeFormat(this.locale,e),He.size>=Pi&&He.clear(),He.set(t,s)),s.format(this.displayDate)}static createDateFixedToTimezone(e,t){let s=e.match(zi);if(s&&s[1]==="Z")return new n(+new Date(e),t,0);if(s&&s[2]&&s[3]&&s[4]){let[,,i,a,r]=s,l=(i==="+"?-1:1)*(parseInt(a,10)*60+parseInt(r,10));return new n(+new Date(e),t,l)}return new n(e,t)}static getTimezoneOffset(e,t){let s=es(t,e),i=es(t,"UTC"),a=new Date(s);return(+new Date(i)-+a)/(60*1e3)}},Ei={now:()=>Date.now()};function qs(){return typeof global=="object"&&global.performance||typeof window=="object"&&window.performance||Ei}var ze=class{constructor(e,t){this.base=0,this.message=`${e} limit exceeded`,this.limit=t}use(e){+e>0&&(q(this.base+ +e<=this.limit,this.message),this.base+=+e)}check(e){+e>0&&q(+e<=this.limit,this.message)}},Fn=class extends ze{check(e){this.limit!==1/0&&super.check(e??qs().now())}},Fe=class extends E{constructor(e,[t,s],i,a,r,l,o,h){super(e,i,a,r,h),this.trimLeft=!1,this.trimRight=!1;let d=i[t]==="-",c=i[s-1]==="-",u=d?t+1:t,p=c?s-1:s;for(;u<p&&_[i.charCodeAt(u)]&_e;)u++;for(;p>u&&_[i.charCodeAt(p-1)]&_e;)p--;this.contentRange=[u,p],this.trimLeft=d||l,this.trimRight=c||o}get content(){return this.input.slice(this.contentRange[0],this.contentRange[1])}},Qe=class extends Fe{constructor(e,t,s,i,a){let{trimTagLeft:r,trimTagRight:l,tagDelimiterLeft:o,tagDelimiterRight:h}=i,[d,c]=[t+o.length,s-h.length];super(v.Tag,[d,c],e,t,s,r,l,a),this.tokenizer=new N(e,i.operators,a,this.contentRange,i.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,"illegal tag syntax, tag name expected"),this.tokenizer.skipBlank(),this.args=this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},On=class extends Fe{constructor(e,t,s,i,a){let{trimOutputLeft:r,trimOutputRight:l,outputDelimiterLeft:o,outputDelimiterRight:h}=i,d=[t+o.length,s-h.length];super(v.Output,d,e,t,s,r,l,a)}},Ke=class extends E{constructor(e,t,s,i){super(v.HTML,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.trimLeft=0,this.trimRight=0}getContent(){return this.input.slice(this.begin+this.trimLeft,this.end-this.trimRight)}},Bn=class extends E{constructor(e,t,s,i){super(v.Number,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.content=Number(this.getText())}},Te=class extends E{constructor(e,t,s,i){super(v.Word,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.content=this.getText()}},Pn=class extends E{constructor(e,t,s,i){super(v.Literal,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.literal=this.getText(),this.content=Ls[this.literal]}},ns={"==":2,"!=":2,">":2,"<":2,">=":2,"<=":2,contains:2,not:1,and:0,or:0},Ri={"==":0,"!=":0,">":0,"<":0,">=":0,"<=":0,contains:0,not:1,and:0,or:0},En=class extends E{constructor(e,t,s,i){super(v.Operator,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.operator=this.getText()}getPrecedence(){return this.operator in ns?ns[this.operator]:1}},en=class extends E{constructor(e,t,s,i,a,r){super(v.PropertyAccess,s,i,a,r),this.variable=e,this.props=t,!e&&t.every(l=>"content"in l&&!(l.content instanceof I))&&(this.literalPath=t.map(l=>l.content))}},nn=class extends E{constructor(e,t,s,i,a,r){super(v.Filter,s,i,a,r),this.name=e,this.args=t}},Rn=class extends E{constructor(e,t,s,i,a,r){super(v.Hash,e,t,s,r),this.input=e,this.begin=t,this.end=s,this.name=i,this.value=a,this.file=r}},Di=/[\da-fA-F]/,ts=/[0-7]/,ss={b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v"};function is(n){let e=n.charCodeAt(0);return e>=97?e-87:e>=65?e-55:e-48}function Wi(n){let e="";for(let t=1;t<n.length-1;t++){if(n[t]!=="\\"){e+=n[t];continue}if(ss[n[t+1]]!==void 0)e+=ss[n[++t]];else if(n[t+1]==="u"){let s=0,i=t+2;for(;i<=t+5&&Di.test(n[i]);)s=s*16+is(n[i++]);t=i-1,e+=String.fromCharCode(s)}else if(!ts.test(n[t+1]))e+=n[++t];else{let s=t+1,i=0;for(;s<=t+3&&ts.test(n[s]);)i=i*8+is(n[s++]);t=s-1,e+=String.fromCharCode(i)}}return e}var Dn=class extends E{constructor(e,t,s,i){super(v.Quoted,e,t,s,i),this.input=e,this.begin=t,this.end=s,this.file=i,this.content=Wi(this.getText())}},Wn=class extends E{constructor(e,t,s,i,a,r){super(v.Range,e,t,s,r),this.input=e,this.begin=t,this.end=s,this.lhs=i,this.rhs=a,this.file=r}},Nn=class extends Fe{constructor(e,t,s,i,a){super(v.Tag,[t,s],e,t,s,!1,!1,a),this.tokenizer=new N(e,i.operators,a,this.contentRange,i.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,"illegal liquid tag syntax"),this.tokenizer.skipBlank()}get args(){return this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},tn=class extends E{constructor(e,t,s,i,a,r){super(v.FilteredValue,s,i,a,r),this.initial=e,this.filters=t,this.input=s,this.begin=i,this.end=a,this.file=r}},Vn=class{renderTemplatesToNodeStream(e,t){let s=new Cn;return Promise.resolve().then(()=>Q(this.renderTemplates(e,t,s))).then(()=>s.end(),i=>s.error(i)),s.stream}*renderTemplates(e,t,s){s||(s=t.opts.keepOutputType?new An:new Ge),t.renderLimit.check();let i=[];for(let a of e){t.renderLimit.check();try{let r=yield a.render(t,s);if(r&&s.write(r),t.breakCalled||t.continueCalled)break}catch(r){let l=te.is(r)?r:new Sn(r,a);if(t.opts.catchAllErrors)i.push(l);else throw l}}if(i.length)throw new Je(i);return s.buffer}};function sn(n){return T(n)}var Oe=class{constructor(e,t,s){this.token=e,this.name=e.name,this.handler=C(t)?t:C(t?.handler)?t.handler:js,this.raw=!C(t)&&!!t?.raw,this.args=e.args,this.liquid=s}render(e,t){let s=[e];for(let i=0;i<this.args.length;i++){let a=this.evalArg(i,t);if(oe(a)||G(a))return this.resume(a,s,i,t);this.pushArg(s,i,a)}return this.handler.apply({context:t,token:this.token,liquid:this.liquid},s)}*resume(e,t,s,i){this.pushArg(t,s,yield e);for(let a=s+1;a<this.args.length;a++)this.pushArg(t,a,yield this.evalArg(a,i));return yield this.handler.apply({context:i,token:this.token,liquid:this.liquid},t)}evalArg(e,t){let s=this.args[e];return z(sn(s)?s[1]:s,t)}pushArg(e,t,s){let i=this.args[t];e.push(sn(i)?[i[0],s]:s)}},an=class{constructor(e){this.postfix=[...Ui(e)]}evaluate(e,t){if(q(e,"unable to evaluate: context not defined"),this.postfix.length===1)return z(this.postfix[0],e,t);let s=[];for(let i=0;i<this.postfix.length;i++){let a=this.step(this.postfix[i],s,e,t);if(oe(a)||G(a))return this.resume(a,s,i+1,e,t);s.push(a)}return s[0]}*resume(e,t,s,i,a){t.push(yield e);for(let r=s;r<this.postfix.length;r++)t.push(yield this.step(this.postfix[r],t,i,a));return t[0]}step(e,t,s,i){if(!Ps(e))return z(e,s,i);let a=t.pop();if(Ri[e.operator]===1)return s.opts.operators[e.operator](a,s);let r=t.pop();return s.opts.operators[e.operator](r,a,s)}valid(){return!!this.postfix.length}};function z(n,e,t=!1){if(n){if("content"in n)return n.content;if(cn(n))return Vi(n,e,t);if(Es(n))return Ji(n,e);if(Mt(n))return Ni(n,e,t)}}function*Ni(n,e,t){q(e.liquid,"FilteredValueToken evaluation requires liquid instance in context"),t=t||e.opts.lenientIf&&n.filters.length>0&&n.filters[0].name==="default";let s=yield n.initial.evaluate(e,t);for(let i of n.filters){let a=e.liquid.filters[i.name];q(a||!e.liquid.options.strictFilters,()=>`undefined filter: ${i.name}`),s=yield new Oe(i,a,e.liquid).render(s,e)}return s}function*Hn(n,e,t=!1){return yield m(yield z(n,e,t))}function Vi(n,e,t){if(!n.literalPath)return Hi(n,e,t);try{let s=e._get(n.literalPath);return G(s)?Ii(s,n,t):s}catch(s){return St(s,n,t)}}function*Hi(n,e,t){let s=[];for(let i of n.props)"content"in i&&!(i.content instanceof I)?s.push(i.content):s.push(yield*Hn(i,e,!1));try{if(n.variable){let i=yield z(n.variable,e,t);return yield e._getFromScope(i,s)}else return yield e._get(s)}catch(i){return St(i,n,t)}}function*Ii(n,e,t){try{return yield n}catch(s){return St(s,e,t)}}function St(n,e,t){if(t&&n.name==="InternalUndefinedVariableError")return null;throw new jn(n,e)}function $i(n){return n.content}function*Ji(n,e){let t=Math.trunc(yield Hn(n.lhs,e)),s=Math.trunc(yield Hn(n.rhs,e));return q(!(Math.abs(t)>Number.MAX_SAFE_INTEGER||Math.abs(s)>Number.MAX_SAFE_INTEGER),"range bounds exceed Number.MAX_SAFE_INTEGER"),e.memoryLimit.use(s-t+1),xs(t,s+1)}function*Ui(n){let e=[];for(let t of n)if(Ps(t)){for(;e.length&&e[e.length-1].getPrecedence()>t.getPrecedence();)yield e.pop();e.push(t)}else yield t;for(;e.length;)yield e.pop()}function ee(n,e){return!fn(n,e)}function fn(n,e){return n=m(n),e.opts.jsTruthy?!n:n===!1||n===void 0||n===null}var Gi={"==":function*(n,e){return yield re(n,e)},"!=":function*(n,e){return!(yield re(n,e))},">":function*(n,e){return U(n)?yield n.gt(e):U(e)?yield e.lt(n):(yield m(n))>(yield m(e))},"<":function*(n,e){return U(n)?yield n.lt(e):U(e)?yield e.gt(n):(yield m(n))<(yield m(e))},">=":function*(n,e){return U(n)?yield n.geq(e):U(e)?yield e.leq(n):(yield m(n))>=(yield m(e))},"<=":function*(n,e){return U(n)?yield n.leq(e):U(e)?yield e.geq(n):(yield m(n))<=(yield m(e))},contains:function*(n,e){return n=yield m(n),T(n)?yield Cs(n,e):C(n?.indexOf)?n.indexOf(yield m(e))>-1:!1},not:function*(n,e){return fn(yield m(n),e)},and:function*(n,e,t){return ee(yield m(n),t)&&ee(yield m(e),t)},or:function*(n,e,t){return ee(yield m(n),t)||ee(yield m(e),t)}};function*re(n,e){return U(n)?yield n.equals(e):U(e)?yield e.equals(n):(n=yield m(n),e=yield m(e),T(n)?T(e)&&(yield Xi(n,e)):n===e)}function*Xi(n,e){if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!(yield re(n[t],e[t])))return!1;return!0}function*Cs(n,e){for(let t of n)if(yield re(t,e))return!0;return!1}var qe=class{constructor(e,t,s,i){this.key=e,this.value=t,this.next=s,this.prev=i}},rn=class{constructor(e,t=0){this.limit=e,this.size=t,this.cache={},this.head=new qe("HEAD",null,null,null),this.tail=new qe("TAIL",null,null,null),this.head.next=this.tail,this.tail.prev=this.head}write(e,t){if(this.cache[e])this.cache[e].value=t;else{let s=new qe(e,t,this.head.next,this.head);this.head.next.prev=s,this.head.next=s,this.cache[e]=s,this.size++,this.ensureLimit()}}read(e){if(!this.cache[e])return;let{value:t}=this.cache[e];return this.remove(e),this.write(e,t),t}remove(e){let t=this.cache[e];t.prev.next=t.next,t.next.prev=t.prev,delete this.cache[e],this.size--}clear(){this.head.next=this.tail,this.tail.prev=this.head,this.size=0,this.cache={}}ensureLimit(){this.size>this.limit&&this.remove(this.tail.prev.key)}};function As(n,e){let t=document.createElement("base");t.href=n;let s=document.getElementsByTagName("head")[0];s.insertBefore(t,s.firstChild);let i=document.createElement("a");i.href=e;let a=i.href;return s.removeChild(t),a}function Yi(n,e,t){return n.length&&gi(n)!=="/"&&(n+="/"),As(n,e).replace(/^(\w+:\/\/[^/]+)(\/[^?]+)/,(i,a,r)=>{let l=r.split("/").pop();return/\.\w+$/.test(l)?i:a+r+t})}function Zi(n){return S(this,void 0,void 0,function*(){return new Promise((e,t)=>{let s=new XMLHttpRequest;s.onload=()=>{s.status>=200&&s.status<300?e(s.responseText):t(new Error(s.statusText))},s.onerror=()=>{t(new Error("An error occurred whilst receiving the response."))},s.open("GET",n),s.send()})})}function Qi(n){let e=new XMLHttpRequest;if(e.open("GET",n,!1),e.send(),e.status<200||e.status>=300)throw new Error(e.statusText);return e.responseText}function Ki(n){return S(this,void 0,void 0,function*(){return!0})}function ea(n){return!0}function na(n){return As(n,".")}var ta="/",sa=Object.freeze({__proto__:null,resolve:Yi,readFile:Zi,readFileSync:Qi,exists:Ki,existsSync:ea,dirname:na,sep:ta});function In(n,e){typeof e=="string"?n.use(e.length):e===null||typeof e=="number"||typeof e=="boolean"?n.use(JSON.stringify(e).length):Array.isArray(e)?n.use(e.length+1):typeof e=="object"&&n.use(2)}function ia(n,e,...t){return n=m(n),T(n)||w(n)?n.length?n:e:n===!1&&new Map(t).get("allow_false")?!1:fn(n,this.context)?e:n}function as(n,e=0){let t=this.context.memoryLimit;return JSON.stringify(n,(s,i)=>(In(t,i),i),e)}function aa(n,e=0){let t=this.context.memoryLimit,s=[];return JSON.stringify(n,function(i,a){if(typeof a!="object"||a===null)return In(t,a),a;for(;s.length>0&&s[s.length-1]!==this;)s.pop();return s.includes(a)?(t.use(10),"[Circular]"):(s.push(a),In(t,a),a)},e)}function ra(n){return Number(n)}var oa={raw:!0,handler:js},zs={default:ia,raw:oa,jsonify:as,to_integer:ra,json:as,inspect:aa},Fs={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&#34;","'":"&#39;"};function jt(n){return n=f(n),this.context.memoryLimit.use(n.length),n.replace(/&|<|>|"|'/g,e=>Fs[e])}function la(n){return jt.call(this,n)}function ca(n){return n=f(n),this.context.memoryLimit.use(n.length),n.replace(/&(?!(?:[a-zA-Z]+|#\d+);)|<|>|"|'/g,e=>Fs[e])}function da(n){let e=f(n);return this.context.memoryLimit.use(e.length),e.replace(/\r?\n/gm,`<br />
`)}function ha(n){let e=f(n);this.context.memoryLimit.use(e.length);let t=new Map([["<script","<\/script>"],["<style","</style>"],["<!--","-->"],["<",">"]]),s="",i=0;for(;i<e.length;){let a=e.indexOf("<",i);if(a<0)return s+e.slice(i);s+=e.slice(i,a);for(let[r,l]of t){if(!e.startsWith(r,a))continue;let o=e.indexOf(l,a+r.length);if(o>=0){i=o+l.length;break}t.delete(r)}if(i<=a)return s+e.slice(a)}return s}var ua=Object.freeze({__proto__:null,escape:jt,xml_escape:la,escape_once:ca,newline_to_br:da,strip_html:ha}),$n=class{constructor(e){this.mapping=e,this.sep="/"}exists(e){return S(this,void 0,void 0,function*(){return this.existsSync(e)})}existsSync(e){return!x(this.mapping[e])}readFile(e){return S(this,void 0,void 0,function*(){return this.readFileSync(e)})}readFileSync(e){let t=this.mapping[e];if(x(t))throw new Error(`ENOENT: ${e}`);return t}dirname(e){let t=e.split(this.sep);return t.pop(),t.join(this.sep)}resolve(e,t,s){if(t+=s,e===".")return t;let i=e.split(/\/+/);for(let a of t.split(this.sep))a==="."||a===""||(a===".."?(i.length>1||i[0]!=="")&&i.pop():i.push(a));return i.join(this.sep)}},be={root:["."],layouts:["."],partials:["."],relativeReference:!0,jekyllInclude:!1,keyValueSeparator:":",cache:void 0,extname:"",fs:sa,dynamicPartials:!0,jsTruthy:!1,dateFormat:"%A, %B %-e, %Y at %-l:%M %P %z",locale:"",trimTagRight:!1,trimTagLeft:!1,trimOutputRight:!1,trimOutputLeft:!1,greedy:!0,tagDelimiterLeft:"{%",tagDelimiterRight:"%}",outputDelimiterLeft:"{{",outputDelimiterRight:"}}",preserveTimezones:!1,strictFilters:!1,strictVariables:!1,ownPropertyOnly:!0,lenientIf:!1,globals:{},keepOutputType:!1,operators:Gi,groupedExpressions:!1,memoryLimit:1/0,parseLimit:1/0,renderLimit:1/0};function pa(n){var e,t;if(n.hasOwnProperty("root")&&(n.hasOwnProperty("partials")||(n.partials=n.root),n.hasOwnProperty("layouts")||(n.layouts=n.root)),n.hasOwnProperty("cache")){let s;typeof n.cache=="number"?s=n.cache>0?new rn(n.cache):void 0:typeof n.cache=="object"?s=n.cache:s=n.cache?new rn(1024):void 0,n.cache=s}return n=Object.assign(Object.assign(Object.assign({},be),n.jekyllInclude?{dynamicPartials:!1}:{}),n),(!n.fs.dirname||!n.fs.sep)&&n.relativeReference&&(console.warn("[LiquidJS] `fs.dirname` and `fs.sep` are required for relativeReference, set relativeReference to `false` to suppress this warning"),n.relativeReference=!1),n.root=$e(n.root),n.partials=$e(n.partials),n.layouts=$e(n.layouts),n.outputEscape=n.outputEscape&&fa(n.outputEscape),n.locale||(n.locale=(t=(e=xt())===null||e===void 0?void 0:e().resolvedOptions().locale)!==null&&t!==void 0?t:"en-US"),n.templates&&(n.fs=new $n(n.templates),n.relativeReference=!0,n.root=n.partials=n.layouts="."),n}function fa(n){return n==="escape"?jt:n==="json"?zs.json:(q(C(n),"`outputEscape` need to be of type string or function"),n)}function $e(n){let e=[];return T(n)&&(e=n),w(n)&&(e=[n]),e}function ga(n,e){let t=!1;for(let s=0;s<n.length;s++){let i=n[s];va(i)&&(!t&&i.trimLeft&&ma(n[s-1],e.greedy),we(i)&&(i.name==="raw"?t=!0:i.name==="endraw"&&(t=!1)),!t&&i.trimRight&&wa(n[s+1],e.greedy))}}function ma(n,e){if(!n||!Lt(n))return;let t=e?_e:gs;for(;_[n.input.charCodeAt(n.end-1-n.trimRight)]&t;)n.trimRight++}function wa(n,e){if(!n||!Lt(n))return;let t=e?_e:gs;for(;_[n.input.charCodeAt(n.begin+n.trimLeft)]&t;)n.trimLeft++;n.input.charAt(n.begin+n.trimLeft)===`
`&&n.trimLeft++}var N=class{constructor(e,t=be.operators,s,i,a=!1){this.input=e,this.file=s,this.rawBeginAt=-1,this.p=i?i[0]:0,this.N=i?i[1]:e.length,this.opTrie=Xt(t),this.literalTrie=Xt(Ls),this.groupedExpressions=a}readExpression(){return new an(this.readExpressionTokens())}*readExpressionTokens(){for(;this.p<this.N;){let e=this.readOperator();if(e){yield e;continue}let t=this.readValue();if(t){yield t;continue}return}}readOperator(){this.skipBlank();let e=this.matchTrie(this.opTrie);if(e!==-1)return new En(this.input,this.p,this.p=e,this.file)}matchTrie(e){let t=e,s=this.p,i;for(;t[this.input[s]]&&s<this.N;)t=t[this.input[s++]],t.end&&(i=t);return!i||i.needBoundary&&Ie(this.peek(s-this.p))?-1:s}readFilteredValue(){let e=this.p,t=this.readExpression();this.assert(t.valid(),`invalid value expression: ${this.snapshot()}`);let s=this.readFilters();return new tn(t,s,this.input,e,this.p,this.file)}readFilters(){let e=[];for(;;){let t=this.readFilter();if(!t)return e;e.push(t)}}readFilter(){if(this.skipBlank(),this.end()||this.peek()===")"||this.peek()===",")return null;this.assert(this.read()==="|",'expected "|" before filter');let e=this.readIdentifier();if(!e.size())return this.assert(this.end(),"expected filter name"),null;let t=[];if(this.skipBlank(),this.peek()===":")do{++this.p;let s=this.readFilterArg();s&&t.push(s),this.skipBlank(),this.assert(this.end()||this.peek()===","||this.peek()==="|"||this.peek()===")",()=>`unexpected character ${this.snapshot()}`)}while(this.peek()===",");else if(!(this.peek()==="|"||this.peek()===")"||this.peek()===","||this.end()))throw this.error('expected ":" after filter name');return new nn(e.getText(),t,this.input,e.begin,this.p,this.file)}readFilterArg(){let e=this.readValue();if(!e)return;if(this.skipBlank(),this.peek()!==":")return e;++this.p;let t=this.readValue();return[e.getText(),t]}readTopLevelTokens(e=be){let t=[];for(;this.p<this.N;){let s=this.readTopLevelToken(e);t.push(s)}return ga(t,e),t}readTopLevelToken(e){let{tagDelimiterLeft:t,outputDelimiterLeft:s}=e;return this.rawBeginAt>-1?this.readEndrawOrRawContent(e):this.match(t)?this.readTagToken(e):this.match(s)?this.readOutputToken(e):this.readHTMLToken([t,s])}readHTMLToken(e){let t=this.p;for(;this.p<this.N&&!e.some(s=>this.match(s));)++this.p;return new Ke(this.input,t,this.p,this.file)}readTagToken(e){let{file:t,input:s}=this,i=this.p;if(this.readToDelimiter(e.tagDelimiterRight)===-1)throw this.error(`tag ${this.snapshot(i)} not closed`,i);let a=new Qe(s,i,this.p,e,t);return a.name==="raw"&&(this.rawBeginAt=i),a}readToDelimiter(e,t=!1){for(this.skipBlank();this.p<this.N;){if(t&&this.peekType()&Ht){this.readQuoted();continue}if(++this.p,this.rmatch(e))return this.p}return-1}readOutputToken(e=be){let{file:t,input:s}=this,{outputDelimiterRight:i}=e,a=this.p;if(this.readToDelimiter(i,!0)===-1)throw this.error(`output ${this.snapshot(a)} not closed`,a);return new On(s,a,this.p,e,t)}readEndrawOrRawContent(e){let{tagDelimiterLeft:t,tagDelimiterRight:s}=e,i=this.p,a=this.readTo(t)-t.length;for(;this.p<this.N;){if(this.peek()==="-"&&this.p++,this.readIdentifier().getText().replace(/-$/,"")!=="endraw"){a=this.readTo(t)-t.length;continue}for(;this.p<=this.N;){if(this.rmatch(s)){let r=this.p;return i===a?(this.rawBeginAt=-1,new Qe(this.input,i,r,e,this.file)):(this.p=a,new Ke(this.input,i,a,this.file))}if(this.rmatch(t))break;this.p++}}throw this.error(`raw ${this.snapshot(this.rawBeginAt)} not closed`,i)}readLiquidTagTokens(e=be){let t=[];for(;this.p<this.N;){let s=this.readLiquidTagToken(e);s&&t.push(s)}return t}readLiquidTagToken(e){if(this.skipBlank(),this.end())return;let t=this.p;this.readToDelimiter(`
`);let s=this.p;return new Nn(this.input,t,s,e,this.file)}error(e,t=this.p){return new kn(e,new Te(this.input,t,this.N,this.file))}assert(e,t,s){if(!e)throw this.error(typeof t=="function"?t():t,s)}snapshot(e=this.p){return JSON.stringify(bi(this.input.slice(e,this.N),32))}readWord(){return this.readIdentifier()}readIdentifier(){this.skipBlank();let e=this.p;for(;!this.end()&&Ie(this.peek());)++this.p;return new Te(this.input,e,this.p,this.file)}readNonEmptyIdentifier(){let e=this.readIdentifier();return e.size()?e:void 0}readTagName(){return this.skipBlank(),this.input[this.p]==="#"?this.input.slice(this.p,++this.p):this.readIdentifier().getText()}readHashes(e){let t=[];for(;;){let s=this.readHash(e);if(!s)return t;t.push(s)}}readHash(e){this.skipBlank(),this.peek()===","&&++this.p;let t=this.p,s=this.readNonEmptyIdentifier();if(!s)return;let i;this.skipBlank();let a=w(e)?e:e?"=":":";return this.peek()===a&&(++this.p,i=this.readValue()),new Rn(this.input,t,this.p,s,i,this.file)}remaining(){return this.input.slice(this.p,this.N)}advance(e=1){this.p+=e}end(){return this.p>=this.N}read(){return this.input[this.p++]}readTo(e){for(;this.p<this.N;)if(++this.p,this.rmatch(e))return this.p;return-1}readValue(){this.skipBlank();let e=this.p,t=this.readLiteral()||this.readQuoted()||this.readNumber();!t&&this.peek()==="("&&(t=this.readGroupOrRange());let s=this.readProperties(!t);return s.length?new en(t,s,this.input,e,this.p):t}readScopeValue(){this.skipBlank();let e=this.p,t=this.readProperties();if(t.length)return new en(void 0,t,this.input,e,this.p)}readProperties(e=!0){let t=[];for(;;){if(this.peek()==="["){this.p++;let s=this.readValue()||new Te(this.input,this.p,this.p,this.file);this.assert(this.readTo("]")!==-1,"[ not closed"),t.push(s);continue}if(e&&!t.length){let s=this.readNonEmptyIdentifier();if(s){t.push(s);continue}}if(this.peek()==="."&&this.peek(1)!=="."){this.p++;let s=this.readNonEmptyIdentifier();if(!s)break;t.push(s);continue}break}return t}readNumber(){this.skipBlank();let e=ys(this.input,this.p,this.N)-this.p;if(e&&!(this.peek(e)==="."&&this.peek(e+1)!==".")&&!Ie(this.peek(e))){let t=new Bn(this.input,this.p,this.p+e,this.file);return this.advance(e),t}}readLiteral(){this.skipBlank();let e=this.matchTrie(this.literalTrie);if(e===-1)return;let t=new Pn(this.input,this.p,e,this.file);return this.p=e,t}readGroupOrRange(){this.skipBlank();let e=this.p;if(this.peek()!=="(")return;++this.p;let t=this.readValueOrThrow();if(this.skipBlank(),this.peek()==="."&&this.peek(1)==="."){this.p+=2;let s=this.readValueOrThrow();return this.skipBlank(),this.assert(this.read()===")","invalid range syntax"),new Wn(this.input,e,this.p,t,s,this.file)}if(this.groupedExpressions){let s=new an([t,...this.readExpressionTokens()]);this.assert(s.valid(),()=>`invalid value expression: ${this.snapshot()}`);let i=this.readFilters();return this.skipBlank(),this.assert(this.read()===")","unbalanced parentheses"),new tn(s,i,this.input,e,this.p,this.file)}throw this.error("invalid range syntax")}readValueOrThrow(){let e=this.readValue();return this.assert(e,()=>`unexpected token ${this.snapshot()}, value expected`),e}readQuoted(){this.skipBlank();let e=this.p;if(!(this.peekType()&Ht))return;++this.p;let t=!1;for(;this.p<this.N&&(++this.p,!(this.input[this.p-1]===this.input[e]&&!t));)t?t=!1:this.input[this.p-1]==="\\"&&(t=!0);return new Dn(this.input,e,this.p,this.file)}*readFileNameTemplate(e){let{outputDelimiterLeft:t}=e,s=[","," ","\r",`
`,"	",t],i=new Set(s);for(;this.p<this.N&&!i.has(this.peek());)yield this.match(t)?this.readOutputToken(e):this.readHTMLToken(s)}match(e){for(let t=0;t<e.length;t++)if(e[t]!==this.input[this.p+t])return!1;return!0}rmatch(e){for(let t=0;t<e.length;t++)if(e[e.length-1-t]!==this.input[this.p-1-t])return!1;return!0}peekType(e=0){return this.p+e>=this.N?0:_t(this.input.charCodeAt(this.p+e))}peek(e=0){return this.p+e>=this.N?"":this.input[this.p+e]}skipBlank(){for(;this.peekType()&_e;)++this.p}},Jn=class{constructor(e,t){this.handlers={},this.stopRequested=!1,this.tokens=e,this.parseToken=t}on(e,t){return this.handlers[e]=t,this}trigger(e,t){let s=this.handlers[e];return s?(s.call(this,t),!0):!1}start(){this.trigger("start");let e;for(;!this.stopRequested&&(e=this.tokens.shift());){if(this.trigger("token",e)||we(e)&&this.trigger(`tag:${e.name}`,e))continue;let t=this.parseToken(e,this.tokens);this.trigger("template",t)}return this.stopRequested||this.trigger("end"),this}stop(){return this.stopRequested=!0,this}},Be=class{constructor(e){this.token=e}},j=class extends Be{constructor(e,t,s){super(e),this.name=e.name,this.liquid=s,this.tokenizer=e.tokenizer}},le=class{constructor(e,t){this.hash={};let s=e instanceof N?e:new N(e,{});for(let i of s.readHashes(t))this.hash[i.name.content]=i.value}*render(e){let t={};for(let s of Object.keys(this.hash))t[s]=this.hash[s]===void 0?!0:yield z(this.hash[s],e);return t}};function ba(n){return class extends j{constructor(e,t,s){super(e,t,s),C(n.parse)&&n.parse.call(this,e,t)}*render(e,t){let s=yield new le(this.token.args,e.opts.keyValueSeparator).render(e);return yield n.render.call(this,e,t,s)}}}var O=class{constructor(e,t){this.filters=[];let s=typeof e=="string"?new N(e,t.options.operators,void 0,void 0,t.options.groupedExpressions).readFilteredValue():e;this.initial=s.initial,this.filters=s.filters.map(i=>new Oe(i,this.getFilter(t,i.name),t))}value(e,t){t=t||e.opts.lenientIf&&this.filters.length>0&&this.filters[0].name==="default";let s=this.initial.evaluate(e,t);for(let i=0;i<this.filters.length;i++){if(oe(s)||G(s))return this.resume(s,i,e);s=this.filters[i].render(s,e)}return s}*resume(e,t,s){let i=yield e;for(let a=t;a<this.filters.length;a++)i=yield this.filters[a].render(i,s);return i}getFilter(e,t){let s=e.filters[t];return q(s||!e.options.strictFilters,()=>`undefined filter: ${t}`),s}},Un=class extends Be{constructor(e,t){var s;super(e);let i=new N(e.input,t.options.operators,e.file,e.contentRange,t.options.groupedExpressions);this.value=new O(i.readFilteredValue(),t);let a=this.value.filters,r=t.options.outputEscape;if(!(!((s=a[a.length-1])===null||s===void 0)&&s.raw)&&r){let l=new nn(toString.call(r),[],"",0,0);a.push(new Oe(l,r,t))}}*render(e,t){let s=this.value.value(e,!1);(oe(s)||G(s))&&(s=yield s),s=m(s),oe(s)&&(s=yield s),t.write(s)}*arguments(){yield this.value}},Gn=class extends Be{constructor(e){super(e),this.str=e.getContent()}*render(e,t){t.write(this.str)}},me=class n{constructor(e,t){this.segments=e,this.location=t}toString(){return ln(this.segments,!0)}toArray(){function*e(...t){for(let s of t)s instanceof n?yield Array.from(e(...s.segments)):yield s}return Array.from(e(...this.segments))}},Ce=class{constructor(){this.map=new Map}get(e){let t=ln([e.segments[0]]);return this.map.has(t)||this.map.set(t,[]),this.map.get(t)}has(e){return this.map.has(ln([e.segments[0]]))}push(e){this.get(e).push(e)}asObject(){return Object.fromEntries(this.map)}},Os={partials:!0};function*Bs(n,e,t){let s=new Ce,i=new Ce,a=new Ce,r=new on(new Set),l=new Set;function o(d,c){s.push(d);let u=c.alias(d);if(u!==void 0){let p=u.segments[0];w(p)&&!r.has(p)&&i.push(u)}else{let p=d.segments[0];w(p)&&!c.has(p)&&i.push(d)}for(let p of d.segments)p instanceof me&&o(p,c)}function*h(d,c){if(d.arguments)for(let u of d.arguments())for(let p of rs(u))o(p,c);if(d.localScope)for(let u of d.localScope()){c.add(u.content),c.deleteAlias(u.content);let[p,y]=u.getPosition();a.push(new me([u.content],{row:p,col:y,file:u.file}))}if(d.children)if(d.partialScope){let u=d.partialScope();if(u===void 0){for(let b of yield d.children(e,t))yield h(b,c);return}if(l.has(u.name))return;let p=new Set,y=u.isolated?new on(p):c.push(p);for(let b of u.scope)if(w(b))p.add(b);else{let[B,D]=b;p.add(B);let L=Array.from(rs(D));L.length&&y.setAlias(B,L[0].segments)}for(let b of yield d.children(e,t))yield h(b,y),l.add(u.name);y.pop()}else{d.blockScope&&c.push(new Set(d.blockScope()));for(let u of yield d.children(e,t))yield h(u,c);d.blockScope&&c.pop()}}for(let d of n)yield h(d,r);return{variables:s.asObject(),globals:i.asObject(),locals:a.asObject()}}function se(n,e={}){let t=Object.assign(Object.assign({},Os),e);return Q(Bs(n,t.partials,!1))}function ie(n,e={}){let t=Object.assign(Object.assign({},Os),e);return K(Bs(n,t.partials,!0))}var on=class{constructor(e){this.stack=[{names:e,aliases:new Map}]}has(e){for(let t of this.stack)if(t.names.has(e))return!0;return!1}push(e){return this.stack.push({names:e,aliases:new Map}),this}pop(){var e;return(e=this.stack.pop())===null||e===void 0?void 0:e.names}add(e){this.stack[0].names.add(e)}alias(e){let t=e.segments[0];if(!w(t))return;let s=this.getAlias(t);if(s!==void 0)return new me([...s,...e.segments.slice(1)],e.location)}setAlias(e,t){this.stack[this.stack.length-1].aliases.set(e,t)}deleteAlias(e){this.stack[this.stack.length-1].aliases.delete(e)}getAlias(e){for(let t of this.stack){if(t.aliases.has(e))return t.aliases.get(e);if(t.names.has(e))return}}};function*rs(n){P(n)?yield*ne(n):n instanceof O&&(yield*ya(n))}function*ya(n){for(let e of n.initial.postfix)P(e)&&(yield*ne(e));for(let e of n.filters)for(let t of e.args)sn(t)&&t[1]?yield*ne(t[1]):P(t)&&(yield*ne(t))}function*ne(n){Es(n)?(yield*ne(n.lhs),yield*ne(n.rhs)):Mt(n)?yield*_a(n):cn(n)&&(yield Xn(n))}function*_a(n){if(Mt(n)){for(let e of n.initial.postfix)P(e)&&(yield*ne(e));for(let e of n.filters)for(let t of e.args)sn(t)&&t[1]?yield*ne(t[1]):P(t)&&(yield*ne(t))}}function Xn(n){let e=[],t=n.file,s=n.props[0];t=t||s.file,Zn(s)||ls(s)||cs(s)?e.push(s.content):cn(s)&&e.push(...Xn(s).segments);for(let r of n.props.slice(1))t=t||r.file,Zn(r)||ls(r)||cs(r)?e.push(r.content):cn(r)&&e.push(Xn(r));let[i,a]=n.getPosition();return new me(e,{row:i,col:a,file:t})}var os=/^[\u0080-\uFFFFa-zA-Z_][\u0080-\uFFFFa-zA-Z0-9_-]*$/;function ln(n,e=!1){let t=[],s=n[0];w(s)&&(!e||s.match(os)?t.push(`${s}`):t.push(`['${s}']`));for(let i of n.slice(1))i instanceof me?t.push(`[${ln(i.segments)}]`):w(i)?i.match(os)?t.push(`.${i}`):t.push(`['${i}']`):t.push(`[${i}]`);return t.join("")}var xe;(function(n){n.Partials="partials",n.Layouts="layouts",n.Root="root"})(xe||(xe={}));var Yn=class{constructor(e){var t,s,i,a;if(this.options=e,e.relativeReference){let l=e.fs.sep;q(l,"`fs.sep` is required for relative reference");let o=["."+l,".."+l,"./","../"];this.shouldLoadRelative=h=>o.some(d=>h.startsWith(d))}else this.shouldLoadRelative=l=>!1;let r=e.fs;this.contains=zn(((t=r.contains)===null||t===void 0?void 0:t.bind(r))||(()=>S(this,void 0,void 0,function*(){return!0})),((s=r.containsSync)===null||s===void 0?void 0:s.bind(r))||(()=>!0)),this.exists=zn(((i=r.exists)===null||i===void 0?void 0:i.bind(r))||(()=>S(this,void 0,void 0,function*(){return!1})),(a=r.existsSync)===null||a===void 0?void 0:a.bind(r))}*lookup(e,t,s,i){let a=this.options[t];for(let r of this.candidates(e,a,i)){let l=!1;for(let o of a)if(yield this.contains(!!s,o,r)){l=!0;break}if(l&&(yield this.exists(!!s,r)))return r}throw this.lookupError(e,a)}*candidates(e,t,s){let{fs:i,extname:a}=this.options;this.shouldLoadRelative(e)&&s&&(yield i.resolve(this.dirname(s),e,a));for(let r of t)yield i.resolve(r,e,a);if(i.fallback!==void 0){let r=i.fallback(e);r!==void 0&&(yield r)}}dirname(e){let t=this.options.fs;return q(t.dirname,"`fs.dirname` is required for relative reference"),t.dirname(e)}lookupError(e,t){let s=new Error("ENOENT");return s.message=`ENOENT: Failed to lookup "${e}" in "${t}"`,s.code="ENOENT",s}},Z=class{constructor(e){var t,s;this.liquid=e,this.cache=this.liquid.options.cache,this.fs=this.liquid.options.fs,this.parseFile=this.cache?this._parseFileCached:this._parseFile,this.loader=new Yn(this.liquid.options),this.parseLimit=new ze("parse length",e.options.parseLimit),this.readFile=zn(((t=this.fs.readFile)===null||t===void 0?void 0:t.bind(this.fs))||(()=>S(this,void 0,void 0,function*(){throw new Error("readFile not implemented")})),(s=this.fs.readFileSync)===null||s===void 0?void 0:s.bind(this.fs))}parse(e,t){e=String(e),this.parseLimit.use(e.length);let i=new N(e,this.liquid.options.operators,t,void 0,this.liquid.options.groupedExpressions).readTopLevelTokens(this.liquid.options);return this.parseTokens(i)}parseTokens(e){let t,s=[],i=[];for(;t=e.shift();)try{s.push(this.parseToken(t,e))}catch(a){if(this.liquid.options.catchAllErrors)i.push(a);else throw a}if(i.length)throw new Je(i);return s}parseToken(e,t){try{if(we(e)){let s=this.liquid.tags[e.name];return q(s,`tag "${e.name}" not found`),new s(e,t,this.liquid,this)}return ka(e)?new Un(e,this.liquid):new Gn(e)}catch(s){throw te.is(s)?s:new xn(s,e)}}parseStream(e){return new Jn(e,(t,s)=>this.parseToken(t,s))}*_parseFileCached(e,t,s=xe.Root,i){let a=this.cache,r=this.loader.shouldLoadRelative(e)?i+","+e:s+":"+e,l=yield a.read(r);if(l&&!(t&&oe(l)))return l;let o=this._parseFile(e,t,s,i),h=t?yield o:Q(o);a.write(r,h);try{let d=yield h;return a.write(r,d),d}catch(d){throw a.remove(r),d}}*_parseFile(e,t,s=xe.Root,i){let a=yield this.loader.lookup(e,s,t,i);return this.parse(yield this.readFile(!!t,a),a)}},v;(function(n){n[n.Number=1]="Number",n[n.Literal=2]="Literal",n[n.Tag=4]="Tag",n[n.Output=8]="Output",n[n.HTML=16]="HTML",n[n.Filter=32]="Filter",n[n.Hash=64]="Hash",n[n.PropertyAccess=128]="PropertyAccess",n[n.Word=256]="Word",n[n.Range=512]="Range",n[n.Quoted=1024]="Quoted",n[n.Operator=2048]="Operator",n[n.FilteredValue=4096]="FilteredValue",n[n.GroupedExpression=8192]="GroupedExpression",n[n.Delimited=12]="Delimited"})(v||(v={}));function va(n){return!!(V(n)&v.Delimited)}function Ps(n){return V(n)===v.Operator}function Lt(n){return V(n)===v.HTML}function ka(n){return V(n)===v.Output}function we(n){return V(n)===v.Tag}function Zn(n){return V(n)===v.Quoted}function ls(n){return V(n)===v.Number}function cn(n){return V(n)===v.PropertyAccess}function cs(n){return V(n)===v.Word}function Es(n){return V(n)===v.Range}function Mt(n){return V(n)===v.FilteredValue}function P(n){return(V(n)&5763)>0}function V(n){return n?n.kind:-1}function ce(n){let e=Object.create(null);return n&&Object.assign(e,n),e}var pe=class n{constructor(e={},t=be,s={},{memoryLimit:i,renderLimit:a,liquid:r}={}){var l,o,h,d,c;this.scopes=[ce()],this.registers={},this.breakCalled=!1,this.continueCalled=!1,this.sync=!!s.sync,this.opts=t,this.globals=(l=s.globals)!==null&&l!==void 0?l:t.globals,this.environments=un(e)?e:Object(e),this.strictVariables=(o=s.strictVariables)!==null&&o!==void 0?o:this.opts.strictVariables,this.ownPropertyOnly=(h=s.ownPropertyOnly)!==null&&h!==void 0?h:t.ownPropertyOnly,this.memoryLimit=i??new ze("memory alloc",(d=s.memoryLimit)!==null&&d!==void 0?d:t.memoryLimit),this.renderLimit=a??new Fn("template render",qs().now()+((c=s.renderLimit)!==null&&c!==void 0?c:t.renderLimit)),this.liquid=r}getRegister(e,t=void 0){return this.registers[e]=this.registers[e]||t}setRegister(e,t){return this.registers[e]=t}saveRegister(...e){return e.map(t=>[t,this.getRegister(t)])}restoreRegister(e){return e.forEach(([t,s])=>this.setRegister(t,s))}getAll(){return[this.globals,this.environments,...this.scopes].reduce((e,t)=>Ye(e,t),{})}get(e){return this.getSync(e)}getSync(e){return K(this._get(e))}_get(e){let t=this.findScope(e[0]);return this._getFromScope(t,e)}getFromScope(e,t){return K(this._getFromScope(e,t))}_getFromScope(e,t,s=this.strictVariables){return w(t)&&(t=t.split(".")),this.readPath(e,t,s,0)}readPath(e,t,s,i){for(let a=i;a<t.length;a++){if(e=this.readProperty(e,t[a]),oe(e)||G(e))return this.resumeFromScope(e,t,s,a);this.assertDefined(e,t,s,a)}return e}*resumeFromScope(e,t,s,i){let a=yield e;return this.assertDefined(a,t,s,i),yield this.readPath(a,t,s,i+1)}assertDefined(e,t,s,i){if(s&&pi(e))throw new Ln(t.slice(0,i+1).join("."))}push(e){return this.scopes.push(e)}pop(){return this.scopes.pop()}bottom(){return this.scopes[0]}spawn(e={}){return new n(e,this.opts,{sync:this.sync,globals:this.globals,strictVariables:this.strictVariables,ownPropertyOnly:this.ownPropertyOnly},{renderLimit:this.renderLimit,memoryLimit:this.memoryLimit,liquid:this.liquid})}findScope(e){for(let t=this.scopes.length-1;t>=0;t--){let s=this.scopes[t];if(e in s)return s}return e in this.environments?this.environments:this.globals}readProperty(e,t){if(e=_s(e),t=m(t),x(e))return e;if(T(e)&&Se(t))return Pe(e,t,this.ownPropertyOnly);let s=Tt(e,t,this.ownPropertyOnly);return s===void 0&&e instanceof I?e.liquidMethodMissing(t,this):C(s)?s.call(e):t==="size"?ks(e):t==="first"?xa(e,this.ownPropertyOnly):t==="last"?Sa(e,this.ownPropertyOnly):s}};function Tt(n,e,t){if(!(t&&!hn.call(n,e)&&!(n instanceof I)))return n[e]}function xa(n,e){return T(n)?Pe(n,0,e):Tt(n,"first",e)}function Sa(n,e){return T(n)?Pe(n,-1,e):Tt(n,"last",e)}var fe;(function(n){n[n.OUTPUT=0]="OUTPUT",n[n.STORE=1]="STORE"})(fe||(fe={}));var ja=X(Math.abs),La=X(Math.max),Ma=X(Math.min),Ta=X(Math.ceil),qa=X((n,e,t=!1)=>t?Math.floor(n/e):n/e),Ca=X(Math.floor),Aa=X((n,e)=>n-e),za=X((n,e)=>n+e),Fa=X((n,e)=>(n%e+e)%e),Oa=X((n,e)=>n*e);function ds(n,e){let[t,s="0"]=String(n).split("e");return+`${t}e${Number(s)+e}`}function Ba(n,e=0){n=vn(n),e=Math.trunc(vn(e));let t=ds(Math.abs(n),e);if(!(t<=Number.MAX_SAFE_INTEGER))return n;let s=ds(Math.round(t),-e);return n<0?-s:s}var Pa=Object.freeze({__proto__:null,abs:ja,at_least:La,at_most:Ma,ceil:Ta,divided_by:qa,floor:Ca,minus:Aa,plus:za,modulo:Fa,times:Oa,round:Ba}),Ea=/(?:%[0-9A-Fa-f]{2})+/g,Ra=n=>f(n).replace(/\+/g," ").replace(Ea,decodeURIComponent),Da=n=>encodeURIComponent(f(n)).replace(/%20/g,"+"),Wa=n=>encodeURIComponent(f(n)).replace(/%20/g,"+").replace(/[!'()*]/g,e=>"%"+e.charCodeAt(0).toString(16).toUpperCase()),Na=n=>encodeURI(f(n)).replace(/%5B/g,"[").replace(/%5D/g,"]"),hs=/[^\p{M}\p{L}\p{Nd}]+/ug,Va={raw:/\s+/g,default:hs,pretty:/[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/ug,ascii:/[^A-Za-z0-9]+/g,latin:hs,none:null};function Ha(n,e="default",t=!1){n=f(n);let s=Va[e];return s&&(e==="latin"&&(n=Ia(n)),n=n.replace(s,"-").replace(/^-|-$/g,"")),t?n:n.toLowerCase()}function Ia(n){return n.replace(/[àáâãäå]/g,"a").replace(/[æ]/g,"ae").replace(/[ç]/g,"c").replace(/[èéêë]/g,"e").replace(/[ìíîï]/g,"i").replace(/[ð]/g,"d").replace(/[ñ]/g,"n").replace(/[òóôõöø]/g,"o").replace(/[ùúûü]/g,"u").replace(/[ýÿ]/g,"y").replace(/[ß]/g,"ss").replace(/[œ]/g,"oe").replace(/[þ]/g,"th").replace(/[ẞ]/g,"SS").replace(/[Œ]/g,"OE").replace(/[Þ]/g,"TH")}var $a=Object.freeze({__proto__:null,url_decode:Ra,url_encode:Da,cgi_escape:Wa,uri_escape:Na,slugify:Ha}),Ja=pn(function(n,e){let t=A(n),s=x(e)?" ":f(e),i=s.length*Math.max(t.length-1,0);for(let a=0;a<t.length;a++)i+=String(t[a]).length;return this.context.memoryLimit.use(i),Array.prototype.join.call(t,s)}),Ua=pn(function(n){return vs(n)?Pe(n,-1,this.context.ownPropertyOnly):""}),Ga=pn(function(n){return vs(n)?Pe(n,0,this.context.ownPropertyOnly):""}),Xa=pn(function(n){let e=A(n);return this.context.memoryLimit.use(e.length),[...e].reverse()});function*Rs(n,e,t){let s=[],i=A(n);this.context.memoryLimit.use(i.length);for(let a of i)s.push([a,e?yield this.context._getFromScope(a,f(e).split("."),!1):a]);return s.sort((a,r)=>t(a[1],r[1])).map(a=>a[0])}function*Ya(n,e){return yield*Rs.call(this,n,e,yi)}function*Za(n,e){return yield*Rs.call(this,n,e,_i)}var Qa=n=>{let e=x(n)?0:ks(n);return Se(e)?e:0};function*Ka(n,e){let t=[],s=A(n);this.context.memoryLimit.use(s.length);for(let i of s)t.push(yield this.context._getFromScope(i,f(e),!1));return t}function*er(n,e){let t=0,s=A(n);for(let i of s){let a=Number(e?yield this.context._getFromScope(i,f(e),!1):i);t+=Number.isNaN(a)?0:a}return t}function*nr(n,e){let t=A(n);if(this.context.memoryLimit.use(t.length),e=m(e),x(e))return Array.prototype.filter.call(t,i=>!x(m(i)));let s=[];for(let i of t){let a=yield this.context._getFromScope(i,f(e),!1);x(m(a))||s.push(i)}return s}function Ds(n,e=[]){let t=A(n),s=A(e);return this.context.memoryLimit.use(t.length+s.length),Array.prototype.concat.call(t,s)}function tr(n,e){return Ds.call(this,n,[e])}function sr(n,e){let t=A(n);this.context.memoryLimit.use(t.length);let s=[...t];return s.unshift(e),s}function ir(n){let e=A(n);this.context.memoryLimit.use(e.length);let t=[...e];return t.pop(),t}function ar(n){let e=A(n);this.context.memoryLimit.use(e.length);let t=[...e];return t.shift(),t}function rr(n,e,t=1){if(n=m(n),x(n))return[];if(T(n)||(n=f(n)),e=e<0?(T(n)?n.length:vt(n))+e:e,e<0||t<0)return T(n)?[]:"";if(this.context.memoryLimit.use(t),T(n))return Array.prototype.slice.call(n,e,e+t);let s=ve(n,0,e);return n.slice(s,ve(n,s,t))}function*Ws(n,e){return this.context.opts.jekyllWhere?ke.is(e)?yield re(n,e):T(n)?yield Cs(n,e):yield re(n,e):e===void 0?ee(n,this.context):yield re(n,e)}function*Ns(n,e,t,s){e=A(e),this.context.memoryLimit.use(e.length);let i=new N(f(t)).readScopeValue(),a=[];for(let r of e){let l=yield z(i,this.context.spawn(r));(yield Ws.call(this,l,s))===n&&a.push(r)}return a}function*Vs(n,e,t,s){let i=[],a=new O(f(s),this.liquid),r=A(e);this.context.memoryLimit.use(r.length);for(let l of r){this.context.push({[t]:l});let o=yield a.value(this.context);this.context.pop(),ee(o,this.context)===n&&i.push(l)}return i}function*or(n,e,t){return yield*Ns.call(this,!0,n,e,t)}function*lr(n,e,t){return yield*Ns.call(this,!1,n,e,t)}function*cr(n,e,t){return yield*Vs.call(this,!0,n,e,t)}function*dr(n,e,t){return yield*Vs.call(this,!1,n,e,t)}function*hr(n,e){let t=new Map;n=Ee(n);let s=new N(f(e)).readScopeValue();this.context.memoryLimit.use(n.length);for(let i of n){let a=yield z(s,this.context.spawn(i));t.has(a)||t.set(a,[]),t.get(a).push(i)}return[...t.entries()].map(([i,a])=>({name:i,items:a}))}function*ur(n,e,t){let s=new Map,i=new O(f(t),this.liquid);n=Ee(n),this.context.memoryLimit.use(n.length);for(let a of n){this.context.push({[e]:a});let r=yield i.value(this.context);this.context.pop(),s.has(r)||s.set(r,[]),s.get(r).push(a)}return[...s.entries()].map(([a,r])=>({name:a,items:r}))}function*qt(n,e,t){let s=new N(f(e)).readScopeValue(),i=A(n);for(let a=0;a<i.length;a++){let r=yield z(s,this.context.spawn(i[a]));if(yield Ws.call(this,r,t))return[a,i[a]]}}function*Ct(n,e,t){let s=new O(f(t),this.liquid),i=A(n);for(let a=0;a<i.length;a++){this.context.push({[e]:i[a]});let r=yield s.value(this.context);if(this.context.pop(),ee(r,this.context))return[a,i[a]]}}function*pr(n,e,t){return!!(yield*qt.call(this,n,e,t))}function*fr(n,e,t){return!!(yield*Ct.call(this,n,e,t))}function*gr(n,e,t){let s=yield*qt.call(this,n,e,t);return s?s[0]:void 0}function*mr(n,e,t){let s=yield*Ct.call(this,n,e,t);return s?s[0]:void 0}function*wr(n,e,t){let s=yield*qt.call(this,n,e,t);return s?s[1]:void 0}function*br(n,e,t){let s=yield*Ct.call(this,n,e,t);return s?s[1]:void 0}function*yr(n,e){var t;if(n=A(n),this.context.memoryLimit.use(n.length),e=m(e),x(e))return[...new Set(n)];let s=new Set,i=[];for(let a of n){let r=(t=m(yield this.context._getFromScope(a,f(e),!1)))!==null&&t!==void 0?t:null;s.has(r)||(s.add(r),i.push(a))}return i}function _r(n,e=1){if(n=m(n),x(n))return[];T(n)||(n=f(n)),this.context.memoryLimit.use(n.length);let t=[...n].sort(()=>Math.random()-.5);return e===1?t[0]:t.slice(0,e)}var vr=Object.freeze({__proto__:null,join:Ja,last:Ua,first:Ga,reverse:Xa,sort:Ya,sort_natural:Za,size:Qa,map:Ka,sum:er,compact:nr,concat:Ds,push:tr,unshift:sr,pop:ir,shift:ar,slice:rr,where:or,reject:lr,where_exp:cr,reject_exp:dr,group_by:hr,group_by_exp:ur,has:pr,has_exp:fr,find_index:gr,find_index_exp:mr,find:wr,find_exp:br,uniq:yr,sample:_r});function Hs(n,e,t){var s,i;let a=((s=n?.length)!==null&&s!==void 0?s:0)+((i=t?.length)!==null&&i!==void 0?i:0);this.context.memoryLimit.use(a);let r=At(n,this.context.opts,t);return r?(e=m(e),e=x(e)?this.context.opts.dateFormat:f(e),this.context.memoryLimit.use(e.length),ye(r,e,this.context.memoryLimit)):n}function kr(n){return Hs.call(this,n,"%Y-%m-%dT%H:%M:%S%:z")}function xr(n){let e=At(n,this.context.opts,void 0,"en-US");return e?ye(e,"%a, %d %b %Y %H:%M:%S %z",this.context.memoryLimit):n}function Sr(n,e,t){return Is.call(this,n,"%b",e,t)}function jr(n,e,t){return Is.call(this,n,"%B",e,t)}function Is(n,e,t,s){let i=At(n,this.context.opts);if(!i)return n;let a=this.context.memoryLimit;if(t==="ordinal"){let r=i.getDate();return s==="US"?ye(i,`${e} ${r}%q, %Y`,a):ye(i,`${r}%q ${e} %Y`,a)}return ye(i,`%d ${e} %Y`,a)}function At(n,e,t,s=e.locale){let i,a=t??e.timezoneOffset;if(n=m(n),!x(n))return n==="now"||n==="today"?i=new ae(Date.now(),s,a):Se(n)?i=new ae(n*1e3,s,a):w(n)?/^\d+$/.test(n)?i=new ae(+n*1e3,s,a):e.preserveTimezones&&t===void 0?i=ae.createDateFixedToTimezone(n,s):i=new ae(n,s,a):i=new ae(n,s,a),i.valid()?i:void 0}var Lr=Object.freeze({__proto__:null,date:Hs,date_to_xmlschema:kr,date_to_rfc822:xr,date_to_string:Sr,date_to_long_string:jr}),_n=/[\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/gu,us=/[^\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF\s]+/gu;function Mr(n,e){q(arguments.length===2,"append expect 2 arguments");let t=f(n),s=f(e);return this.context.memoryLimit.use(t.length+s.length),t+s}function Tr(n,e){q(arguments.length===2,"prepend expect 2 arguments");let t=f(n),s=f(e);return this.context.memoryLimit.use(t.length+s.length),s+t}function $s(n,e){let t=0;for(let s of n){if(!e.has(s))break;t+=s.length}return t}function Js(n,e,t=0){let s=n.length;for(;s>t;){let i=s-t>=2&&n.codePointAt(s-2)>65535?2:1;if(!e.has(n.slice(s-i,s)))break;s-=i}return s}function qr(n,e){let t=f(n);return this.context.memoryLimit.use(t.length),e?(e=f(e),this.context.memoryLimit.use(e.length),t.slice($s(t,new Set(e)))):t.trimStart()}function Cr(n){let e=f(n);return this.context.memoryLimit.use(e.length),e.toLowerCase()}function Ar(n){let e=f(n);return this.context.memoryLimit.use(e.length),f(e).toUpperCase()}function zr(n,e){let t=f(n);return e=f(e),this.context.memoryLimit.use(t.length+e.length),t.split(e).join("")}function Fr(n,e){let t=f(n);return e=f(e),this.context.memoryLimit.use(t.length+e.length),t.replace(e,"")}function Or(n,e){let t=f(n),s=f(e);this.context.memoryLimit.use(t.length+s.length);let i=t.lastIndexOf(s);return i===-1?t:t.substring(0,i)+t.substring(i+s.length)}function Br(n,e){return n=f(n),this.context.memoryLimit.use(n.length),e?(e=f(e),this.context.memoryLimit.use(e.length),n.slice(0,Js(n,new Set(e)))):n.trimEnd()}function Pr(n,e){let t=f(n);this.context.memoryLimit.use(t.length);let s=f(e);if(s===" "){let a=t.replace(/^[ \t\n\v\f\r]+|[ \t\n\v\f\r]+$/g,"");return a===""?[]:a.split(/[ \t\n\v\f\r]+/)}let i=s===""?Array.from(t):t.split(s);for(;i.length&&i[i.length-1]==="";)i.pop();return i}function Er(n,e){let t=f(n);if(this.context.memoryLimit.use(t.length),e){let s=new Set(f(e));this.context.memoryLimit.use(s.size);let i=$s(t,s);return t.slice(i,Js(t,s,i))}return t.trim()}function Rr(n){let e=f(n);return this.context.memoryLimit.use(e.length),e.replace(/\r?\n/gm,"")}function Dr(n){let e=f(n);return this.context.memoryLimit.use(e.length),e.replace(/\s+/g," ").trim()}function Wr(n){n=f(n),this.context.memoryLimit.use(n.length);let e=ve(n,0,1);return n.slice(0,e).toUpperCase()+n.slice(e).toLowerCase()}function Nr(n,e,t){let s=f(n);e=f(e),t=f(t);let i=e===""?["",...s,""]:s.split(e),a=s.length+(i.length-1)*(t.length-e.length);return this.context.memoryLimit.use(a),i.join(t)}function Vr(n,e,t){let s=f(n);return e=f(e),t=f(t),this.context.memoryLimit.use(s.length+e.length+t.length),s.replace(e,()=>t)}function Hr(n,e,t){let s=f(n),i=f(e),a=f(t);this.context.memoryLimit.use(s.length+i.length+a.length);let r=s.lastIndexOf(i);return r===-1?s:s.substring(0,r)+a+s.substring(r+i.length)}function Ir(n,e=50,t="..."){let s=f(n);return t=f(t),this.context.memoryLimit.use(s.length+t.length),s.length<=e||ve(s,0,e)>=s.length?n:s.slice(0,ve(s,0,Math.max(e-vt(t),0)))+t}function $r(n,e=15,t="..."){let s=f(n);t=f(t),this.context.memoryLimit.use(s.length+t.length),e<=0&&(e=1);let i=Math.floor(e),a=/\S+/g,r=[],l;for(;r.length<i&&(l=a.exec(s));)r.push(l[0]);return r.length<i||a.lastIndex>=s.length?s:r.join(" ")+t}function Jr(n){let e=f(n);return this.context.memoryLimit.use(e.length),e.replace(/\s+/g," ")}function Ur(n,e){let t=f(n);if(this.context.memoryLimit.use(t.length),n=t.trim(),!n)return 0;switch(e){case"cjk":return(n.match(_n)||[]).length+(n.match(us)||[]).length;case"auto":return _n.test(n)?n.match(_n).length+(n.match(us)||[]).length:n.split(/\s+/).length;default:return n.split(/\s+/).length}}function Gr(n,e="and"){let t=A(n);e=f(e);let s=e.length+t.length*2;for(let i=0;i<t.length;i++)s+=f(t[i]).length;switch(this.context.memoryLimit.use(s),t.length){case 0:return"";case 1:return t[0];case 2:return`${t[0]} ${e} ${t[1]}`;default:return`${t.slice(0,-1).join(", ")}, ${e} ${t[t.length-1]}`}}var Xr=Object.freeze({__proto__:null,append:Mr,prepend:Tr,lstrip:qr,downcase:Cr,upcase:Ar,remove:zr,remove_first:Fr,remove_last:Or,rstrip:Br,split:Pr,strip:Er,strip_newlines:Rr,squish:Dr,capitalize:Wr,replace:Nr,replace_first:Vr,replace_last:Hr,truncate:Ir,truncatewords:$r,normalize_whitespace:Jr,number_of_words:Ur,array_to_sentence_string:Gr});function Yr(n){let e=new TextEncoder().encode(n),t="";for(let s=0;s<e.length;s+=32768)t+=String.fromCharCode(...e.subarray(s,s+32768));return btoa(t)}function Zr(n){return new TextDecoder().decode(Uint8Array.from(atob(n),e=>e.charCodeAt(0)))}function Qr(n){if(typeof Buffer<"u"&&Buffer.isBuffer(n))return this.context.memoryLimit.use(n.byteLength),n.toString("base64");let e=f(n);return this.context.memoryLimit.use(e.length),Yr(e)}function Kr(n){let e=f(n);return this.context.memoryLimit.use(e.length),q(eo(e),"invalid base64 provided to base64_decode"),Zr(e)}function eo(n){return n=n.replace(/[\t\n\f\r ]/g,""),n.length%4===0&&(n=n.replace(/==?$/,"")),n.length%4!==1&&/^[A-Za-z0-9+/]*$/.test(n)}var no=Object.freeze({__proto__:null,base64_encode:Qr,base64_decode:Kr});function Us(n){let e=new Uint8Array(n),t="";for(let s=0;s<e.length;s++)t+=e[s].toString(16).padStart(2,"0");return t}function to(n){return S(this,void 0,void 0,function*(){let e=new TextEncoder().encode(n),t=yield crypto.subtle.digest("SHA-256",e);return Us(t)})}function so(n,e){return S(this,void 0,void 0,function*(){let t=new TextEncoder,s=yield crypto.subtle.importKey("raw",t.encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),i=yield crypto.subtle.sign("HMAC",s,t.encode(n));return Us(i)})}function io(n){let e=f(n);return this.context.memoryLimit.use(e.length),to(e)}function ao(n,e){let t=f(n),s=f(e);return this.context.memoryLimit.use(t.length+s.length),so(t,s)}var ro=Object.freeze({__proto__:null,sha256:io,hmac_sha256:ao}),oo=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},ua),Pa),$a),vr),Lr),Xr),no),ro),zs),Qn=class extends j{constructor(e,t,s){super(e,t,s),this.identifier=this.tokenizer.readIdentifier(),this.key=this.identifier.content,this.tokenizer.assert(this.key,"expected variable name"),this.tokenizer.skipBlank(),this.tokenizer.assert(this.tokenizer.peek()==="=",'expected "="'),this.tokenizer.advance(),this.value=new O(this.tokenizer.readFilteredValue(),this.liquid)}*render(e){e.bottom()[this.key]=yield this.value.value(e,this.liquid.options.lenientIf)}*arguments(){yield this.value}*localScope(){yield this.identifier}},ps=["offset","limit","reversed"],Kn=class extends j{constructor(e,t,s,i){super(e,t,s);let a=this.tokenizer.readIdentifier(),r=this.tokenizer.readIdentifier(),l=this.tokenizer.readValue();if(!a.size()||r.content!=="in"||!l)throw new Error(`illegal tag: ${e.getText()}`);this.variable=a.content,this.collection=l,this.hash=new le(this.tokenizer,s.options.keyValueSeparator),this.templates=[],this.elseTemplates=[];let o,h=i.parseStream(t).on("start",()=>o=this.templates).on("tag:else",d=>{Ue(d.args),o=this.elseTemplates}).on("tag:endfor",d=>{Ue(d.args),h.stop()}).on("template",d=>o.push(d)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});h.start()}*render(e,t){let s=this.liquid.renderer,i=Ee(yield z(this.collection,e)),a="continue-"+this.variable+"-"+this.collection.getText();e.push(ce({continue:e.getRegister(a,0)}));let r=yield*this.hash.render(e);if(e.pop(),i=(this.liquid.options.orderedFilterParameters?Object.keys(r).filter(c=>ps.includes(c)):ps.filter(c=>r[c]!==void 0)).reduce((c,u)=>u==="offset"?co(c,r.offset):u==="limit"?ho(c,r.limit,r.offset):lo(c),i),e.setRegister(a,(r.offset||0)+i.length),!i.length){yield s.renderTemplates(this.elseTemplates,e,t);return}let o=e.getRegister("forloops",[]),h=new Ae(i.length,this.collection.getText(),this.variable,o[o.length-1]),d=ce({forloop:h});e.push(d),o.push(h);try{for(let c of i){if(d[this.variable]=c,e.continueCalled=e.breakCalled=!1,yield s.renderTemplates(this.templates,e,t),e.breakCalled)break;d.forloop.next()}}finally{e.continueCalled=e.breakCalled=!1,o.pop(),e.pop()}}*children(){let e=this.templates.slice();return this.elseTemplates&&e.push(...this.elseTemplates),e}*arguments(){yield this.collection;for(let e of Object.values(this.hash.hash))P(e)&&(yield e)}blockScope(){return[this.variable,"forloop"]}};function lo(n){return[...n].reverse()}function co(n,e){return n.slice(Math.max(e,0))}function ho(n,e,t){return e===void 0?n:n.slice(0,Math.max(Number(e)+Math.min(Number(t)||0,0),0))}var et=class extends j{constructor(e,t,s,i){for(super(e,t,s),this.templates=[],this.identifier=this.readVariable(),this.variable=this.identifier.content;t.length;){let a=t.shift();if(we(a)&&a.name==="endcapture")return;this.templates.push(i.parseToken(a,t))}throw new Error(`tag ${e.getText()} not closed`)}readVariable(){let e=this.tokenizer.readIdentifier();if(e.content||(e=this.tokenizer.readQuoted(),e))return e;throw this.tokenizer.error("invalid capture name")}*render(e){let s=yield this.liquid.renderer.renderTemplates(this.templates,e);e.bottom()[this.variable]=s}*children(){return this.templates}*localScope(){yield this.identifier}},nt=class extends j{constructor(e,t,s,i){super(e,t,s),this.branches=[],this.elseTemplates=[],this.value=new O(this.tokenizer.readFilteredValue(),this.liquid),this.elseTemplates=[];let a=[],r=0,l=i.parseStream(t).on("tag:when",o=>{if(r>0)return;a=[];let h=[];for(;!o.tokenizer.end();)h.push(o.tokenizer.readValueOrThrow()),o.tokenizer.skipBlank(),o.tokenizer.peek()===","?o.tokenizer.readTo(","):o.tokenizer.readTo("or");this.branches.push({values:h,templates:a})}).on("tag:else",()=>{r++,a=this.elseTemplates}).on("tag:endcase",()=>l.stop()).on("template",o=>{(a!==this.elseTemplates||r===1)&&a.push(o)}).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});l.start()}*render(e,t){let s=this.liquid.renderer,i=yield m(yield this.value.value(e,e.opts.lenientIf)),a=!1;for(let r of this.branches)for(let l of r.values){let o=yield z(l,e,e.opts.lenientIf);if(yield re(i,o)){yield s.renderTemplates(r.templates,e,t),a=!0;break}}a||(yield s.renderTemplates(this.elseTemplates,e,t))}*arguments(){yield this.value,yield*this.branches.flatMap(e=>e.values)}*children(){let e=this.branches.flatMap(t=>t.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}},tt=class extends j{constructor(e,t,s){super(e,t,s);let i=1;for(;t.length;){let a=t.shift();if(we(a)){if(a.name==="comment")i++;else if(a.name==="endcomment"&&--i===0)return}}throw new Error(`tag ${e.getText()} not closed`)}render(){}},st=class extends j{constructor(e,t,s,i){super(e,t,s);let a=this.tokenizer;for(this.file=zt(a,this.liquid,i),this.currentFile=e.file;!a.end();){a.skipBlank();let r=a.p,l=a.readIdentifier();if((l.content==="with"||l.content==="for")&&(a.skipBlank(),a.peek()!==":")){let o=a.readValue();if(o){let h=a.p,d=a.readIdentifier(),c;d.content==="as"?c=a.readIdentifier():a.p=h;let u={value:o,alias:c&&c.content};l.content==="with"?this.with=u:this.forBinding=u,a.skipBlank(),a.peek()===","&&a.advance();continue}}a.p=r;break}this.hash=new le(a,s.options.keyValueSeparator)}*render(e,t){let{liquid:s,hash:i}=this,a=yield Ft(this.file,e,s);q(a,()=>`illegal file path "${a}"`);let r=e.spawn(),l=r.bottom();if(Ye(l,yield*i.render(e)),this.with){let{value:o,alias:h}=this.with;l[h||a]=yield z(o,e)}if(this.forBinding){let{value:o,alias:h}=this.forBinding,d=Ee(yield z(o,e));l.forloop=new Ae(d.length,o.getText(),h);for(let c of d){l[h]=c;let u=yield s._parsePartialFile(a,r.sync,this.currentFile);yield s.renderer.renderTemplates(u,r,t),l.forloop.next()}}else{let o=yield s._parsePartialFile(a,r.sync,this.currentFile);yield s.renderer.renderTemplates(o,r,t)}}*children(e,t){return e&&w(this.file)?yield this.liquid._parsePartialFile(this.file,t,this.currentFile):[]}partialScope(){if(w(this.file)){let e=Object.keys(this.hash.hash);if(this.with){let{value:t,alias:s}=this.with;w(s)?e.push([s,t]):w(this.file)&&e.push([this.file,t])}if(this.forBinding){let{value:t,alias:s}=this.forBinding;w(s)?e.push([s,t]):w(this.file)&&e.push([this.file,t])}return{name:this.file,isolated:!0,scope:e}}}*arguments(){for(let e of Object.values(this.hash.hash))P(e)&&(yield e);if(this.with){let{value:e}=this.with;P(e)&&(yield e)}if(this.forBinding){let{value:e}=this.forBinding;P(e)&&(yield e)}}};function zt(n,e,t){if(e.options.dynamicPartials){let a=n.readValue();if(n.assert(a,"illegal file path"),a.getText()==="none")return;if(Zn(a)){let r=t.parse($i(a));return fs(r)}return a}let s=[...n.readFileNameTemplate(e.options)],i=fs(t.parseTokens(s));return i==="none"?void 0:i}function fs(n){return n.length===1&&Lt(n[0].token)?n[0].token.getContent():n}function*Ft(n,e,t){return typeof n=="string"?n:Array.isArray(n)?t.renderer.renderTemplates(n,e):yield z(n,e)}var it=class extends j{constructor(e,t,s,i){super(e,t,s);let{tokenizer:a}=e;this.file=zt(a,this.liquid,i),this.currentFile=e.file;let r=a.p;a.readIdentifier().content==="with"?(a.skipBlank(),a.peek()!==":"?this.withVar=a.readValue():a.p=r):a.p=r,this.hash=new le(a,s.options.jekyllInclude||s.options.keyValueSeparator)}*render(e,t){let{liquid:s,hash:i,withVar:a}=this,{renderer:r}=s,l=yield Ft(this.file,e,s);q(l,()=>`illegal file path "${l}"`);let o=e.saveRegister("blocks","blockMode");e.setRegister("blocks",{}),e.setRegister("blockMode",fe.OUTPUT);let h=ce(yield i.render(e));a&&(h[l]=yield z(a,e));let d=yield s._parsePartialFile(l,e.sync,this.currentFile);e.push(e.opts.jekyllInclude?ce({include:h}):h),yield r.renderTemplates(d,e,t),e.pop(),e.restoreRegister(o)}*children(e,t){return e&&w(this.file)?yield this.liquid._parsePartialFile(this.file,t,this.currentFile):[]}partialScope(){if(w(this.file)){let e;return this.liquid.options.jekyllInclude?e=["include"]:(e=Object.keys(this.hash.hash),this.withVar&&e.push([this.file,this.withVar])),{name:this.file,isolated:!1,scope:e}}}*arguments(){yield*Object.values(this.hash.hash).filter(P),P(this.file)&&(yield this.file),P(this.withVar)&&(yield this.withVar)}},at=class extends j{constructor(e,t,s){super(e,t,s),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,t){let s=e.environments;Se(s[this.variable])||(s[this.variable]=0),t.write(f(--s[this.variable]))}*localScope(){yield this.identifier}},rt=class extends j{constructor(e,t,s){super(e,t,s),this.candidates=[];let i=this.tokenizer.p,a=this.tokenizer.readValue();for(this.tokenizer.skipBlank(),a&&(this.tokenizer.peek()===":"?(this.group=a,this.tokenizer.advance()):this.tokenizer.p=i);!this.tokenizer.end();){let r=this.tokenizer.readFilteredValue();this.candidates.push(r),this.tokenizer.readTo(",")}this.tokenizer.assert(this.candidates.length,()=>`empty candidates: "${e.getText()}"`)}*render(e,t){var s;let i=yield z(this.group,e),a=this.group?`cycle:group:${i}`:"cycle:args:"+this.candidates.map(u=>u.getText()).join(","),r=e.getRegister("cycle",{}),l=r[a];l===void 0&&(l=r[a]=0);let o=this.candidates[l];if(l+=1,r[a]=l<this.candidates.length?l:0,!o)return;let h=new O(o,this.liquid),d=yield m(yield h.value(e,!1)),c=this.liquid.options.outputEscape;return c&&!(!((s=h.filters[h.filters.length-1])===null||s===void 0)&&s.raw)&&(d=yield c.call({context:e,token:this.token,liquid:this.liquid},d)),d}*arguments(){yield*this.candidates,this.group&&(yield this.group)}},ot=class extends j{constructor(e,t,s,i){super(e,t,s),this.branches=[];let a=[];i.parseStream(t).on("start",()=>this.branches.push({value:new O(e.tokenizer.readFilteredValue(),this.liquid),templates:a=[]})).on("tag:elsif",r=>{q(!this.elseTemplates,"unexpected elsif after else"),this.branches.push({value:new O(r.tokenizer.readFilteredValue(),this.liquid),templates:a=[]})}).on("tag:else",r=>{Ue(r.args),q(!this.elseTemplates,"duplicated else"),a=this.elseTemplates=[]}).on("tag:endif",function(r){Ue(r.args),this.stop()}).on("template",r=>a.push(r)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)}).start()}*render(e,t){let s=this.liquid.renderer;for(let{value:i,templates:a}of this.branches){let r=yield m(yield i.value(e,e.opts.lenientIf));if(ee(r,e)){yield s.renderTemplates(a,e,t);return}}yield s.renderTemplates(this.elseTemplates||[],e,t)}*children(){let e=this.branches.flatMap(t=>t.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},lt=class extends j{constructor(e,t,s){super(e,t,s),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,t){let s=e.environments;Se(s[this.variable])||(s[this.variable]=0);let i=s[this.variable];s[this.variable]++,t.write(f(i))}*localScope(){yield this.identifier}},ct=class extends j{constructor(e,t,s,i){super(e,t,s),this.file=zt(this.tokenizer,this.liquid,i),this.currentFile=e.file,this.args=new le(this.tokenizer,s.options.keyValueSeparator),this.templates=i.parseTokens(t)}*render(e,t){let{liquid:s,args:i,file:a}=this,{renderer:r}=s;if(a===void 0){e.setRegister("blockMode",fe.OUTPUT),yield r.renderTemplates(this.templates,e,t);return}let l=yield Ft(this.file,e,s);q(l,()=>`illegal file path "${l}"`);let o=yield s._parseLayoutFile(l,e.sync,this.currentFile);e.setRegister("blockMode",fe.STORE);let h=yield r.renderTemplates(this.templates,e),d=e.getRegister("blocks",{});d[""]===void 0&&(d[""]=(c,u)=>u.write(h)),e.setRegister("blockMode",fe.OUTPUT),e.push(ce(yield i.render(e))),yield r.renderTemplates(o,e,t),e.pop()}*children(e){let t=this.templates.slice();return e&&w(this.file)&&t.push(...yield this.liquid._parsePartialFile(this.file,!0,this.currentFile)),t}*arguments(){for(let e of Object.values(this.args.hash))P(e)&&(yield e);P(this.file)&&(yield this.file)}partialScope(){if(w(this.file))return{name:this.file,isolated:!1,scope:Object.keys(this.args.hash)}}},dt=class extends j{constructor(e,t,s,i){super(e,t,s),this.templates=[];let a=/\w+/.exec(e.args);for(this.block=a?a[0]:"";t.length;){let r=t.shift();if(we(r)&&r.name==="endblock")return;let l=i.parseToken(r,t);this.templates.push(l)}throw new Error(`tag ${e.getText()} not closed`)}*render(e,t){let s=this.getBlockRender(e);e.getRegister("blockMode")===fe.STORE?e.getRegister("blocks",{})[this.block]=s:yield s(new Xe,t)}getBlockRender(e){let t=this,{liquid:s,templates:i}=this,a=e.getRegister("blocks",{})[this.block],r=function*(l,o){let h=e.getRegister("blockStack",[]);if(h.includes(t))throw new Error("block tag cannot be nested");h.push(t),e.push(ce({block:l})),yield s.renderer.renderTemplates(i,e,o),e.pop(),h.pop()};return a?(l,o)=>a(new Xe(h=>r(l,h)),o):r}*children(){return this.templates}blockScope(){return["block"]}},ht=class extends j{constructor(e,t,s){for(super(e,t,s),this.tokens=[];t.length;){let i=t.shift();if(we(i)&&i.name==="endraw")return;this.tokens.push(i)}throw new Error(`tag ${e.getText()} not closed`)}render(){return this.tokens.map(e=>e.getText()).join("")}},ut=class extends Ae{constructor(e,t,s,i){super(e,s,i),this.length=e,this.cols=t}row(){return Math.floor(this.i/this.cols)+1}col0(){return this.i%this.cols}col(){return this.col0()+1}col_first(){return this.col0()===0}col_last(){return this.col()===this.cols}},pt=class extends j{constructor(e,t,s,i){super(e,t,s);let a=this.tokenizer.readIdentifier();this.tokenizer.skipBlank();let r=this.tokenizer.readIdentifier(),l=this.tokenizer.readValue();if(r.content!=="in"||!l)throw new Error(`illegal tag: ${e.getText()}`);this.variable=a.content,this.collection=l,this.args=new le(this.tokenizer,s.options.keyValueSeparator),this.templates=[];let o,h=i.parseStream(t).on("start",()=>o=this.templates).on("tag:endtablerow",()=>h.stop()).on("template",d=>o.push(d)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});h.start()}*render(e,t){let s=Ee(yield z(this.collection,e)),i=yield this.args.render(e),a=i.offset||0,r=i.limit===void 0?s.length:Math.max(a+i.limit,0);s=s.slice(Math.max(a,0),r);let l=i.cols||s.length,o=this.liquid.renderer,h=new ut(s.length,l,this.collection.getText(),this.variable),d=ce({tablerowloop:h});e.push(d);try{for(let c=0;c<s.length&&(d[this.variable]=s[c],h.col0()===0&&(h.row()!==1&&t.write("</tr>"),t.write(`<tr class="row${h.row()}">`)),t.write(`<td class="col${h.col()}">`),e.continueCalled=e.breakCalled=!1,yield o.renderTemplates(this.templates,e,t),t.write("</td>"),!e.breakCalled);c++,h.next());s.length&&t.write("</tr>")}finally{e.continueCalled=e.breakCalled=!1,e.pop()}}*children(){return this.templates}*arguments(){yield this.collection;for(let e of Object.values(this.args.hash))P(e)&&(yield e)}blockScope(){return[this.variable,"tablerowloop"]}},ft=class extends j{constructor(e,t,s,i){super(e,t,s),this.branches=[],this.elseTemplates=[];let a=[],r=0;i.parseStream(t).on("start",()=>this.branches.push({value:new O(e.tokenizer.readFilteredValue(),this.liquid),test:fn,templates:a=[]})).on("tag:elsif",l=>{if(r>0){a=[];return}this.branches.push({value:new O(l.tokenizer.readFilteredValue(),this.liquid),test:ee,templates:a=[]})}).on("tag:else",()=>{r++,a=this.elseTemplates}).on("tag:endunless",function(){this.stop()}).on("template",l=>{(a!==this.elseTemplates||r===1)&&a.push(l)}).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)}).start()}*render(e,t){let s=this.liquid.renderer;for(let{value:i,test:a,templates:r}of this.branches){let l=yield m(yield i.value(e,e.opts.lenientIf));if(a(l,e)){yield s.renderTemplates(r,e,t);return}}yield s.renderTemplates(this.elseTemplates,e,t)}*children(){let e=this.branches.flatMap(t=>t.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},gt=class extends j{render(e,t){e.breakCalled=!0}},mt=class extends j{render(e,t){e.continueCalled=!0}},wt=class extends j{constructor(e,t,s){super(e,t,s),this.tokenizer.skipBlank(),this.tokenizer.end()||(this.value=new O(this.tokenizer.readFilteredValue(),this.liquid))}*render(e,t){var s;if(!this.value)return;let i=yield m(yield this.value.value(e,!1)),a=this.liquid.options.outputEscape;a&&!(!((s=this.value.filters[this.value.filters.length-1])===null||s===void 0)&&s.raw)&&(i=yield a.call({context:e,token:this.token,liquid:this.liquid},i)),t.write(i)}*arguments(){this.value&&(yield this.value)}},bt=class extends j{constructor(e,t,s,i){super(e,t,s);let a=this.tokenizer.readLiquidTagTokens(this.liquid.options);this.templates=i.parseTokens(a)}*render(e,t){yield this.liquid.renderer.renderTemplates(this.templates,e,t)}*children(){return this.templates}},yt=class extends j{constructor(e,t,s){if(super(e,t,s),e.args.search(/\n\s*[^#\s]/g)!==-1)throw new Error("every line of an inline comment must start with a '#' character")}render(){}},uo={assign:Qn,for:Kn,capture:et,case:nt,comment:tt,include:it,render:st,decrement:at,increment:lt,cycle:rt,if:ot,layout:ct,block:dt,raw:ht,tablerow:pt,unless:ft,break:gt,continue:mt,echo:wt,liquid:bt,"#":yt},dn=class n{constructor(e={}){this.renderer=new Vn,this.filters=Object.create(null),this.tags=Object.create(null),this.options=pa(e),this.parser=new Z(this),$t(uo,(t,s)=>this.registerTag(s,t)),$t(oo,(t,s)=>this.registerFilter(s,t))}parse(e,t){return new Z(this).parse(e,t)}_render(e,t,s){let i=t instanceof pe?t:new pe(t,this.options,s,{liquid:this});return this.renderer.renderTemplates(e,i)}render(e,t,s){return S(this,void 0,void 0,function*(){return Q(this._render(e,t,Object.assign(Object.assign({},s),{sync:!1})))})}renderSync(e,t,s){return K(this._render(e,t,Object.assign(Object.assign({},s),{sync:!0})))}renderToNodeStream(e,t,s={}){let i=new pe(t,this.options,s,{liquid:this});return this.renderer.renderTemplatesToNodeStream(e,i)}_parseAndRender(e,t,s){let i=this.parse(e);return this._render(i,t,s)}parseAndRender(e,t,s){return S(this,void 0,void 0,function*(){return Q(this._parseAndRender(e,t,Object.assign(Object.assign({},s),{sync:!1})))})}parseAndRenderSync(e,t,s){return K(this._parseAndRender(e,t,Object.assign(Object.assign({},s),{sync:!0})))}_parsePartialFile(e,t,s){return new Z(this).parseFile(e,t,xe.Partials,s)}_parseLayoutFile(e,t,s){return new Z(this).parseFile(e,t,xe.Layouts,s)}_parseFile(e,t,s,i){return new Z(this).parseFile(e,t,s,i)}parseFile(e,t){return S(this,void 0,void 0,function*(){return Q(new Z(this).parseFile(e,!1,t))})}parseFileSync(e,t){return K(new Z(this).parseFile(e,!0,t))}*_renderFile(e,t,s){let i=yield this._parseFile(e,s.sync,s.lookupType);return yield this._render(i,t,s)}renderFile(e,t,s){return S(this,void 0,void 0,function*(){return Q(this._renderFile(e,t,Object.assign(Object.assign({},s),{sync:!1})))})}renderFileSync(e,t,s){return K(this._renderFile(e,t,Object.assign(Object.assign({},s),{sync:!0})))}renderFileToNodeStream(e,t,s){return S(this,void 0,void 0,function*(){let i=yield this.parseFile(e);return this.renderToNodeStream(i,t,s)})}_evalValue(e,t){let s=new O(e,this),i=t instanceof pe?t:new pe(t,this.options,{},{liquid:this});return s.value(i)}evalValue(e,t){return S(this,void 0,void 0,function*(){return Q(this._evalValue(e,t))})}evalValueSync(e,t){return K(this._evalValue(e,t))}registerFilter(e,t){this.filters[e]=t}unregisterFilter(e){delete this.filters[e]}registerTag(e,t){this.tags[e]=C(t)?t:ba(t)}plugin(e){return e.call(this,n)}express(){let e=this,t=!0;return function(s,i,a){if(t){t=!1;let r=$e(this.root);e.options.root.unshift(...r),e.options.layouts.unshift(...r),e.options.partials.unshift(...r)}e.renderFile(s,i).then(r=>a(null,r),a)}}analyze(e,t={}){return S(this,void 0,void 0,function*(){return se(e,t)})}analyzeSync(e,t={}){return ie(e,t)}parseAndAnalyze(e,t,s={}){return S(this,void 0,void 0,function*(){return se(this.parse(e,t),s)})}parseAndAnalyzeSync(e,t,s={}){return ie(this.parse(e,t),s)}variables(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Object.keys(s.variables)})}variablesSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Object.keys(s.variables)}fullVariables(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(s.variables).flatMap(i=>i.map(a=>String(a)))))})}fullVariablesSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(s.variables).flatMap(i=>i.map(a=>String(a)))))}variableSegments(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Array.from(Ne(Object.values(s.variables).flatMap(i=>i.map(a=>a.toArray()))))})}variableSegmentsSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Array.from(Ne(Object.values(s.variables).flatMap(i=>i.map(a=>a.toArray()))))}globalVariables(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Object.keys(s.globals)})}globalVariablesSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Object.keys(s.globals)}globalFullVariables(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(s.globals).flatMap(i=>i.map(a=>String(a)))))})}globalFullVariablesSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(s.globals).flatMap(i=>i.map(a=>String(a)))))}globalVariableSegments(e,t={}){return S(this,void 0,void 0,function*(){let s=yield se(w(e)?this.parse(e):e,t);return Array.from(Ne(Object.values(s.globals).flatMap(i=>i.map(a=>a.toArray()))))})}globalVariableSegmentsSync(e,t={}){let s=ie(w(e)?this.parse(e):e,t);return Array.from(Ne(Object.values(s.globals).flatMap(i=>i.map(a=>a.toArray()))))}};var Rt={"sections/brand-spotlight.liquid":`{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}
<section class="sec{% if section.settings.stone %} sec--stone{% endif %}"><div class="wrap"><div class="head"><div><span class="pill pill--market">{{ 'world.market' | t }}</span><h2 class="d2" style="margin-top:12px"><a href="{{ routes.collections_url }}">{% if ar %}{{ section.settings.title_ar }}{% else %}{{ section.settings.title }}{% endif %}</a></h2></div></div>
<ul class="marks">{%- for b in section.blocks -%}{%- assign mk = 'mark-' | append: b.settings.asset | append: '.webp' -%}<li {{ b.shopify_attributes }}><a href="{{ b.settings.vendor | url_for_vendor }}"><img src="{% if b.settings.logo %}{{ b.settings.logo | image_url: width: 420 }}{% else %}{{ mk | asset_url }}{% endif %}" alt="{{ b.settings.vendor | escape }}" width="210" height="110" loading="lazy"></a></li>{%- endfor -%}</ul></div></section>
{% schema %}{"name": "Brand logos", "settings": [{"type": "text", "id": "title", "label": "Title"}, {"type": "text", "id": "title_ar", "label": "Title, Arabic"}, {"type": "checkbox", "id": "stone", "label": "Grey background", "default": false}], "blocks": [{"type": "brand", "name": "Brand", "settings": [{"type": "text", "id": "vendor", "label": "Brand name, as in Vendor"}, {"type": "image_picker", "id": "logo", "label": "Logo"}, {"type": "text", "id": "asset", "label": "Built-in logo name"}]}], "presets": [{"name": "Brand logos"}]}{% endschema %}
`,"sections/campaign.liquid":`{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}
<section class="sec"><div class="wrap"><div class="ban{% if section.settings.flip %} ban--flip{% endif %}"><picture class="ban__img"><source media="(max-width:899px)" srcset="{% if section.settings.image_m %}{{ section.settings.image_m | image_url: width: 1000 }}{% elsif section.settings.asset_m != blank %}{{ section.settings.asset_m | asset_url }}{% else %}{{ section.settings.asset | asset_url }}{% endif %}"><img src="{% if section.settings.image %}{{ section.settings.image | image_url: width: 1800 }}{% else %}{{ section.settings.asset | asset_url }}{% endif %}" alt="{% if ar %}{{ section.settings.alt_ar }}{% else %}{{ section.settings.alt }}{% endif %}" width="1800" height="1200" loading="lazy"></picture>
<div class="ban__txt"><h2 class="d1" style="font-size:clamp(42px,5.4vw,84px)">{% if ar %}{{ section.settings.rest_ar }} <span class="my">{{ section.settings.my_ar }}</span>{% else %}<span class="my">{{ section.settings.my }}</span> {{ section.settings.rest }}{% endif %}</h2><p class="lede">{% if ar %}{{ section.settings.text_ar }}{% else %}{{ section.settings.text }}{% endif %}</p><a class="btn btn--signal" href="{{ section.settings.link | default: collections[settings.label_collection].url }}">{% if ar %}{{ section.settings.button_ar }}{% else %}{{ section.settings.button }}{% endif %}</a></div></div></div></section>
{% schema %}{"name":"Label campaign banner","settings":[{"type":"image_picker","id":"image","label":"Photo, wide"},{"type":"image_picker","id":"image_m","label":"Photo, phone"},{"type":"text","id":"asset","label":"Built-in photo file"},{"type":"text","id":"asset_m","label":"Built-in phone photo file"},{"type":"text","id":"alt","label":"Photo description"},{"type":"text","id":"alt_ar","label":"Photo description, Arabic"},{"type":"text","id":"my","label":"First word","default":"My"},{"type":"text","id":"my_ar","label":"Highlighted word, Arabic"},{"type":"text","id":"rest","label":"Rest of title"},{"type":"text","id":"rest_ar","label":"Rest of title, Arabic"},{"type":"text","id":"text","label":"Text"},{"type":"text","id":"text_ar","label":"Text, Arabic"},{"type":"text","id":"button","label":"Button"},{"type":"text","id":"button_ar","label":"Button, Arabic"},{"type":"text","id":"link","label":"Link"},{"type":"checkbox","id":"flip","label":"Photo on the other side","default":false}],"presets":[{"name":"Label campaign banner"}]}{% endschema %}
`,"sections/cart-drawer.liquid":`<dialog class="panel panel--end" id="cart" aria-label="{{ 'cart.title' | t }}"><div class="panel__top"><span>{{ 'cart.title' | t }}</span><button class="ibtn" type="button" data-close aria-label="{{ 'a11y.close' | t }}">{% render 'icon', name: 'close' %}</button></div><div class="panel__body" data-lines aria-live="polite"></div><div class="panel__foot" data-foot hidden><p class="tot"><span>{{ 'cart.total' | t }}</span><span data-total></span></p><p class="mute" style="margin-bottom:12px">{{ 'cart.note' | t }}</p><form action="{{ routes.cart_url }}" method="post"><button class="btn btn--full" name="checkout">{{ 'cart.checkout' | t }}</button></form><p style="text-align:center;margin-top:12px"><a class="link" href="{{ routes.cart_url }}">{{ 'cart.view' | t }}</a></p></div></dialog>
{% schema %}{"name":"Bag drawer","settings":[]}{% endschema %}
`,"sections/category-grid.liquid":`{%- comment -%} One real product photo per category {%- endcomment -%}
<section class="sec{% if section.settings.stone %} sec--stone{% endif %}"><div class="wrap"><div class="head"><div><span class="pill pill--market">{{ 'world.market' | t }}</span><h2 class="d2" style="margin-top:12px"><a href="{{ routes.collections_url }}">{{ 'collection.categories' | t }}</a></h2></div></div><div class="row row--cats" tabindex="0" role="group" aria-label="{{ 'collection.categories' | t }}">
{%- for b in section.blocks -%}{%- assign c = b.settings.collection -%}{%- if c != blank -%}{%- assign im = b.settings.image | default: b.settings.product.featured_image -%}{%- if im == blank -%}{%- for p in c.products limit: 12 -%}{%- if p.vendor != settings.label_vendor and p.featured_image -%}{%- assign im = p.featured_image -%}{%- break -%}{%- endif -%}{%- endfor -%}{%- endif -%}<a class="cc" href="{{ c.url }}" {{ b.shopify_attributes }}>{% if im %}<img src="{{ im | image_url: width: 700 }}" alt="" loading="lazy" width="700" height="980">{% endif %}<b>{% render 'collection-copy', handle: c.handle, title: c.title, field: 'title' %}</b></a>{%- endif -%}{%- endfor -%}</div></div></section>
{% schema %}{"name": "Marketplace categories", "settings": [{"type": "checkbox", "id": "stone", "label": "Grey background", "default": true}], "blocks": [{"type": "cat", "name": "Category", "settings": [{"type": "collection", "id": "collection", "label": "Collection"}, {"type": "product", "id": "product", "label": "Product whose photo to show"}, {"type": "image_picker", "id": "image", "label": "Or a photo"}]}], "presets": [{"name": "Marketplace categories"}]}{% endschema %}
`,"sections/footer-group.json":`{
 "type": "footer",
 "name": "Footer",
 "sections": {
  "footer": {
   "type": "footer",
   "settings": {
    "menu": "footer"
   }
  }
 },
 "order": [
  "footer"
 ]
}`,"sections/footer.liquid":`<footer class="ftr"><div class="wrap"><div class="ftr__g">
  <div><img class="logo" src="{{ 'logo-malabisy.png' | asset_url }}" width="2015" height="299" alt="Malabisy" loading="lazy">
  <div class="ftr__n"><h2>{{ 'footer.newsletter' | t }}</h2>{% form 'customer' %}{% if form.posted_successfully? %}<p>{{ 'footer.thanks' | t }}</p>{% else %}<input type="hidden" name="contact[tags]" value="newsletter"><label class="sr" for="nl">{{ 'footer.email' | t }}</label><div class="nl"><input class="field" id="nl" type="email" name="contact[email]" placeholder="{{ 'footer.email' | t }}" required autocomplete="email"><button class="btn btn--signal">{{ 'footer.join' | t }}</button></div>{% endif %}{% endform %}</div></div>
  <nav class="ftr__l" aria-label="{{ 'footer.shop' | t }}"><h2>{{ 'footer.shop' | t }}</h2><ul><li><a href="{{ collections[settings.label_collection].url }}">{{ 'world.label' | t }}</a></li><li><a href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a></li>{%- for l in linklists['main-menu'].links limit: 3 -%}<li><a href="{{ l.url }}">{% render 'name', name: l.title %}</a></li>{%- endfor -%}</ul></nav>
  <nav class="ftr__l" aria-label="{{ 'footer.help' | t }}"><h2>{{ 'footer.help' | t }}</h2><ul>{%- for l in linklists[section.settings.menu].links offset: 1 limit: 5 -%}<li><a href="{{ l.url }}">{% render 'name', name: l.title %}</a></li>{%- endfor -%}</ul></nav>
</div><div class="ftr__b"><span>\xA9 {{ 'now' | date: '%Y' }} Malabisy</span><span class="ftr__s"><a href="https://wa.me/{{ settings.whatsapp }}">WhatsApp</a><a href="{{ settings.instagram }}">Instagram</a><a href="{{ settings.facebook }}">Facebook</a></span><span class="ftr__s">{%- assign fl = linklists[section.settings.menu].links -%}{%- for l in fl -%}{%- if forloop.first or forloop.index > 6 -%}<a href="{{ l.url }}">{% render 'name', name: l.title %}</a>{%- endif -%}{%- endfor -%}</span></div></div></footer>
{% schema %}{"name":"Footer","settings":[{"type":"link_list","id":"menu","label":"Help menu","default":"footer"}]}{% endschema %}
`,"sections/header-group.json":`{"type":"header","name":"Header","sections":{"header":{"type":"header","settings":{"menu":"main-menu"}}},"order":["header"]}
`,"sections/header.liquid":`{%- liquid
  assign world = ''
  if request.page_type == 'product'
    if product.vendor == settings.label_vendor
      assign world = 'label'
    else
      assign world = 'market'
    endif
  elsif request.page_type == 'collection'
    if collection.all_vendors.size == 1 and collection.all_vendors.first == settings.label_vendor
      assign world = 'label'
    else
      assign world = 'market'
    endif
  elsif request.page_type == 'list-collections'
    assign world = 'market'
  endif
  assign label_url = collections[settings.label_collection].url
-%}
<div class="world"><div class="wrap">
  <div class="world__note"><span>{{ 'world.note1' | t }}</span><span>{{ 'world.note2' | t }}</span><span>{{ 'world.note3' | t }}</span></div>
  {%- for l in localization.available_languages -%}{%- if l.iso_code != localization.language.iso_code -%}{%- assign bare = request.path | replace_first: '/ar', '' -%}{%- if request.locale.iso_code != 'ar' -%}{%- assign bare = request.path -%}{%- endif -%}{%- if l.root_url == '/' -%}{%- assign to = bare | default: '/' -%}{%- else -%}{%- assign to = l.root_url | append: bare -%}{%- endif -%}<a class="lang" href="{{ to }}" lang="{{ l.iso_code }}" hreflang="{{ l.iso_code }}">{{ l.endonym_name }}</a>{%- endif -%}{%- endfor -%}
</div></div>
<header class="hdr" data-header><div class="wrap hdr__row">
  <div><button class="ibtn burger" type="button" data-open="mnav" aria-label="{{ 'a11y.menu' | t }}">{% render 'icon', name: 'menu' %}</button>
  <ul class="nav">{%- for l in linklists[section.settings.menu].links -%}<li>{%- if l.links.size > 0 -%}<button type="button" aria-expanded="false" aria-controls="mega-{{ forloop.index }}" data-mega>{% render 'name', name: l.title %}</button><div class="mega" id="mega-{{ forloop.index }}" hidden><div class="wrap mega__in"><div class="mega__col"><a href="{{ l.url }}">{{ 'general.view_all' | t }}: {% render 'name', name: l.title %}</a></div>{%- for c in l.links -%}<div class="mega__col"><a href="{{ c.url }}">{% render 'name', name: c.title %}</a>{%- if c.links.size > 0 -%}<ul>{%- for g in c.links -%}<li><a href="{{ g.url }}">{% render 'name', name: g.title %}</a></li>{%- endfor -%}</ul>{%- endif -%}</div>{%- endfor -%}</div></div>{%- else -%}<a href="{{ l.url }}">{% render 'name', name: l.title %}</a>{%- endif -%}</li>{%- endfor -%}</ul></div>
  <a class="hdr__logo" href="{{ routes.root_url }}">{%- capture xm -%}{% render 'holiday-on' %}{%- endcapture -%}{%- if xm contains '1' -%}<svg class="hat" viewBox="0 0 64 48" aria-hidden="true"><path d="M8 38C12 16 26 4 40 6c10 1 16 8 18 17-6-5-11-5-14-2 5 5 7 11 7 17z" fill="#c4202f"/><path d="M40 6c10 1 16 8 18 17-6-5-11-5-14-2-2-6-5-11-4-15z" fill="#9c1522"/><circle cx="58" cy="26" r="5.5" fill="#fff" stroke="#d9dfe6"/><rect x="3" y="34" width="53" height="11" rx="5.5" fill="#fff" stroke="#d9dfe6"/></svg>{%- endif -%}<img src="{{ 'logo-malabisy.png' | asset_url }}" width="2015" height="299" alt="Malabisy"></a>
  <div class="hdr__act"><button class="ibtn" type="button" data-open="search" aria-label="{{ 'a11y.search' | t }}">{% render 'icon', name: 'search' %}</button><a class="ibtn" href="{{ routes.account_url }}" aria-label="{{ 'a11y.account' | t }}">{% render 'icon', name: 'user' %}</a><a class="ibtn" href="{{ routes.cart_url }}" data-open="cart" aria-label="{{ 'a11y.bag' | t }}">{% render 'icon', name: 'bag' %}<span class="n" data-count{% if cart.item_count == 0 %} hidden{% endif %}>{{ cart.item_count }}</span></a></div>
</div>{%- if xm contains '1' -%}<div class="lights lights--hdr" aria-hidden="true" data-snow></div>{%- endif -%}</header>
{%- if request.page_type != 'index' -%}{% render 'stores', world: world, label_url: label_url %}{%- endif -%}
<dialog class="panel panel--start" id="mnav" aria-label="{{ 'a11y.menu' | t }}"><div class="panel__top"><span>{{ 'a11y.menu' | t }}</span><button class="ibtn" type="button" data-close aria-label="{{ 'a11y.close' | t }}">{% render 'icon', name: 'close' %}</button></div><div class="panel__body"><ul class="mnav"><li><a href="{{ label_url }}">{{ 'world.label' | t }}</a></li><li><a href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a></li>
{%- for l in linklists[section.settings.menu].links -%}<li>{%- if l.links.size > 0 -%}<details><summary>{% render 'name', name: l.title %}<span class="pm" aria-hidden="true"></span></summary><ul><li><a href="{{ l.url }}">{{ 'general.view_all' | t }}</a></li>{%- for c in l.links -%}<li>{%- if c.links.size > 0 -%}<details><summary>{% render 'name', name: c.title %}<span class="pm" aria-hidden="true"></span></summary><ul>{%- for g in c.links -%}<li><a href="{{ g.url }}">{% render 'name', name: g.title %}</a></li>{%- endfor -%}</ul></details>{%- else -%}<a href="{{ c.url }}">{% render 'name', name: c.title %}</a>{%- endif -%}</li>{%- endfor -%}</ul></details>{%- else -%}<a href="{{ l.url }}">{% render 'name', name: l.title %}</a>{%- endif -%}</li>{%- endfor -%}</ul></div></dialog>
<dialog class="panel panel--end" id="search" aria-label="{{ 'search.title' | t }}"><div class="panel__top"><span>{{ 'search.title' | t }}</span><button class="ibtn" type="button" data-close aria-label="{{ 'a11y.close' | t }}">{% render 'icon', name: 'close' %}</button></div><div class="panel__body"><form action="{{ routes.search_url }}" role="search"><label class="sr" for="sq">{{ 'search.title' | t }}</label><input class="field" id="sq" type="search" name="q" autocomplete="off" placeholder="{{ 'search.placeholder' | t }}" data-suggest><input type="hidden" name="type" value="product"></form><div class="sres" data-results aria-live="polite"></div></div></dialog>
{% schema %}{"name":"Header","settings":[{"type":"link_list","id":"menu","label":"Main menu","default":"main-menu"}]}{% endschema %}
`,"sections/helper.liquid":`<button class="help" type="button" data-open="helper">{% render 'icon', name: 'chat' %}{{ 'helper.open' | t }}</button>
<dialog class="panel panel--start" id="helper" aria-label="{{ 'helper.open' | t }}"><div class="panel__top"><span>{{ 'helper.open' | t }}</span><button class="ibtn" type="button" data-close aria-label="{{ 'a11y.close' | t }}">{% render 'icon', name: 'close' %}</button></div><div class="panel__body" data-helper>
<div data-step="1"><h2 class="d3" style="margin-bottom:18px">{{ 'helper.q1' | t }}</h2><div class="hq">{%- assign opts = 'Jackets & Coats:women-jacket-coats:Jackets|Coats,Dresses:women-dresses:Dresses,Tops & T-shirts:women-tops-t-shirt:Tops|Blouses|Shirts,Sets & Outfits:women-sets:Sets,Pants:women-pants:Trousers|Pants|Sweatpants,Footwear:women-footwear:Loafers,Bags:women-bags:,Men:men:,Kids:kids-1:' | split: ',' -%}{%- for o in opts -%}{%- assign x = o | split: ':' -%}<button type="button" data-cat="{{ x[1] }}" data-types="{{ x[2] }}">{% render 'name', name: x[0] %}{% render 'icon', name: 'arrow', flip: true %}</button>{%- endfor -%}</div></div>
<div data-step="2" hidden><h2 class="d3" style="margin-bottom:18px">{{ 'helper.q2' | t }}</h2><div class="hq"><button type="button" data-world="label">{{ 'world.label' | t }}{% render 'icon', name: 'arrow', flip: true %}</button><button type="button" data-world="both">{{ 'helper.both' | t }}{% render 'icon', name: 'arrow', flip: true %}</button></div></div>
<div data-step="3" hidden><h2 class="d3" style="margin-bottom:18px">{{ 'helper.q3' | t }}</h2><div class="hq"><a data-max="1000" href="#">{{ 'helper.b1' | t }}</a><a data-min="1000" data-max="2000" href="#">{{ 'helper.b2' | t }}</a><a data-min="2000" href="#">{{ 'helper.b3' | t }}</a><a href="#">{{ 'helper.b0' | t }}</a></div><p style="margin-top:18px"><button class="link" type="button" data-again>{{ 'helper.back' | t }}</button></p></div>
</div></dialog>
{% schema %}{"name":"Help me choose","settings":[]}{% endschema %}
`,"sections/home-hero.liquid":`{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}
<section class="wrap hero-w">{%- if section.blocks.first.settings.title == blank -%}<h1 class="sr">{% if ar %}\u0645\u0644\u0627\u0628\u064A\u0633\u064A: \u0644\u0628\u0633 \u0633\u062A\u0627\u062A \u0645\u0646 \u0627\u0644\u0644\u064A\u0628\u0644 \u0628\u062A\u0627\u0639\u0646\u0627 \u0648\u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0645\u0635\u0631\u064A\u0629{% else %}Malabisy: our own label and Egyptian fashion brands{% endif %}</h1>{%- endif -%}<div class="sl" data-slider aria-roledescription="carousel"><div class="sl__t">{%- capture xm -%}{% render 'holiday-on' %}{%- endcapture -%}{%- for block in section.blocks -%}{%- if block.type == 'christmas' -%}{%- if xm contains '1' -%}<a class="xm" href="{{ collections[settings.label_collection].url }}" {{ block.shopify_attributes }}><span class="xm__p" aria-hidden="true"><img src="{{ 'xmas-left.webp' | asset_url }}" alt="" width="900" height="1600" loading="lazy"><img src="{{ 'xmas-middle.webp' | asset_url }}" alt="" width="900" height="1600" loading="lazy"><img src="{{ 'xmas-right.webp' | asset_url }}" alt="" width="900" height="1600" loading="lazy"></span><span class="lights" aria-hidden="true"></span><span class="xm__t"><b>{% if ar %}{{ block.settings.title_ar }}{% else %}{{ block.settings.title }}{% endif %}</b></span></a>{%- endif -%}{%- continue -%}{%- endif -%}{%- assign s = block.settings -%}{%- assign wide = s.asset | append: '.webp' -%}{%- assign phone = s.asset | append: '-m.webp' -%}
{%- if s.title == blank -%}<a class="hb" href="{{ s.link | default: collections[settings.label_collection].url }}" {{ block.shopify_attributes }}><picture><source media="(max-width:749px)" srcset="{% if s.image_m %}{{ s.image_m | image_url: width: 1200 }}{% else %}{{ phone | asset_url }}{% endif %}"><img src="{% if s.image %}{{ s.image | image_url: width: 2400 }}{% else %}{{ wide | asset_url }}{% endif %}" width="2400" height="1000" alt="{% if ar %}{{ s.alt_ar }}{% else %}{{ s.alt }}{% endif %}"{% if forloop.first %} fetchpriority="high"{% else %} loading="lazy"{% endif %}></picture></a>{%- continue -%}{%- endif -%}<div class="hero" {{ block.shopify_attributes }}><picture><source media="(max-width:749px)" srcset="{% if s.image_m %}{{ s.image_m | image_url: width: 1080 }}{% else %}{{ phone | asset_url }}{% endif %}"><img src="{% if s.image %}{{ s.image | image_url: width: 2200 }}{% else %}{{ wide | asset_url }}{% endif %}" width="1920" height="1080" style="object-position:50% {{ s.top | default: 20 }}%" alt="{% if ar %}{{ s.alt_ar }}{% else %}{{ s.alt }}{% endif %}"{% if forloop.first %} fetchpriority="high"{% else %} loading="lazy"{% endif %}></picture>
<div class="hero__t"><span class="pill">{{ 'world.label' | t }}</span>{% if forloop.first %}<h1 class="d1">{% else %}<h2 class="d1">{% endif %}{% if ar %}{{ s.title_ar }}{% else %}{{ s.title }}{% endif %}{% if forloop.first %}</h1>{% else %}</h2>{% endif %}<p class="lede">{% if ar %}{{ s.text_ar }}{% else %}{{ s.text }}{% endif %}</p><a class="btn" href="{{ s.link | default: collections[settings.label_collection].url }}">{% if ar %}{{ s.button_ar }}{% else %}{{ s.button }}{% endif %}{% render 'icon', name: 'arrow', flip: true %}</a></div></div>{%- endfor -%}</div></div></section>
{% schema %}{"name": "Main banner slider", "blocks": [{"type": "slide", "name": "Slide", "settings": [{"type": "image_picker", "id": "image", "label": "Photo, wide"}, {"type": "image_picker", "id": "image_m", "label": "Photo, phone"}, {"type": "text", "id": "asset", "label": "Built-in photo name"}, {"type": "range", "id": "top", "min": 0, "max": 100, "step": 5, "unit": "%", "label": "Photo height position", "default": 20}, {"type": "text", "id": "alt", "label": "Photo description"}, {"type": "text", "id": "alt_ar", "label": "Photo description, Arabic"}, {"type": "text", "id": "title", "label": "Title"}, {"type": "text", "id": "title_ar", "label": "Title, Arabic"}, {"type": "text", "id": "text", "label": "Text"}, {"type": "text", "id": "text_ar", "label": "Text, Arabic"}, {"type": "text", "id": "button", "label": "Button", "default": "Shop now"}, {"type": "text", "id": "button_ar", "label": "Button, Arabic", "default": "\u062A\u0633\u0648\u0642\u064A \u062F\u0644\u0648\u0642\u062A\u064A"}, {"type": "text", "id": "link", "label": "Link"}]}, {"type": "christmas", "name": "Christmas slide", "limit": 1, "settings": [{"type": "paragraph", "content": "Shows only while the Christmas look is on in Theme settings."}, {"type": "text", "id": "title", "label": "Title", "default": "Merry Christmas"}, {"type": "text", "id": "title_ar", "label": "Title, Arabic", "default": "\u0643\u0631\u064A\u0633\u0645\u0627\u0633 \u0633\u0639\u064A\u062F"}]}], "presets": [{"name": "Main banner slider", "blocks": [{"type": "slide"}]}]}{% endschema %}
`,"sections/know.liquid":`<section class="sec sec--stone">{%- capture h -%}{{ 'home.faq' | t }}{%- endcapture -%}{% render 'ask', heading: h %}</section>
{% schema %}{"name":"Questions","settings":[],"presets":[{"name":"Questions"}]}{% endschema %}
`,"sections/label-tiles.liquid":`{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}{%- assign base = collections[settings.label_collection] -%}
<section class="sec"><div class="wrap"><div class="head"><div><span class="pill">{{ 'world.label' | t }}</span><h2 class="d2" style="margin-top:12px">{% if ar %}{{ section.settings.title_ar }}{% else %}{{ section.settings.title }}{% endif %}</h2></div></div>
<div class="tiles">{%- for b in section.blocks -%}{%- assign own = collections[b.settings.handle] -%}{%- if own.products_count > 0 -%}{%- assign u = own.url -%}{%- else -%}{%- assign u = base.url | append: '?' | append: b.settings.query -%}{%- endif -%}
{%- capture img -%}{%- if b.settings.image -%}{{ b.settings.image | image_url: width: 900 }}{%- elsif b.settings.asset != blank -%}{{ b.settings.asset | asset_url }}{%- else -%}{%- assign want = b.settings.type -%}{%- assign hit = base.products | where: 'type', want | first -%}{%- if hit -%}{{ hit.featured_image | image_url: width: 900 }}{%- endif -%}{%- endif -%}{%- endcapture -%}
<a class="tile" href="{{ u }}" {{ b.shopify_attributes }}>{% if img != blank %}<img src="{{ img }}" alt="" loading="lazy" width="1000" height="1250">{% endif %}<span class="d3">{% if ar %}{{ b.settings.title_ar }}{% else %}{{ b.settings.title }}{% endif %}<small>{% if ar %}{{ b.settings.text_ar }}{% else %}{{ b.settings.text }}{% endif %}</small></span></a>{%- endfor -%}</div></div></section>
{% schema %}{"name":"Label landing pages","settings":[{"type":"text","id":"title","label":"Title","default":"Start with a piece"},{"type":"text","id":"title_ar","label":"Title, Arabic","default":"\u0627\u0628\u062F\u0626\u064A \u0628\u0642\u0637\u0639\u0629"}],"blocks":[{"type":"tile","name":"Page","settings":[{"type":"text","id":"title","label":"Title"},{"type":"text","id":"title_ar","label":"Title, Arabic"},{"type":"text","id":"text","label":"Text"},{"type":"text","id":"text_ar","label":"Text, Arabic"},{"type":"text","id":"handle","label":"Collection handle"},{"type":"text","id":"query","label":"Filter used until the collection exists"},{"type":"image_picker","id":"image","label":"Photo"},{"type":"text","id":"asset","label":"Built-in photo file"},{"type":"text","id":"type","label":"Or first product of this type"}]}],"presets":[{"name":"Label landing pages"}]}{% endschema %}
`,"sections/main-404.liquid":`<div class="wrap empty" style="padding-block:96px"><h1 class="d1">{{ 'e404.title' | t }}</h1><p class="lede">{{ 'e404.text' | t }}</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn--signal" href="{{ collections[settings.label_collection].url }}">{{ 'world.label' | t }}</a><a class="btn btn--ghost" href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a></div></div>
{% schema %}{"name":"Page not found","settings":[]}{% endschema %}
`,"sections/main-article.liquid":`<article class="wrap pagew sec rte"><h1 class="d2">{{ article.title }}</h1><p class="mute">{{ article.published_at | time_tag: format: 'date' }}</p>{% if article.image %}<img src="{{ article.image | image_url: width: 1400 }}" alt="{{ article.image.alt | escape }}" width="{{ article.image.width }}" height="{{ article.image.height }}">{% endif %}{{ article.content }}</article>
{% schema %}{"name":"Article","settings":[]}{% endschema %}
`,"sections/main-blog.liquid":`<div class="wrap sec"><h1 class="d1">{{ blog.title }}</h1>{%- paginate blog.articles by 12 -%}<div class="grid grid--3" style="margin-top:32px">{%- for a in blog.articles -%}<article>{% if a.image %}<a href="{{ a.url }}"><img src="{{ a.image | image_url: width: 800 }}" alt="" width="800" height="600" loading="lazy"></a>{% endif %}<h2 class="d3" style="margin-top:14px"><a href="{{ a.url }}">{{ a.title }}</a></h2><p class="mute">{{ a.excerpt_or_content | strip_html | truncatewords: 28 }}</p></article>{%- endfor -%}</div>{% render 'pagination', paginate: paginate %}{%- endpaginate -%}</div>
{% schema %}{"name":"Blog","settings":[]}{% endschema %}
`,"sections/main-cart.liquid":`<div class="wrap pagehd"><h1 class="d1" style="font-size:clamp(40px,6vw,88px)">{{ 'cart.title' | t }}</h1></div><div class="wrap sec" style="padding-top:0">{%- if cart.item_count == 0 -%}<div class="empty" style="padding-top:0"><p class="lede">{{ 'cart.empty' | t }}</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn--signal" href="{{ collections[settings.label_collection].url }}">{{ 'world.label' | t }}</a><a class="btn btn--ghost" href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a></div></div>{%- else -%}<form class="cartg" action="{{ routes.cart_url }}" method="post"><div>{%- for i in cart.items -%}<div class="line" style="grid-template-columns:110px 1fr"><a href="{{ i.url }}"><img style="width:110px;height:154px" src="{{ i.image | image_url: width: 240 }}" alt="" width="110" height="154"></a><div class="line__b"><span class="mute">{% if i.vendor == settings.label_vendor %}{{ 'world.label' | t }}{% else %}{{ i.vendor }}{% endif %}</span><a href="{{ i.url }}"><b>{{ i.product.title }}</b></a>{% unless i.product.has_only_default_variant %}<span class="mute">{{ i.variant.title }}</span>{% endunless %}<div class="line__r"><span class="qty"><button type="button" data-line="{{ forloop.index }}" data-q="{{ i.quantity | minus: 1 }}" aria-label="{{ 'a11y.less' | t }}">\u2212</button><input name="updates[]" value="{{ i.quantity }}" readonly aria-label="{{ 'product.quantity' | t }}"><button type="button" data-line="{{ forloop.index }}" data-q="{{ i.quantity | plus: 1 }}" aria-label="{{ 'a11y.more' | t }}">+</button></span><b>{{ i.final_line_price | money_without_trailing_zeros }}</b></div>{%- for d in i.line_level_discount_allocations -%}<span class="exp">{{ d.discount_application.title }} \u2212{{ d.amount | money_without_trailing_zeros }}</span>{%- endfor -%}<button class="link" style="justify-self:start" type="button" data-line="{{ forloop.index }}" data-q="0">{{ 'cart.remove' | t }}</button></div></div>{%- endfor -%}</div><aside>{%- for d in cart.cart_level_discount_applications -%}<p class="exp">{{ d.title }} \u2212{{ d.total_allocated_amount | money_without_trailing_zeros }}</p>{%- endfor -%}<p class="tot"><span>{{ 'cart.total' | t }}</span><span>{{ cart.total_price | money_without_trailing_zeros }}</span></p><p class="mute">{{ 'cart.note' | t }}</p><label class="lbl" for="note">{{ 'cart.order_note' | t }}</label><textarea class="field" style="min-height:80px" id="note" name="note">{{ cart.note }}</textarea><button class="btn btn--signal btn--full" style="margin-top:16px" name="checkout">{{ 'cart.checkout' | t }}</button><ul class="know" style="margin-top:20px"><li><div><b>{{ 'facts.returns' | t }}</b><span>{{ 'facts.returns_text' | t }}</span></div></li><li><div><b>{{ 'facts.cod' | t }}</b><span>{{ 'facts.cod_text' | t }}</span></div></li></ul></aside></form>{%- endif -%}</div>
{% schema %}{"name":"Bag page","settings":[]}{% endschema %}
`,"sections/main-collection.liquid":`{%- liquid
  assign is_label = false
  if collection.all_vendors.size == 1 and collection.all_vendors.first == settings.label_vendor
    assign is_label = true
  endif
  assign per = 36
  if is_label
    assign per = 250
  endif
  if collection.current_vendor
    assign ctitle = collection.current_vendor
  else
    capture ctitle
      render 'collection-copy', handle: collection.handle, title: collection.title, field: 'title'
    endcapture
  endif
  capture cintro
    render 'collection-copy', handle: collection.handle, title: collection.title, field: 'intro'
  endcapture
-%}
{%- paginate collection.products by per -%}
{%- capture xm -%}{% render 'holiday-on' %}{%- endcapture -%}<div class="chead{% if is_label %} chead--label{% if xm contains '1' and collection.image == blank %} chead--red{% endif %}{% endif %}">{%- if is_label -%}{%- liquid
  assign ph = 'head-label.webp'
  assign ty0 = collection.filters | where: 'param_name', 'filter.p.product_type' | first
  assign act = ty0.active_values.first.value | default: ''
  if collection.handle == 'just-landed-by-malabisy' or collection.handle contains 'jackets' or act == 'Jackets' or act == 'Coats'
    assign ph = 'head-winter.webp'
  elsif collection.handle contains 'set' or act == 'Sets'
    assign ph = 'head-sets.webp'
  endif
  if xm contains '1'
    assign ph = ph | replace: 'head-', 'head-red-'
  endif
-%}<div class="chead__ph"><img src="{% if collection.image %}{{ collection.image | image_url: width: 1500 }}{% else %}{{ ph | asset_url }}{% endif %}" alt="" width="1500" height="1111" fetchpriority="high"></div>{%- endif -%}<div class="wrap chead__w">
  <nav class="crumbs" style="padding:0"><a href="{{ routes.root_url }}">{{ 'general.home' | t }}</a><span>/</span>{% if is_label %}<span>{{ 'world.label' | t }}</span>{% else %}<a href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a><span>/</span><span>{{ ctitle }}</span>{% endif %}</nav>
  <h1 class="d1" style="font-size:clamp(40px,6vw,88px)">{{ ctitle }}</h1>
  {%- if collection.description != blank -%}<div class="lede rte">{{ collection.description }}</div>{%- elsif cintro != blank -%}<p class="lede">{{ cintro }}</p>{%- endif -%}
  {%- if is_label -%}{%- assign base = collections[settings.label_collection].url -%}{%- capture types -%}|{{ collection.all_types | join: '|' }}|{%- endcapture -%}{%- assign winter = 'Jackets,Coats,Sets,Sweatpants' | split: ',' -%}<div class="chips"><a href="{{ collections['just-landed-by-malabisy'].url }}"{% if collection.handle == 'just-landed-by-malabisy' and act == '' %} aria-current="true"{% endif %}>{% render 'name', name: 'Just landed' %}</a>{%- for ty in winter -%}{%- capture k -%}|{{ ty }}|{%- endcapture -%}{%- if types contains k -%}<a href="{{ collection.url }}?filter.p.product_type={{ ty | url_encode }}"{% if act == ty %} aria-current="true"{% endif %}>{% render 'name', name: ty %}</a>{%- endif -%}{%- endfor -%}{%- for ty in collection.all_types -%}{%- if ty != blank -%}{%- unless winter contains ty -%}<a href="{{ collection.url }}?filter.p.product_type={{ ty | url_encode }}"{% if act == ty %} aria-current="true"{% endif %}>{% render 'name', name: ty %}</a>{%- endunless -%}{%- endif -%}{%- endfor -%}<a href="{{ base }}"{% if collection.handle == settings.label_collection and act == '' %} aria-current="true"{% endif %}>{{ 'collection.everything' | t }}</a></div>
  {%- else -%}{%- for l in linklists['main-menu'].links -%}{%- for c in l.links -%}{%- if c.url contains collection.url and c.links.size > 0 -%}{%- assign tail = c.url | split: '/' | last -%}{%- if tail == collection.handle -%}<div class="chips">{%- for g in c.links -%}<a href="{{ g.url }}">{% render 'name', name: g.title %}</a>{%- endfor -%}</div>{%- endif -%}{%- endif -%}{%- endfor -%}{%- endfor -%}{%- endif -%}
</div></div>
<div class="tools"><div class="wrap"><button class="fbtn" type="button" data-open="filters">{% render 'icon', name: 'filter' %}{{ 'collection.filter' | t }}{%- assign on = 0 -%}{%- for f in collection.filters -%}{%- assign on = on | plus: f.active_values.size -%}{%- if f.type == 'price_range' -%}{%- if f.min_value.value or f.max_value.value -%}{%- assign on = on | plus: 1 -%}{%- endif -%}{%- endif -%}{%- endfor -%}{% if on > 0 %}<i>{{ on }}</i>{% endif %}</button>
<span class="mute">{% if is_label %}{%- assign seen0 = '|' -%}{%- assign dn = 0 -%}{%- for p in collection.products -%}{%- capture d -%}|{% render 'design-name', title: p.title, part: 'design' %}|{%- endcapture -%}{%- unless seen0 contains d -%}{%- assign seen0 = seen0 | append: d -%}{%- assign dn = dn | plus: 1 -%}{%- endunless -%}{%- endfor -%}{{ 'label.designs' | t: count: dn }}, {{ 'label.pieces' | t: count: collection.products_count }}{% else %}{{ 'collection.items' | t: count: collection.products_count }}{% endif %}</span>
<label><span class="sr">{{ 'collection.sort' | t }}</span><select class="sel" data-sort>{%- assign cur = collection.sort_by | default: collection.default_sort_by -%}{%- for o in collection.sort_options -%}<option value="{{ o.value }}"{% if o.value == cur %} selected{% endif %}>{% render 'name', name: o.name %}</option>{%- endfor -%}</select></label></div></div>
<div class="wrap" style="padding-bottom:var(--section-gap)">
{%- if on > 0 -%}<div class="act">{%- for f in collection.filters -%}{%- for v in f.active_values -%}<a href="{{ v.url_to_remove }}">{% render 'name', name: v.label %} \xD7</a>{%- endfor -%}{%- if f.type == 'price_range' -%}{%- if f.min_value.value or f.max_value.value -%}<a href="{{ f.url_to_remove }}">{% if f.min_value.value %}{{ f.min_value.value | money_without_trailing_zeros }}{% else %}0{% endif %} \u2013 {% if f.max_value.value %}{{ f.max_value.value | money_without_trailing_zeros }}{% else %}+{% endif %} \xD7</a>{%- endif -%}{%- endif -%}{%- endfor -%}<a class="link" style="background:none" href="{{ collection.url }}">{{ 'collection.clear' | t }}</a></div>{%- endif -%}
{%- if collection.products.size == 0 -%}<div class="empty"><p class="d3">{{ 'collection.empty' | t }}</p><a class="btn" href="{{ collection.url }}">{{ 'collection.clear' | t }}</a></div>
{%- else -%}<div class="grid" style="padding-top:28px">
{%- assign seen = '|' -%}
{%- if collection.handle == settings.label_collection and cur == collection.default_sort_by -%}{%- capture fresh -%}|{%- for w in collections['just-landed-by-malabisy'].products -%}{{ w.id }}|{%- endfor -%}{%- endcapture -%}{%- for p in collection.products -%}{%- capture pid -%}|{{ p.id }}|{%- endcapture -%}{%- unless fresh contains pid -%}{%- continue -%}{%- endunless -%}
{%- if p.vendor == settings.label_vendor -%}{%- capture d -%}|{% render 'design-name', title: p.title, part: 'design' %}|{%- endcapture -%}{%- if seen contains d -%}{%- continue -%}{%- endif -%}{%- assign seen = seen | append: d -%}{%- endif -%}
{%- assign ld = 'lazy' -%}{%- if forloop.index <= 4 -%}{%- assign ld = 'eager' -%}{%- endif -%}{% render 'product-card', product: p, loading: ld %}
{%- endfor -%}{%- endif -%}
{%- for p in collection.products -%}
{%- if p.vendor == settings.label_vendor -%}{%- capture d -%}|{% render 'design-name', title: p.title, part: 'design' %}|{%- endcapture -%}{%- if seen contains d -%}{%- continue -%}{%- endif -%}{%- assign seen = seen | append: d -%}{%- endif -%}
{%- assign ld = 'lazy' -%}{%- if forloop.index <= 4 -%}{%- assign ld = 'eager' -%}{%- endif -%}{% render 'product-card', product: p, loading: ld %}
{%- endfor -%}</div>{% render 'pagination', paginate: paginate %}{%- endif -%}
</div>
<dialog class="panel panel--start" id="filters" aria-label="{{ 'collection.filter' | t }}"><div class="panel__top"><span>{{ 'collection.filter' | t }}</span><button class="ibtn" type="button" data-close aria-label="{{ 'a11y.close' | t }}">{% render 'icon', name: 'close' %}</button></div><form class="panel__body" data-filters id="ff">
{%- if collection.current_vendor -%}<input type="hidden" name="q" value="{{ collection.current_vendor | escape }}">{%- endif -%}
{%- for f in collection.filters -%}{%- if is_label and f.label == 'Brand' -%}{%- continue -%}{%- endif -%}<details class="fgrp"{% if f.active_values.size > 0 or forloop.index < 3 %} open{% endif %}><summary>{% render 'name', name: f.label %}<span class="pm" aria-hidden="true"></span></summary>
{%- if f.type == 'price_range' -%}<div style="display:flex;gap:12px;padding-bottom:16px"><label>{{ 'collection.from' | t }}<input class="field" type="number" min="0" name="{{ f.min_value.param_name }}" value="{% if f.min_value.value %}{{ f.min_value.value | divided_by: 100 }}{% endif %}" placeholder="0"></label><label>{{ 'collection.to' | t }}<input class="field" type="number" min="0" name="{{ f.max_value.param_name }}" value="{% if f.max_value.value %}{{ f.max_value.value | divided_by: 100 }}{% endif %}" placeholder="{{ f.range_max | divided_by: 100 }}"></label></div>
{%- else -%}<ul>{%- for v in f.values -%}{%- if v.count > 0 or v.active -%}<li><label class="chk"><input type="checkbox" name="{{ v.param_name }}" value="{{ v.value | escape }}"{% if v.active %} checked{% endif %}>{% render 'name', name: v.label %}<span>{{ v.count }}</span></label></li>{%- endif -%}{%- endfor -%}</ul>{%- endif -%}</details>{%- endfor -%}</form>
<div class="panel__foot"><button class="btn btn--full" form="ff">{{ 'collection.filter' | t }}</button></div></dialog>
{%- endpaginate -%}
<section class="sec sec--stone">{%- capture h -%}{{ 'collection.questions' | t }}{%- endcapture -%}{% render 'ask', heading: h, only: 4 %}</section>
{% schema %}{"name":"Collection","settings":[]}{% endschema %}
`,"sections/main-page.liquid":`{%- case page.handle -%}
{%- when 'returns-and-refund-policy', 'refund-policy' -%}{% render 'policy-returns' %}
{%- when 'shipping-policy', 'shipping' -%}{% render 'policy-shipping' %}
{%- when 'faq' -%}<div class="wrap pagew sec"><h1 class="d2" style="margin-bottom:28px">{{ 'home.faq' | t }}</h1>{% render 'faq' %}</div>
{%- when 'size-chart' -%}<div class="wrap pagew sec"><h1 class="d2">{{ 'size.title' | t }}</h1><p class="lede" style="margin:14px 0 28px">{{ 'size.lede' | t }}</p>{%- capture list -%}{% render 'size-designs' %}{%- endcapture -%}{%- assign ds = list | strip | split: ',' -%}<div class="faq">{%- for d in ds -%}{%- assign x = d | split: '|' -%}<details{% if forloop.first %} open{% endif %}><summary>{% render 'label-name', title: x[1], show: 'design' %}<span class="pm" aria-hidden="true"></span></summary><div class="a">{% render 'size-table', key: x[0] %}</div></details>{%- endfor -%}</div><p class="mute" style="margin-top:24px">{{ 'size.market' | t }}</p><p style="margin-top:12px"><a class="link" href="https://wa.me/{{ settings.whatsapp }}">{{ 'product.ask_size' | t }}</a></p></div>
{%- when 'contact' -%}<div class="wrap pagew sec"><h1 class="d2">{% render 'name', name: 'Contact Us' %}</h1><div class="rte" style="margin-top:14px">{{ page.content }}</div><p style="margin:18px 0"><a class="btn btn--signal" href="https://wa.me/{{ settings.whatsapp }}">{{ 'contact.whatsapp' | t }}</a></p>{% form 'contact' %}{% if form.posted_successfully? %}<p class="exp">{{ 'contact.thanks' | t }}</p>{% endif %}{{ form.errors | default_errors }}<label class="lbl" for="cn">{{ 'contact.name' | t }}</label><input class="field" id="cn" name="contact[name]" autocomplete="name"><label class="lbl" for="ce">{{ 'account.email' | t }}</label><input class="field" id="ce" type="email" name="contact[email]" autocomplete="email" required><label class="lbl" for="cb">{{ 'contact.message' | t }}</label><textarea class="field" id="cb" name="contact[body]" required></textarea><button class="btn" style="margin-top:16px">{{ 'general.send' | t }}</button>{% endform %}</div>
{%- else -%}<div class="wrap pagew sec rte"><h1 class="d2">{% render 'name', name: page.title %}</h1>{{ page.content }}</div>
{%- endcase -%}
{% schema %}{"name":"Page","settings":[]}{% endschema %}
`,"sections/main-product.liquid":`{%- liquid
  assign is_label = false
  if product.vendor == settings.label_vendor
    assign is_label = true
  endif
  capture design
    render 'design-name', title: product.title, part: 'design'
  endcapture
  capture colour
    render 'design-name', title: product.title, part: 'colour'
  endcapture
  assign key = design | handleize
  assign cur = product.selected_or_first_available_variant
-%}
<div class="wrap" data-product>
<nav class="crumbs"><a href="{{ routes.root_url }}">{{ 'general.home' | t }}</a><span>/</span>{% if is_label %}<a href="{{ collections[settings.label_collection].url }}">{{ 'world.label' | t }}</a>{% else %}<a href="{{ routes.collections_url }}">{{ 'world.market' | t }}</a><span>/</span><a href="{{ product.vendor | url_for_vendor }}">{{ product.vendor }}</a>{% endif %}</nav>
<div class="pdp pdp--{% if is_label %}label{% else %}market{% endif %}">
<div class="galw"><div class="gal" tabindex="0" role="group" aria-label="{{ product.title | escape }}">{%- for m in product.media -%}{%- if m.media_type == 'image' -%}<div data-media="{{ m.id }}"><img src="{{ m.preview_image | image_url: width: 1000 }}" srcset="{{ m.preview_image | image_url: width: 600 }} 600w,{{ m.preview_image | image_url: width: 1000 }} 1000w,{{ m.preview_image | image_url: width: 1500 }} 1500w" sizes="(min-width:1000px) 30vw,88vw" width="{{ m.preview_image.width }}" height="{{ m.preview_image.height }}" alt="{% if m.alt != blank and m.alt != product.title %}{{ m.alt | escape }}{% else %}{{ 'product.photo' | t: n: forloop.index, title: product.title }}{% endif %}"{% if forloop.first %} fetchpriority="high"{% else %} loading="lazy"{% endif %}></div>{%- elsif m.media_type == 'video' or m.media_type == 'external_video' -%}<div>{{ m | media_tag }}</div>{%- endif -%}{%- endfor -%}</div>{%- if product.media.size > 1 -%}<div class="thumbs">{%- for m in product.media -%}{%- if m.media_type == 'image' -%}<button type="button" data-thumb="{{ m.id }}" aria-label="{{ 'product.photo' | t: n: forloop.index, title: product.title | escape }}"{% if forloop.first %} aria-current="true"{% endif %}><img src="{{ m.preview_image | image_url: width: 160 }}" alt="" width="64" height="88" loading="lazy"></button>{%- endif -%}{%- endfor -%}</div>{%- endif -%}</div>
<div class="buy">
  <div class="by">{% if is_label %}<span class="pill">{{ 'world.label' | t }}</span><span class="mute">{{ 'label.about' | t }}</span>{% else %}<a class="pill pill--market" href="{{ product.vendor | url_for_vendor }}">{{ product.vendor }}</a><span class="mute">{{ 'market.about' | t: brand: product.vendor }}</span>{% endif %}</div>
  <h1 class="d3">{% if is_label %}{% render 'label-name', title: product.title, show: 'full' %}{% else %}{{ product.title }}{% endif %}</h1>
  <div data-price>{% render 'price', product: product, variant: cur %}</div>
  {%- if is_label -%}{%- capture sib -%}{%- paginate collections[settings.label_collection].products by 250 -%}{%- for p in collections[settings.label_collection].products -%}{%- capture d -%}{% render 'design-name', title: p.title, part: 'design' %}{%- endcapture -%}{%- assign dk = d | handleize -%}{%- if dk == key -%}{%- capture cn -%}{% render 'design-name', title: p.title, part: 'colour' %}{%- endcapture -%}<a href="{{ p.url }}"{% if p.id == product.id %} aria-current="true"{% endif %}><img src="{{ p.featured_image | image_url: width: 160 }}" alt="" width="74" height="104">{% render 'name', name: cn %}</a>{%- endif -%}{%- endfor -%}{%- endpaginate -%}{%- endcapture -%}{%- assign many = sib | split: '<a ' -%}{%- if many.size > 2 -%}<div><p style="font-weight:700;margin-bottom:8px">{{ 'product.other_colours' | t }}</p><div class="sib">{{ sib }}</div></div>{%- endif -%}
  {%- elsif colour != blank -%}<div data-sib="{{ design | escape }}" data-vendor="{{ product.vendor | escape }}" hidden><p style="font-weight:700;margin-bottom:8px">{{ 'product.other_colours' | t }}</p><div class="sib"></div></div>{%- endif -%}
  {%- form 'product', product, id: 'buy', class: 'buy', style: 'position:static' -%}<input type="hidden" name="id" value="{{ cur.id }}">
  {%- unless product.has_only_default_variant -%}{%- for o in product.options_with_values -%}{%- assign oi = forloop.index -%}{%- assign one = false -%}{%- if o.values.size == 1 -%}{%- assign one = true -%}{%- endif -%}<fieldset class="opt"{% if one and o.name != 'Size' %} hidden{% endif %}><legend><span>{% render 'name', name: o.name %}</span></legend><div class="opts">{%- for v in o.values -%}<label><input type="radio" name="opt{{ oi }}" value="{{ v | escape }}"{% if one or product.options_with_values.size > 1 and oi == 1 and o.selected_value == v and o.name != 'Size' %} checked{% endif %}><span>{% render 'name', name: v %}</span></label>{%- endfor -%}</div></fieldset>{%- endfor -%}{%- endunless -%}
  <p class="err" data-err role="alert"></p>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><div class="qty"><button type="button" data-step-q="-1" aria-label="{{ 'a11y.less' | t }}">\u2212</button><input name="quantity" type="number" min="1" value="1" aria-label="{{ 'product.quantity' | t }}"><button type="button" data-step-q="1" aria-label="{{ 'a11y.more' | t }}">+</button></div><button class="btn btn--signal" style="flex:1" type="submit" data-add>{{ 'product.add' | t }}</button></div>
  <button class="btn btn--ghost btn--full" name="buy" type="submit">{{ 'product.buy' | t }}</button>{%- endform -%}
  <ul class="know">{%- if product.tags contains 'fulfilled-by-malabisy' -%}<li>{% render 'icon', name: 'truck' %}<div><b>{{ 'product.express' | t }}</b><span>{{ 'product.express_text' | t }}</span></div></li>{%- endif -%}<li>{% render 'icon', name: 'truck' %}<div><b>{{ 'facts.delivery' | t }}</b><span>{{ 'facts.cost' | t }}: {% if settings.delivery_cost != blank %}{{ settings.delivery_cost }}{% else %}{{ 'facts.cost_text' | t }}{% endif %}</span></div></li><li>{% render 'icon', name: 'back' %}<div><b>{{ 'facts.returns' | t }}</b><span>{{ 'facts.returns_text' | t }}</span></div></li><li>{% render 'icon', name: 'cash' %}<div><b>{{ 'facts.cod' | t }}</b><span>{{ 'facts.cod_text' | t }}</span></div></li></ul>
  <div class="acc">
    {%- capture table -%}{% render 'size-table', key: key %}{%- endcapture -%}{%- assign table = table | strip -%}
    <details open><summary>{{ 'product.size_fit' | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a">{% if is_label and table != blank %}{{ table }}{% endif %}<p style="margin-top:12px"><a class="link" href="https://wa.me/{{ settings.whatsapp }}?text={{ product.title | append: ' ' | append: shop.url | append: product.url | url_encode }}">{{ 'product.ask_size' | t }}</a></p></div></details>
    <details><summary>{{ 'product.details' | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a rte">{{ product.description }}<p class="mute">{{ 'product.sku' | t }}: <span data-sku>{{ cur.sku }}</span></p></div></details>
    <details><summary>{{ 'product.delivery' | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a rte"><p>{{ 'faq.a1' | t }}</p><p>{{ 'faq.a2' | t }} <a href="{{ routes.root_url | append: '/pages/returns-and-refund-policy' | replace: '//', '/' }}">{{ 'returns.title' | t }}</a></p></div></details>
    <details><summary>{{ 'product.reviews' | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a">{% if product.metafields.reviews.rating.value != blank %}<p><b>\u2605 {{ product.metafields.reviews.rating.value }}</b> ({{ product.metafields.reviews.rating_count }})</p>{% else %}<p class="mute">{{ 'product.reviews_none' | t }}</p>{% endif %}{%- for b in section.blocks -%}{%- if b.type == '@app' -%}{% render b %}{%- endif -%}{%- endfor -%}</div></details>
  </div>
</div></div>
<script type="application/json" data-variants>[{%- for v in product.variants -%}{%- capture ph -%}{% render 'price', product: product, variant: v %}{%- endcapture -%}{"id":{{ v.id }},"options":{{ v.options | json }},"available":{{ v.available }},"sku":{{ v.sku | json }},"media":{{ v.featured_media.id | json }},"price_html":{{ ph | json }}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]<\/script>
<div class="sticky"><div data-price>{% render 'price', product: product, variant: cur %}</div><button class="btn btn--signal" type="button" data-add>{{ 'product.add' | t }}</button></div>
</div>
{% schema %}{"name":"Product","settings":[],"blocks":[{"type":"@app"}]}{% endschema %}
`,"sections/main-search.liquid":`<div class="wrap pagehd"><h1 class="d2">{% if search.performed %}{{ 'search.results' | t: count: search.results_count, terms: search.terms }}{% else %}{{ 'search.title' | t }}{% endif %}</h1><form action="{{ routes.search_url }}" role="search" style="display:flex;max-width:640px;margin-top:20px"><label class="sr" for="q2">{{ 'search.title' | t }}</label><input class="field" id="q2" type="search" name="q" value="{{ search.terms | escape }}" placeholder="{{ 'search.placeholder' | t }}"><input type="hidden" name="type" value="product"><button class="btn">{{ 'search.title' | t }}</button></form></div>
<div class="wrap sec" style="padding-top:0">{%- if search.performed -%}{%- paginate search.results by 36 -%}{%- if search.results_count == 0 -%}<p class="lede">{{ 'search.none' | t }}</p>{%- else -%}<div class="grid">{%- assign seen = '|' -%}{%- for r in search.results -%}{%- if r.object_type == 'product' -%}{%- if r.vendor == settings.label_vendor -%}{%- capture d -%}|{% render 'design-name', title: r.title, part: 'design' %}|{%- endcapture -%}{%- if seen contains d -%}{%- continue -%}{%- endif -%}{%- assign seen = seen | append: d -%}{%- endif -%}{% render 'product-card', product: r %}{%- else -%}<a class="link" href="{{ r.url }}">{{ r.title }}</a>{%- endif -%}{%- endfor -%}</div>{% render 'pagination', paginate: paginate %}{%- endif -%}{%- endpaginate -%}{%- endif -%}</div>
{% schema %}{"name":"Search results","settings":[]}{% endschema %}
`,"sections/market-banner.liquid":`{%- comment -%} The brands' ready banners, shown whole {%- endcomment -%}{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}
<section class="{% if section.settings.top %}mtop{% else %}sec{% endif %}"><div class="wrap"><{% if section.settings.top %}h1{% else %}h2{% endif %} class="sr">{% if ar %}\u0639\u0631\u0648\u0636 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633{% else %}Marketplace brand offers{% endif %}</{% if section.settings.top %}h1{% else %}h2{% endif %}>
<div class="sl sl--m" data-slider aria-roledescription="carousel"><div class="sl__t">{%- for block in section.blocks -%}{%- assign s = block.settings -%}{%- assign wide = 'site-' | append: s.asset | append: '.webp' -%}{%- assign phone = 'site-' | append: s.asset | append: '-m.webp' -%}
<a class="hb hb--b" href="{% if s.link != blank %}{{ s.link }}{% else %}{{ s.vendor | url_for_vendor }}{% endif %}" {{ block.shopify_attributes }}><picture><source media="(max-width:749px)" srcset="{% if s.image_m %}{{ s.image_m | image_url: width: 1080 }}{% elsif s.image %}{{ s.image | image_url: width: 1080 }}{% else %}{{ phone | asset_url }}{% endif %}"><img src="{% if s.image %}{{ s.image | image_url: width: 2400 }}{% else %}{{ wide | asset_url }}{% endif %}" width="2400" height="500" alt="{% if ar %}{{ s.alt_ar }}{% else %}{{ s.alt }}{% endif %}"{% unless section.settings.top and forloop.first %} loading="lazy"{% endunless %}></picture></a>{%- endfor -%}</div></div></div></section>
{% schema %}{"name": "Brand banners slider", "settings": [{"type": "checkbox", "id": "top", "label": "First banner on the page", "default": false}], "blocks": [{"type": "brand", "name": "Brand banner", "settings": [{"type": "text", "id": "vendor", "label": "Brand name, as in Vendor"}, {"type": "image_picker", "id": "image", "label": "Banner, 2400 x 500"}, {"type": "image_picker", "id": "image_m", "label": "Banner, phone"}, {"type": "text", "id": "asset", "label": "Built-in banner name"}, {"type": "text", "id": "alt", "label": "Banner words"}, {"type": "text", "id": "alt_ar", "label": "Banner words, Arabic"}, {"type": "text", "id": "link", "label": "Link, if not the brand page"}]}], "presets": [{"name": "Brand banners slider"}]}{% endschema %}
`,"sections/marketplace.liquid":`{%- for l in linklists['main-menu'].links -%}{%- if l.links.size > 0 -%}<section class="sec"><div class="wrap"><div class="head"><h2 class="d2">{% render 'name', name: l.title %}</h2><a class="link" href="{{ l.url }}">{{ 'general.view_all' | t }}</a></div>{%- for c in l.links -%}<div style="margin-bottom:22px"><h3 style="font-size:19px;margin-bottom:8px"><a class="link" href="{{ c.url }}">{% render 'name', name: c.title %}</a></h3><div class="chips" style="flex-wrap:wrap;overflow:visible">{%- for g in c.links -%}<a href="{{ g.url }}">{% render 'name', name: g.title %}</a>{%- endfor -%}</div></div>{%- endfor -%}</div></section>{%- endif -%}{%- endfor -%}
<section class="sec sec--stone"><div class="wrap"><div class="head"><h2 class="d2">{{ 'collection.brands' | t }}</h2></div><ul class="brands">{%- for v in collections.all.all_vendors -%}{%- if v != settings.label_vendor and v != blank -%}<li><a href="{{ v | url_for_vendor }}">{{ v }}</a></li>{%- endif -%}{%- endfor -%}</ul></div></section>
{% schema %}{"name":"Marketplace home","settings":[]}{% endschema %}
`,"sections/product-row.liquid":`{%- assign c = section.settings.collection -%}{%- assign ar = false -%}{%- if request.locale.iso_code == 'ar' -%}{%- assign ar = true -%}{%- endif -%}
{%- if c != blank and c.products_count > 0 -%}
<section class="sec{% if section.settings.stone %} sec--stone{% endif %}"><div class="wrap"><div class="head"><div>{% if section.settings.world == 'label' %}<span class="pill">{{ 'world.label' | t }}</span>{% elsif section.settings.world == 'market' %}<span class="pill pill--market">{{ 'world.market' | t }}</span>{% endif %}<h2 class="d2" style="margin-top:12px"><a href="{{ c.url }}">{% if ar %}{{ section.settings.title_ar }}{% else %}{{ section.settings.title }}{% endif %}</a></h2>{% if section.settings.text != blank %}<p class="lede mute">{% if ar %}{{ section.settings.text_ar }}{% else %}{{ section.settings.text }}{% endif %}</p>{% endif %}</div></div>
<div class="row" tabindex="0" role="group" aria-label="{% if ar %}{{ section.settings.title_ar }}{% else %}{{ section.settings.title }}{% endif %}">
{%- assign seen = '|' -%}{%- assign n = 0 -%}{%- assign w = section.settings.world -%}{%- paginate c.products by 200 -%}
{%- for p in c.products -%}{%- if p.available == false -%}{%- continue -%}{%- endif -%}{%- assign mine = false -%}{%- if p.vendor == settings.label_vendor -%}{%- assign mine = true -%}{%- endif -%}
{%- if w == 'market' and mine -%}{%- continue -%}{%- elsif w == 'label' and mine == false -%}{%- continue -%}{%- endif -%}
{%- capture d -%}|{{ p.vendor | handleize }}:{% if mine %}{% render 'design-name', title: p.title, part: 'design' %}{% else %}{% render 'design-name', title: p.title, part: 'key' %}{% endif %}|{%- endcapture -%}{%- assign bare = p.vendor | handleize | prepend: '|' | append: ':|' -%}
{%- capture same -%}|={{ p.vendor | handleize }}={{ p.title | handleize }}|{%- endcapture -%}{%- if seen contains same -%}{%- continue -%}{%- endif -%}{%- assign seen = seen | append: same -%}{%- if d != bare and seen contains d -%}{%- if mine -%}{%- continue -%}{%- endif -%}{%- else -%}{%- if n >= section.settings.count -%}{%- break -%}{%- endif -%}{%- assign n = n | plus: 1 -%}{%- assign seen = seen | append: d -%}{%- endif -%}
{% render 'product-card', product: p %}{%- endfor -%}{%- endpaginate -%}</div></div></section>
{%- endif -%}
{% schema %}{"name":"Product row","settings":[{"type":"select","id":"world","label":"Store","options":[{"value":"label","label":"Malabisy Label"},{"value":"market","label":"Marketplace"},{"value":"none","label":"No tag"}],"default":"market"},{"type":"collection","id":"collection","label":"Collection"},{"type":"range","id":"count","label":"Products","min":4,"max":16,"step":1,"default":10},{"type":"text","id":"title","label":"Title"},{"type":"text","id":"title_ar","label":"Title, Arabic"},{"type":"text","id":"text","label":"Text"},{"type":"text","id":"text_ar","label":"Text, Arabic"},{"type":"checkbox","id":"stone","label":"Grey background","default":false}],"presets":[{"name":"Product row"}]}{% endschema %}
`,"sections/recommendations.liquid":`<div data-rec="{{ routes.product_recommendations_url | default: '/recommendations/products' }}?section_id={{ section.id }}&product_id={{ product.id }}&limit=8">{%- if recommendations.performed and recommendations.products_count > 0 -%}<section class="sec{% unless product.vendor == settings.label_vendor %} sec--stone{% endunless %}"><div class="wrap"><div class="head"><h2 class="d2">{{ 'product.also' | t }}</h2></div><div class="row" tabindex="0" role="group" aria-label="{{ 'product.also' | t }}">{%- assign seen = '|' -%}{%- for p in recommendations.products -%}{%- if p.vendor == settings.label_vendor -%}{%- capture d -%}|{% render 'design-name', title: p.title, part: 'design' %}|{%- endcapture -%}{%- if seen contains d -%}{%- continue -%}{%- endif -%}{%- assign seen = seen | append: d -%}{%- endif -%}{% render 'product-card', product: p %}{%- endfor -%}</div></div></section>{%- endif -%}</div>
{% schema %}{"name":"Goes well with this","settings":[]}{% endschema %}
`,"sections/stores.liquid":`{%- assign label_url = collections[settings.label_collection].url -%}{% render 'stores', world: '', label_url: label_url, big: true %}
{% schema %}{"name":"Two stores","settings":[],"presets":[{"name":"Two stores"}]}{% endschema %}
`,"snippets/ask.liquid":`{%- comment -%} Questions with a red card and WhatsApp. only: how many to show {%- endcomment -%}
<div class="wrap ask"><div class="ask__c"><h2 class="d2">{{ heading }}</h2><p>{{ 'home.ask' | t }}</p><a class="btn" href="https://wa.me/{{ settings.whatsapp }}">{{ 'contact.whatsapp' | t }}</a></div>{% render 'faq', only: only %}</div>
`,"snippets/collection-copy.liquid":`{%- comment -%} Page names, intros and Google text. field: title | intro | meta {%- endcomment -%}
{%- assign ar = false -%}{%- if request.locale.iso_code == "ar" -%}{%- assign ar = true -%}{%- endif -%}{%- assign ct = "" -%}{%- assign ci = "" -%}
{%- case handle -%}
{%- when "malabisy" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- when "just-landed-by-malabisy" -%}{%- if ar -%}{%- assign ct = "\u0634\u062A\u0627 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0635\u0648\u0641 \u0648\u0633\u0648\u064A\u062F \u0648\u0623\u0637\u0642\u0645 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0645\u0631\u064A\u062D\u0629 \u0645\u0646 \u0627\u0644\u0644\u064A\u0628\u0644 \u0628\u062A\u0627\u0639\u0646\u0627. \u0643\u0644 \u062A\u0635\u0645\u064A\u0645 \u0628\u0643\u0644 \u0623\u0644\u0648\u0627\u0646\u0647." -%}{%- else -%}{%- assign ct = "Winter by Malabisy" -%}{%- assign ci = "Coats, wool and suede jackets, matching sets and soft trousers from our own label. Every design, in every colour." -%}{%- endif -%}
{%- when "malabisy-jackets-coats" -%}{%- if ar -%}{%- assign ct = "\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0635\u0648\u0641 \u0648\u0633\u0648\u064A\u062F \u0648\u062C\u0644\u062F\u060C \u062A\u0635\u0645\u064A\u0645\u0646\u0627 \u0648\u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \u063A\u064A\u0631 \u0647\u0646\u0627." -%}{%- else -%}{%- assign ct = "Jackets and Coats by Malabisy" -%}{%- assign ci = "Trench coats, wool, suede and leather-look jackets, designed by us and sold only here." -%}{%- endif -%}
{%- when "malabisy-tops-blouses" -%}{%- if ar -%}{%- assign ct = "\u062A\u0648\u0628\u0627\u062A \u0648\u0628\u0644\u0648\u0632\u0627\u062A \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0644\u0648\u0632\u0627\u062A \u0648\u062A\u0648\u0628\u0627\u062A \u062A\u0645\u0634\u064A \u0645\u0646 \u0627\u0644\u0634\u063A\u0644 \u0644\u0644\u0633\u0647\u0631\u0629." -%}{%- else -%}{%- assign ct = "Tops and Blouses by Malabisy" -%}{%- assign ci = "Shirts, blouses and tops that go from the office to the evening." -%}{%- endif -%}
{%- when "malabisy-dresses" -%}{%- if ar -%}{%- assign ct = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u0647\u0644\u0629 \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0633\u0647\u0631\u0627\u062A." -%}{%- else -%}{%- assign ct = "Dresses by Malabisy" -%}{%- assign ci = "Easy dresses for work, visits and warm evenings." -%}{%- endif -%}
{%- when "malabisy-sets" -%}{%- if ar -%}{%- assign ct = "\u0623\u0637\u0642\u0645 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0642\u0637\u0639\u062A\u064A\u0646 \u0648\u0642\u0631\u0627\u0631 \u0648\u0627\u062D\u062F. \u0627\u0644\u0628\u0633\u064A\u0647\u0645 \u0633\u0648\u0627 \u0623\u0648 \u0643\u0644 \u0648\u0627\u062D\u062F\u0629 \u0644\u0648\u062D\u062F\u0647\u0627." -%}{%- else -%}{%- assign ct = "Matching Sets by Malabisy" -%}{%- assign ci = "Two pieces, one decision. Wear them together or on their own." -%}{%- endif -%}
{%- when "women" -%}{%- if ar -%}{%- assign ct = "\u0645\u0648\u0636\u0629 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0644\u0628\u0633 \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0634\u0646\u0637 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u0646 \u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0628\u0631\u0627\u0646\u062F\u060C \u0641\u064A \u0623\u0648\u0631\u062F\u0631 \u0648\u0627\u062D\u062F." -%}{%- else -%}{%- assign ct = "Women\u2019s Fashion" -%}{%- assign ci = "Clothing, shoes, bags and accessories from more than 50 brands, in one order." -%}{%- endif -%}
{%- when "women-clothing" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u062A\u0648\u0628\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0644\u0628\u0633 \u0628\u064A\u062A \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0641\u064A \u0645\u0635\u0631." -%}{%- else -%}{%- assign ct = "Women\u2019s Clothing" -%}{%- assign ci = "Tops, dresses, trousers, abayas and homewear from brands across Egypt." -%}{%- endif -%}
{%- when "women-dresses" -%}{%- if ar -%}{%- assign ct = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0641\u0633\u0627\u062A\u064A\u0646 \u064A\u0648\u0645\u064A \u0648\u0633\u0647\u0631\u0629 \u0648\u062A\u0631\u064A\u0643\u0648 \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0643\u062A\u064A\u0631. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0627\u0644\u0633\u0639\u0631." -%}{%- else -%}{%- assign ct = "Women\u2019s Dresses" -%}{%- assign ci = "Day, evening and knitted dresses from many brands. Filter by size, colour and price." -%}{%- endif -%}
{%- when "women-footwear" -%}{%- if ar -%}{%- assign ct = "\u0634\u0648\u0632\u0627\u062A \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0628\u0648\u062A\u0627\u062A \u0648\u0633\u0646\u064A\u0643\u0631\u0632 \u0648\u0643\u0639\u0648\u0628 \u0648\u0644\u0648\u0641\u0631 \u0648\u0634\u0628\u0627\u0634\u0628 \u0644\u0643\u0644 \u064A\u0648\u0645." -%}{%- else -%}{%- assign ct = "Women\u2019s Shoes" -%}{%- assign ci = "Boots, sneakers, heels, loafers and slippers in sizes for every day." -%}{%- endif -%}
{%- when "women-bags" -%}{%- if ar -%}{%- assign ct = "\u0634\u0646\u0637 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0634\u0646\u0637 \u0643\u062A\u0641 \u0648\u062A\u0648\u062A \u0648\u0643\u0631\u0648\u0633 \u0648\u0643\u0644\u0627\u062A\u0634 \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u062E\u0631\u0648\u062C." -%}{%- else -%}{%- assign ct = "Women\u2019s Bags" -%}{%- assign ci = "Shoulder, tote, cross and clutch bags for work and evenings out." -%}{%- endif -%}
{%- when "women-jacket-coats" -%}{%- if ar -%}{%- assign ct = "\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0635\u0648\u0641 \u0648\u062C\u0644\u062F \u0648\u062C\u064A\u0646\u0632 \u0648\u062A\u0631\u0646\u0634 \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629." -%}{%- else -%}{%- assign ct = "Women\u2019s Jackets and Coats" -%}{%- assign ci = "Wool, leather-look, denim and trench styles from several brands." -%}{%- endif -%}
{%- when "men" -%}{%- if ar -%}{%- assign ct = "\u0645\u0648\u0636\u0629 \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u0631\u062C\u0627\u0644\u0629." -%}{%- else -%}{%- assign ct = "Men\u2019s Fashion" -%}{%- assign ci = "Shirts, trousers, sleepwear, shoes and accessories for men." -%}{%- endif -%}
{%- when "men-clothing" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u0648\u064A\u0643 \u0625\u0646\u062F." -%}{%- else -%}{%- assign ct = "Men\u2019s Clothing" -%}{%- assign ci = "Shirts, T-shirts, trousers and jackets for work and weekends." -%}{%- endif -%}
{%- when "men-footwear" -%}{%- if ar -%}{%- assign ct = "\u0634\u0648\u0632\u0627\u062A \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0633\u0646\u064A\u0643\u0631\u0632 \u0648\u0644\u0648\u0641\u0631 \u0648\u0628\u0648\u062A\u0627\u062A \u0648\u0634\u0648\u0632\u0627\u062A \u0643\u0644\u0627\u0633\u064A\u0643." -%}{%- else -%}{%- assign ct = "Men\u2019s Shoes" -%}{%- assign ci = "Sneakers, loafers, boots and classic shoes." -%}{%- endif -%}
{%- when "kids-1" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0623\u0637\u0641\u0627\u0644" -%}{%- assign ci = "\u0644\u0628\u0633 \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u0623\u0648\u0644\u0627\u062F \u0648\u0627\u0644\u0628\u0646\u0627\u062A." -%}{%- else -%}{%- assign ct = "Kids\u2019 Fashion" -%}{%- assign ci = "Clothing, shoes and accessories for boys and girls." -%}{%- endif -%}
{%- when "modestwear" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0645\u062D\u062C\u0628\u0627\u062A" -%}{%- assign ci = "\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0642\u0641\u0627\u0637\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0645\u062D\u062A\u0634\u0645\u0629." -%}{%- else -%}{%- assign ct = "Modestwear" -%}{%- assign ci = "Abayas, kaftans and covered looks." -%}{%- endif -%}
{%- when "malabisy-2" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- when "malabisy-1" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- endcase -%}
{%- if ct == "" -%}{%- assign clean = title | remove: "(Content Collection)" | strip -%}{%- capture ct -%}{%- render "name", name: clean -%}{%- endcapture -%}{%- endif -%}
{%- case field -%}
{%- when "title" -%}{{ ct }}
{%- when "intro" -%}{{ ci }}
{%- when "meta" -%}{%- if ci != "" -%}{{ ci }} {{ "meta.tail" | t }}{%- else -%}{{ "meta.collection" | t: title: ct }}{%- endif -%}
{%- endcase -%}`,"snippets/colour-hex.liquid":`{%- assign c = name | downcase | strip -%}{%- case c -%}
{%- when 'black' -%}#141414{%- when 'white', 'off white', 'off-white' -%}#fbfaf6{%- when 'brown' -%}#5b3a29{%- when 'dark brown' -%}#3b2519{%- when 'caf\xE9', 'cafe' -%}#8a6a52{%- when 'camel' -%}#b98654{%- when 'beige', 'light beige' -%}#d9c8b0{%- when 'greige' -%}#b9afa2{%- when 'navy', 'navy blue' -%}#1f2a44{%- when 'blue' -%}#3563a8{%- when 'baby blue', 'light blue' -%}#a9c8e8{%- when 'grey', 'gray', 'grey melange' -%}#9a9a98{%- when 'pink' -%}#eeb4c4{%- when 'burgundy' -%}#6b1a2b{%- when 'red' -%}#b3261e{%- when 'olive' -%}#6b6b3a{%- when 'green' -%}#3f6b4b{%- when 'deep green' -%}#1f4a3a{%- when 'charcoal grey' -%}#3d3f42{%- when 'chocolate brown' -%}#44291c{%- when 'french blue' -%}#4b78b8{%- when 'havan' -%}#a5713f{%- when 'mint' -%}#b5dcc8{%- when 'silver' -%}#c4c7cc{%- when 'gold' -%}#cfa85a{%- when 'rose', 'dusty pink' -%}#d49a9a{%- when 'coffee' -%}#5a4032{%- when 'nude' -%}#e0bfa6{%- when 'turquoise' -%}#3cb6b0{%- when 'fuchsia', 'fucshia', 'hot pink' -%}#d6257d{%- when 'light yellow' -%}#f6e9a6{%- when 'teal' -%}#1f7376{%- when 'peach blossom' -%}#f0b59f{%- when 'olive green' -%}#5f6538{%- when 'light pink' -%}#f6d3dc{%- when 'light mint', 'mint green' -%}#c4e6d5{%- when 'dark blue', 'midnight blue' -%}#1b2a52{%- when 'lavender' -%}#c8bde6{%- when 'smoky grey', 'smoky', 'dark grey' -%}#5b5e63{%- when 'dark beige', 'taupe', 'tan' -%}#b59a7c{%- when 'sage green' -%}#9caf94{%- when 'wine' -%}#5e1224{%- when 'light grey' -%}#d2d4d6{%- when 'sky blue' -%}#8ec5ec{%- when 'havana' -%}#a5713f{%- when 'royal blue' -%}#2446b8{%- when 'light brown' -%}#a27b5c{%- when 'light green' -%}#a8d5a0{%- when 'lime' -%}#b6d83c{%- when 'black & white' -%}linear-gradient(90deg,#141414 50%,#fbfaf6 50%){%- when 'yellow', 'butter yellow' -%}#f1d976{%- when 'orange' -%}#dd7a35{%- when 'purple' -%}#6d4a8c{%- when 'lilac' -%}#c9b4dd{%- when 'khaki' -%}#a59a72{%- when 'cream', 'ivory' -%}#f3ead7{%- when 'light beige & black' -%}linear-gradient(90deg,#d9c8b0 50%,#141414 50%){%- else -%}linear-gradient(135deg,#c98,#79a,#cb8){%- endcase -%}
`,"snippets/design-name.liquid":`{%- comment -%} "Trench Coat \u2013 Beige" gives design "Trench Coat" and colour "Beige" {%- endcomment -%}
{%- assign t = title | replace: '- ', '\u2013 ' | replace: '  ', ' ' -%}{%- assign parts = t | split: '\u2013' -%}{%- if part == 'colour' -%}{%- if parts.size > 1 -%}{{ parts | last | strip }}{%- endif -%}{%- elsif part == 'key' -%}{%- if parts.size > 1 -%}{%- assign last = parts | last -%}{{ t | remove_last: last | handleize }}{%- endif -%}{%- else -%}{{ parts | first | strip }}{%- endif -%}
`,"snippets/facts.liquid":`<ul class="facts">
  <li><b>{{ 'facts.delivery' | t }}</b><span>{{ 'facts.delivery_text' | t }}</span></li>
  <li><b>{{ 'facts.returns' | t }}</b><span>{{ 'facts.returns_text' | t }}</span></li>
  <li><b>{{ 'facts.cod' | t }}</b><span>{{ 'facts.cod_text' | t }}</span></li>
  <li><b>{{ 'facts.cost' | t }}</b><span>{% if settings.delivery_cost != blank %}{{ settings.delivery_cost }}{% else %}{{ 'facts.cost_text' | t }}{% endif %}</span></li>
</ul>
`,"snippets/faq.liquid":`<div class="faq">{% for i in (1..6) %}{% if only == blank or i <= only %}{% assign q = 'faq.q' | append: i %}{% assign a = 'faq.a' | append: i %}<details{% if i == 1 %} open{% endif %}><summary>{{ q | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a">{{ a | t }}</div></details>{% endif %}{% endfor %}</div>
`,"snippets/holiday-on.liquid":`{%- if settings.holiday -%}{%- assign today = 'now' | date: '%Y%m%d' | plus: 0 -%}{%- assign last = settings.holiday_end | default: '2027-01-08' | remove: '-' | plus: 0 -%}{%- if today <= last -%}1{%- endif -%}{%- endif -%}
`,"snippets/icon.liquid":`<svg class="ico{% if flip %} ico--flip{% endif %}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{%- case name -%}
{%- when 'menu' -%}<path d="M3 6h18M3 12h18M3 18h18"/>{%- when 'close' -%}<path d="m5 5 14 14M19 5 5 19"/>{%- when 'search' -%}<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>{%- when 'bag' -%}<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>{%- when 'user' -%}<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>{%- when 'arrow' -%}<path d="M4 12h16m-6-6 6 6-6 6"/>{%- when 'filter' -%}<path d="M3 7h18M6 12h12M10 17h4"/>{%- when 'truck' -%}<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>{%- when 'back' -%}<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>{%- when 'cash' -%}<path d="M2 6h20v12H2z"/><circle cx="12" cy="12" r="3"/>{%- when 'size' -%}<path d="M2 8h20v8H2zM6 8v4M10 8v5M14 8v4M18 8v5"/>{%- when 'chat' -%}<path d="M4 4h16v12H9l-5 4V4Z"/>{%- endcase -%}</svg>
`,"snippets/json-ld.liquid":`<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
{"@type":"OnlineStore","@id":"{{ shop.url }}/#store","name":"Malabisy","url":"{{ shop.url }}","logo":"https:{{ 'logo-malabisy.png' | asset_url }}","description":{{ 'meta.home_desc' | t | json }},"email":"{{ shop.email }}","address":{"@type":"PostalAddress","addressLocality":"Cairo","addressCountry":"EG"},"contactPoint":{"@type":"ContactPoint","contactType":"customer service","telephone":"+{{ settings.whatsapp }}","availableLanguage":["ar","en"]},"sameAs":[{{ settings.instagram | json }},{{ settings.facebook | json }}],
"hasMerchantReturnPolicy":{"@type":"MerchantReturnPolicy","@id":"{{ shop.url }}/#returns","applicableCountry":"EG","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":{{ settings.return_days | default: 14 }},"returnMethod":"https://schema.org/ReturnByMail","returnFees":"https://schema.org/ReturnFeesCustomerResponsibility"}},
{"@type":"WebSite","@id":"{{ shop.url }}/#site","url":"{{ shop.url }}","name":"Malabisy","inLanguage":"{{ request.locale.iso_code }}","potentialAction":{"@type":"SearchAction","target":"{{ shop.url }}{{ routes.search_url }}?q={search_term_string}","query-input":"required name=search_term_string"}}
{%- if request.page_type == 'product' -%}
,{"@type":"ProductGroup","@id":"{{ canonical_url }}#product","name":{{ product.title | json }},"url":"{{ canonical_url }}","description":{{ product.description | strip_html | strip_newlines | truncate: 900 | json }},"image":[{% for i in product.images limit: 5 %}{{ i | image_url: width: 1200 | prepend: '' | json }}{% unless forloop.last %},{% endunless %}{% endfor %}],"brand":{"@type":"Brand","name":{{ product.vendor | json }}},"category":{{ product.type | json }},"productGroupID":"{{ product.id }}","variesBy":["https://schema.org/size"]
{%- if product.metafields.reviews.rating.value != blank -%},"aggregateRating":{"@type":"AggregateRating","ratingValue":"{{ product.metafields.reviews.rating.value }}","reviewCount":"{{ product.metafields.reviews.rating_count }}"}{%- endif -%}
,"hasVariant":[{%- for v in product.variants -%}{"@type":"Product","name":{{ product.title | append: ' ' | append: v.title | json }},"sku":{{ v.sku | default: v.id | json }},"image":{{ v.featured_image | default: product.featured_image | image_url: width: 1200 | json }},"offers":{"@type":"Offer","url":"{{ shop.url }}{{ v.url }}","price":"{{ v.price | divided_by: 100.0 }}","priceCurrency":"{{ cart.currency.iso_code | default: 'EGP' }}","availability":"https://schema.org/{% if v.available %}InStock{% else %}OutOfStock{% endif %}","itemCondition":"https://schema.org/NewCondition","hasMerchantReturnPolicy":{"@id":"{{ shop.url }}/#returns"},"shippingDetails":{"@type":"OfferShippingDetails","shippingDestination":{"@type":"DefinedRegion","addressCountry":"EG"},"deliveryTime":{"@type":"ShippingDeliveryTime","transitTime":{"@type":"QuantitativeValue","minValue":3,"maxValue":5,"unitCode":"DAY"}}}}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}
{%- elsif request.page_type == 'collection' -%}
,{"@type":"CollectionPage","url":"{{ canonical_url }}","name":{{ collection.title | remove: '(Content Collection)' | strip | json }},"isPartOf":{"@id":"{{ shop.url }}/#site"},"mainEntity":{"@type":"ItemList","numberOfItems":{{ collection.all_products_count }},"itemListElement":[{%- for p in collection.products limit: 24 -%}{"@type":"ListItem","position":{{ forloop.index }},"url":"{{ shop.url }}{{ p.url }}","name":{{ p.title | json }}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}}
{%- endif -%}
{%- if request.page_type == 'index' or page.handle == 'faq' or request.page_type == 'collection' and collection.all_vendors.first == settings.label_vendor -%}
,{"@type":"FAQPage","@id":"{{ canonical_url }}#faq","mainEntity":[{%- for i in (1..6) -%}{%- assign q = 'faq.q' | append: i -%}{%- assign a = 'faq.a' | append: i -%}{"@type":"Question","name":{{ q | t | json }},"acceptedAnswer":{"@type":"Answer","text":{{ a | t | json }}}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}
{%- endif -%}
]}
<\/script>
`,"snippets/label-name.liquid":`{%- comment -%} Malabisy Label product names in Arabic, used when the store has no Arabic translation yet. show: full | design {%- endcomment -%}
{%- capture d -%}{% render "design-name", title: title, part: "design" %}{%- endcapture -%}{%- capture c -%}{% render "design-name", title: title, part: "colour" %}{%- endcapture -%}{%- assign k = d | handleize -%}{%- assign n = "" -%}
{%- if request.locale.iso_code == "ar" -%}{%- case k -%}
{%- when "wool-blend-felt-plain-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0633\u0627\u062F\u0629" -%}
{%- when "gold-buckle-chunky-suede-loafers" -%}{%- assign n = "\u0644\u0648\u0641\u0631 \u0633\u0648\u064A\u062F \u0628\u0625\u0628\u0632\u064A\u0645 \u062F\u0647\u0628\u064A \u0648\u0646\u0639\u0644 \u0633\u0645\u064A\u0643" -%}
{%- when "cotton-off-shoulders-slip-on-summer-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0645\u0643\u0634\u0648\u0641 \u0627\u0644\u0643\u062A\u0641" -%}
{%- when "belted-funnel-neck-zip-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0628\u0633\u0648\u0633\u062A\u0629 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062D\u0632\u0627\u0645" -%}
{%- when "solid-crinkled-linen-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0645\u0643\u0631\u0645\u0634\u0629 \u0637\u0648\u064A\u0644\u0629" -%}
{%- when "solid-asymmetrical-hem-mini-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0642\u0635\u064A\u0631\u0629 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "high-collar-asymmetric-zip-pu-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0635\u0646\u0627\u0639\u064A \u0628\u0633\u0648\u0633\u062A\u0629 \u0645\u0627\u064A\u0644\u0629 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629" -%}
{%- when "wool-blend-felt-plain-toggle-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644 \u0633\u0627\u062F\u0629" -%}
{%- when "wool-blend-felt-solid-belted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u062D\u0632\u0627\u0645" -%}
{%- when "toggle-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "contrast-toggle-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644 \u0644\u0648\u0646\u064A\u0646" -%}
{%- when "suede-cropped-jacket-wide-leg-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0633\u0648\u064A\u062F \u062C\u0627\u0643\u064A\u062A \u0642\u0635\u064A\u0631 \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "wide-leg-suede-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0633\u0648\u064A\u062F \u0648\u0627\u0633\u0639" -%}
{%- when "flap-pocket-cropped-suede-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0642\u0635\u064A\u0631 \u0628\u062C\u064A\u0648\u0628" -%}
{%- when "cape-style-belted-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0643\u064A\u0628 \u0628\u062D\u0632\u0627\u0645" -%}
{%- when "contrast-collar-gabardine-trench-coat" -%}{%- assign n = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u064A\u0627\u0642\u0629 \u0644\u0648\u0646 \u0645\u062E\u062A\u0644\u0641" -%}
{%- when "toggle-front-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "checked-asymmetric-button-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0643\u0627\u0631\u0648\u0647 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "asymmetric-button-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "maternity-lycra-flared-yoga-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u064A\u0648\u062C\u0627 \u0644\u064A\u0643\u0631\u0627 \u0644\u0644\u062D\u0645\u0644" -%}
{%- when "crossover-waist-lycra-flared-yoga-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u064A\u0648\u062C\u0627 \u0644\u064A\u0643\u0631\u0627 \u0628\u0648\u0633\u0637 \u0643\u0631\u0648\u0633" -%}
{%- when "wide-leg-pocket-cotton-sweatpants" -%}{%- assign n = "\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633 \u0642\u0637\u0646 \u0648\u0627\u0633\u0639 \u0628\u062C\u064A\u0648\u0628" -%}
{%- when "pleated-wide-leg-cotton-sweatpants" -%}{%- assign n = "\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633 \u0642\u0637\u0646 \u0648\u0627\u0633\u0639 \u0628\u0643\u0633\u0631\u0627\u062A" -%}
{%- when "striped-asymmetric-button-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0645\u0642\u0644\u0645\u0629 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "striped-frog-closure-cropped-shirt" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0642\u0635\u064A\u0631 \u0645\u0642\u0644\u0645 \u0628\u0623\u0642\u0641\u0627\u0644 \u0645\u0636\u0641\u0631\u0629" -%}
{%- when "checked-toggle-front-cropped-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0642\u0635\u064A\u0631 \u0643\u0627\u0631\u0648\u0647 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "toggle-front-cropped-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0642\u0635\u064A\u0631 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "high-collar-belted-gabardine-trench-coat" -%}{%- assign n = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u062D\u0632\u0627\u0645 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629" -%}
{%- when "fringe-detail-belted-suede-coat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u0633\u0648\u064A\u062F \u0628\u0634\u0631\u0627\u0634\u064A\u0628 \u0648\u062D\u0632\u0627\u0645" -%}
{%- when "solid-open-back-flared-mini-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0642\u0635\u064A\u0631 \u0643\u0644\u0648\u0634 \u0628\u0636\u0647\u0631 \u0645\u0641\u062A\u0648\u062D" -%}
{%- when "solid-structured-peplum-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u064A\u0628\u0644\u0648\u0645 \u0645\u062D\u062F\u062F\u0629" -%}
{%- when "solid-single-button-tailored-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0643\u0644\u0627\u0633\u064A\u0643 \u0628\u0632\u0631\u0627\u0631 \u0648\u0627\u062D\u062F" -%}
{%- when "solid-wide-leg-tailored-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u0644\u0627\u0633\u064A\u0643 \u0648\u0627\u0633\u0639" -%}
{%- when "solid-tiered-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0637\u0648\u064A\u0644\u0629 \u0628\u0637\u0628\u0642\u0627\u062A" -%}
{%- when "solid-button-front-sleeveless-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0646 \u063A\u064A\u0631 \u0643\u0645" -%}
{%- when "teddy-fur-solid-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0641\u0631\u0648 \u062A\u064A\u062F\u064A" -%}
{%- when "wool-blend-felt-solid-toggle-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "suede-plain-sleeveless-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629" -%}
{%- when "suede-solid-button-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0633\u0648\u064A\u062F \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-plain-poncho" -%}{%- assign n = "\u0628\u0648\u0646\u0634\u0648 \u0633\u0648\u064A\u062F" -%}
{%- when "solid-linen-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0637\u0648\u064A\u0644\u0629" -%}
{%- when "solid-linen-wide-leg-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "solid-tie-front-wrap-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0644\u0641 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "solid-split-neck-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u0628\u0641\u062A\u062D\u0629 \u0631\u0642\u0628\u0629" -%}
{%- when "solid-v-neck-sleeveless-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0628\u0641\u062A\u062D\u0629 V \u0645\u0646 \u063A\u064A\u0631 \u0643\u0645" -%}
{%- when "solid-wide-leg-linen-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639 \u0633\u0627\u062F\u0629" -%}
{%- when "solid-tie-front-skirt-set" -%}{%- assign n = "\u0637\u0642\u0645 \u062C\u064A\u0628\u0629 \u0648\u062A\u0648\u0628 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "wrap-side-tie-linen-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0644\u0641 \u0628\u0631\u0628\u0627\u0637 \u062C\u0646\u0628" -%}
{%- when "solid-asymmetrical-linen-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "lace-up-linen-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637" -%}
{%- when "solid-pleated-front-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0628\u0643\u0633\u0631\u0627\u062A \u0623\u0645\u0627\u0645\u064A\u0629" -%}
{%- when "solid-button-front-shirt-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0642\u0645\u064A\u0635 \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "solid-tie-front-long-sleeve-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644 \u0648\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "minimal-elastic-back-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "minimal-back-elastic-linen-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "solid-bow-strapless-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u0645\u0646 \u063A\u064A\u0631 \u062D\u0645\u0627\u0644\u0627\u062A \u0628\u0641\u064A\u0648\u0646\u0643\u0629" -%}
{%- when "minimal-linen-shorts" -%}{%- assign n = "\u0634\u0648\u0631\u062A \u0643\u062A\u0627\u0646" -%}
{%- when "solid-tie-front-linen-crop-top" -%}{%- assign n = "\u0643\u0631\u0648\u0628 \u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "chiffon-slip-on-asymmetric-mini-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0634\u064A\u0641\u0648\u0646 \u0642\u0635\u064A\u0631\u0629 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "solid-drawstring-linen-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637 \u0648\u0633\u0637" -%}
{%- when "gabardine-waist-pleated-button-down-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u0632\u0631\u0627\u064A\u0631 \u0648\u0643\u0633\u0631\u0627\u062A \u0648\u0633\u0637" -%}
{%- when "solid-open-back-bow-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0636\u0647\u0631 \u0645\u0641\u062A\u0648\u062D \u0648\u0641\u064A\u0648\u0646\u0643\u0629" -%}
{%- when "solid-tie-shoulder-fitted-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0645\u062D\u062F\u062F\u0629 \u0628\u0631\u0628\u0627\u0637 \u0643\u062A\u0641" -%}
{%- when "solid-tailored-vest-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0641\u064A\u0633\u062A \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u0644\u0627\u0633\u064A\u0643" -%}
{%- when "solid-asymmetric-linen-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "minimal-back-elastic-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0633\u0627\u062F\u0629 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "solid-tie-front-linen-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "solid-lace-up-linen-short-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0634\u0648\u0631\u062A \u0648\u0631\u0628\u0627\u0637" -%}
{%- when "cotton-one-shoulder-asymmetric-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u0643\u062A\u0641 \u0648\u0627\u062D\u062F \u0648\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "poplin-front-tie-peplum-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0628\u0644\u064A\u0646 \u0628\u064A\u0628\u0644\u0648\u0645 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "lace-up-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637" -%}
{%- when "linen-wrap-top-wide-leg-pants-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u062A\u0648\u0628 \u0644\u0641 \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "linen-wrap-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0644\u0641" -%}
{%- when "wool-blend-felt-plain-two-button-long-coat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u062C\u0648\u062E \u0635\u0648\u0641 \u0637\u0648\u064A\u0644 \u0628\u0632\u0631\u0627\u0631\u064A\u0646" -%}
{%- when "wool-blend-felt-double-breasted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0635\u0641\u064A\u0646 \u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-solid-poncho" -%}{%- assign n = "\u0628\u0648\u0646\u0634\u0648 \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629" -%}
{%- when "suede-solid-button-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "wool-solid-turtle-neck-pullover" -%}{%- assign n = "\u0628\u0644\u0648\u0641\u0631 \u0635\u0648\u0641 \u0647\u0627\u064A \u0643\u0648\u0644" -%}
{%- when "wool-blend-felt-plain-overcoat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u062C\u0648\u062E \u0635\u0648\u0641 \u0648\u0627\u0633\u0639" -%}
{%- when "wool-blend-felt-plain-double-breasted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0633\u0627\u062F\u0629 \u0628\u0635\u0641\u064A\u0646 \u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-plain-button-up-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629 \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "linen-wrap-front-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0644\u0641" -%}
{%- when "linen-long-sleeve-cropped-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0642\u0635\u064A\u0631\u0629 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644" -%}
{%- when "poplin-elegant-balloon-sleeve-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0628\u0644\u064A\u0646 \u0628\u0643\u0645 \u0628\u0627\u0644\u0648\u0646" -%}
{%- when "synthetic-boho-cropped-wrap-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0647\u0648 \u0642\u0635\u064A\u0631\u0629 \u0644\u0641" -%}
{%- when "cotton-mock-neck-with-twist-knot-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0639\u0642\u062F\u0629" -%}
{%- when "cotton-feminine-one-shoulder-summer-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u0643\u062A\u0641 \u0648\u0627\u062D\u062F" -%}
{%- when "linen-wide-leg-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0628\u0642\u0635\u0629 \u0648\u0627\u0633\u0639\u0629" -%}
{%- when "linen-long-sleeves-relaxed-textured-shirt" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644" -%}
{%- when "linen-buttoned-casual-shirt-with-front-pockets" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0643\u062A\u0627\u0646 \u0643\u0627\u062C\u0648\u0627\u0644 \u0628\u062C\u064A\u0648\u0628 \u0623\u0645\u0627\u0645\u064A\u0629" -%}
{%- endcase -%}{%- endif -%}
{%- if n == "" -%}{%- if show == "design" -%}{{ d }}{%- else -%}{{ title }}{%- endif -%}{%- elsif show == "design" or c == "" -%}{{ n }}{%- else -%}{{ n }} \u2013 {% render "name", name: c %}{%- endif -%}`,"snippets/name.liquid":`{%- comment -%} Arabic for the menu, category, filter and colour names. Shows the original when there is no match. {%- endcomment -%}
{%- if request.locale.iso_code == "ar" -%}{%- case name -%}
{%- when "Women" -%}\u0633\u062A\u0627\u062A
{%- when "Men" -%}\u0631\u062C\u0627\u0644\u064A
{%- when "Kids" -%}\u0623\u0637\u0641\u0627\u0644
{%- when "Boys" -%}\u0623\u0648\u0644\u0627\u062F
{%- when "Girls" -%}\u0628\u0646\u0627\u062A
{%- when "Clothing" -%}\u0644\u0628\u0633
{%- when "All Women Clothing" -%}\u0643\u0644 \u0644\u0628\u0633 \u0627\u0644\u0633\u062A\u0627\u062A
{%- when "Tops & T-shirts" -%}\u062A\u0648\u0628\u0627\u062A \u0648\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "Shirts & Blouses" -%}\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0644\u0648\u0632\u0627\u062A
{%- when "Hoodies & Sweatshirts" -%}\u0647\u0648\u062F\u064A\u0632 \u0648\u0633\u0648\u064A\u062A \u0634\u064A\u0631\u062A
{%- when "Hoodies & Sweatshirt" -%}\u0647\u0648\u062F\u064A\u0632 \u0648\u0633\u0648\u064A\u062A \u0634\u064A\u0631\u062A
{%- when "Jackets & Coats" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641
{%- when "Vests & Blazers" -%}\u0641\u064A\u0633\u062A\u0627\u062A \u0648\u0628\u0644\u064A\u0632\u0631\u0627\u062A
{%- when "Pullovers" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A
{%- when "Cardigans & Kimonos" -%}\u0643\u0627\u0631\u062F\u064A\u062C\u0627\u0646 \u0648\u0643\u064A\u0645\u0648\u0646\u0648
{%- when "Abaya & kaftan" -%}\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0642\u0641\u0627\u0637\u064A\u0646
{%- when "Dresses" -%}\u0641\u0633\u0627\u062A\u064A\u0646
{%- when "Sets & Outfits" -%}\u0623\u0637\u0642\u0645
{%- when "Jumpsuits" -%}\u062C\u0645\u0628\u0633\u0648\u062A
{%- when "Jeans" -%}\u062C\u064A\u0646\u0632
{%- when "Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644
{%- when "Skirts" -%}\u062C\u064A\u0628\u0627\u062A
{%- when "Shorts" -%}\u0634\u0648\u0631\u062A\u0627\u062A
{%- when "Lingerie & Nightwear" -%}\u0644\u0627\u0646\u062C\u064A\u0631\u064A \u0648\u0644\u0628\u0633 \u0646\u0648\u0645
{%- when "Homewear & Sleepwear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0646\u0648\u0645
{%- when "Basics & Undergarments" -%}\u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0648\u0645\u0644\u0627\u0628\u0633 \u062F\u0627\u062E\u0644\u064A\u0629
{%- when "Activewear" -%}\u0644\u0628\u0633 \u0631\u064A\u0627\u0636\u064A
{%- when "Maternity" -%}\u0644\u0628\u0633 \u062D\u0645\u0644
{%- when "Swimwear & Beachwear" -%}\u0645\u0627\u064A\u0648\u0647\u0627\u062A \u0648\u0644\u0628\u0633 \u0628\u062D\u0631
{%- when "Footwear" -%}\u0634\u0648\u0632\u0627\u062A
{%- when "All Footwear" -%}\u0643\u0644 \u0627\u0644\u0634\u0648\u0632\u0627\u062A
{%- when "Ballerinas & Loafers" -%}\u0628\u0627\u0644\u064A\u0631\u064A\u0646\u0627 \u0648\u0644\u0648\u0641\u0631
{%- when "Sneakers" -%}\u0633\u0646\u064A\u0643\u0631\u0632
{%- when "Boots" -%}\u0628\u0648\u062A\u0627\u062A
{%- when "Slippers & Mules" -%}\u0634\u0628\u0627\u0634\u0628 \u0648\u0645\u064A\u0648\u0644\u0632
{%- when "Sandals" -%}\u0635\u0646\u0627\u062F\u0644
{%- when "High Heels" -%}\u0643\u0639\u0628 \u0639\u0627\u0644\u064A
{%- when "Classic Shoes" -%}\u0634\u0648\u0632\u0627\u062A \u0643\u0644\u0627\u0633\u064A\u0643
{%- when "Bags" -%}\u0634\u0646\u0637
{%- when "All Bags" -%}\u0643\u0644 \u0627\u0644\u0634\u0646\u0637
{%- when "Shoulder Bags" -%}\u0634\u0646\u0637 \u0643\u062A\u0641
{%- when "Hand Bags" -%}\u0634\u0646\u0637 \u064A\u062F
{%- when "Tote Bags" -%}\u062A\u0648\u062A \u0628\u0627\u062C
{%- when "Cross Bags" -%}\u0634\u0646\u0637 \u0643\u0631\u0648\u0633
{%- when "Clutches" -%}\u0643\u0644\u0627\u062A\u0634
{%- when "Waist Bags" -%}\u0634\u0646\u0637 \u0648\u0633\u0637
{%- when "Backpacks" -%}\u0634\u0646\u0637 \u0636\u0647\u0631
{%- when "Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A
{%- when "Hijab" -%}\u062D\u062C\u0627\u0628
{%- when "Scarves & Veils" -%}\u0637\u0631\u062D \u0648\u0625\u064A\u0634\u0627\u0631\u0628\u0627\u062A
{%- when "Socks & Tights" -%}\u0634\u0631\u0627\u0628\u0627\u062A \u0648\u0643\u0648\u0644\u0648\u0646\u0627\u062A
{%- when "Jewelry" -%}\u0645\u062C\u0648\u0647\u0631\u0627\u062A
{%- when "Wallets" -%}\u0645\u062D\u0627\u0641\u0638
{%- when "Watches" -%}\u0633\u0627\u0639\u0627\u062A
{%- when "Shirts" -%}\u0642\u0645\u0635\u0627\u0646
{%- when "T-Shirt" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "T-shirts" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "Sets" -%}\u0623\u0637\u0642\u0645
{%- when "Homewear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A
{%- when "Underwear" -%}\u0645\u0644\u0627\u0628\u0633 \u062F\u0627\u062E\u0644\u064A\u0629
{%- when "Loafers & Moccasins" -%}\u0644\u0648\u0641\u0631 \u0648\u0645\u0648\u0643\u0627\u0633\u0627\u0646
{%- when "Belts" -%}\u0623\u062D\u0632\u0645\u0629
{%- when "All Boys Clothing" -%}\u0643\u0644 \u0644\u0628\u0633 \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Pullovers & Sweaters" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A \u0648\u0633\u0648\u064A\u062A\u0631\u0627\u062A
{%- when "Swimwear" -%}\u0645\u0627\u064A\u0648\u0647\u0627\u062A
{%- when "Sleepwear" -%}\u0644\u0628\u0633 \u0646\u0648\u0645
{%- when "All Boys Footwear" -%}\u0643\u0644 \u0634\u0648\u0632\u0627\u062A \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Athletic Shoes" -%}\u0634\u0648\u0632\u0627\u062A \u0631\u064A\u0627\u0636\u064A\u0629
{%- when "Slippers" -%}\u0634\u0628\u0627\u0634\u0628
{%- when "All Boys Accessories" -%}\u0643\u0644 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Socks" -%}\u0634\u0631\u0627\u0628\u0627\u062A
{%- when "T-Shirts & Tops" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0648\u062A\u0648\u0628\u0627\u062A
{%- when "All Girls Footwear" -%}\u0643\u0644 \u0634\u0648\u0632\u0627\u062A \u0627\u0644\u0628\u0646\u0627\u062A
{%- when "Flats" -%}\u0641\u0644\u0627\u062A
{%- when "All Girls Accessories" -%}\u0643\u0644 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u0646\u0627\u062A
{%- when "New in" -%}\u0648\u0635\u0644 \u062C\u062F\u064A\u062F
{%- when "New In" -%}\u0648\u0635\u0644 \u062C\u062F\u064A\u062F
{%- when "Brands" -%}\u0627\u0644\u0628\u0631\u0627\u0646\u062F\u0627\u062A
{%- when "Malabisy Label" -%}\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644
{%- when "About Us" -%}\u0645\u0646 \u0625\u062D\u0646\u0627
{%- when "Contact Us" -%}\u062A\u0648\u0627\u0635\u0644\u064A \u0645\u0639\u0627\u0646\u0627
{%- when "Returns & Refunds Policy" -%}\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644
{%- when "Privacy Policy" -%}\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629
{%- when "Shipping" -%}\u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644
{%- when "Size Chart" -%}\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A
{%- when "Start a return" -%}\u0627\u0628\u062F\u0626\u064A \u0627\u0633\u062A\u0631\u062C\u0627\u0639
{%- when "Return Tutorial" -%}\u0634\u0631\u062D \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639
{%- when "Sell with us" -%}\u0628\u064A\u0639\u064A \u0645\u0639\u0627\u0646\u0627
{%- when "Women Clothing" -%}\u0644\u0628\u0633 \u0633\u062A\u0627\u062A
{%- when "Women Jackets & Coats" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0633\u062A\u0627\u062A
{%- when "Women Homewear & Sleepwear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0646\u0648\u0645 \u0633\u062A\u0627\u062A
{%- when "Women Dresses" -%}\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u062A\u0627\u062A
{%- when "Women Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0633\u062A\u0627\u062A
{%- when "Women Footwear" -%}\u0634\u0648\u0632\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Bags" -%}\u0634\u0646\u0637 \u0633\u062A\u0627\u062A
{%- when "Women Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Men Clothing" -%}\u0644\u0628\u0633 \u0631\u062C\u0627\u0644\u064A
{%- when "Men Footwear" -%}\u0634\u0648\u0632\u0627\u062A \u0631\u062C\u0627\u0644\u064A
{%- when "Men Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0631\u062C\u0627\u0644\u064A
{%- when "Just landed" -%}\u0648\u0635\u0644 \u062D\u062F\u064A\u062B\u064B\u0627
{%- when "Modestwear" -%}\u0644\u0628\u0633 \u0645\u062D\u062C\u0628\u0627\u062A
{%- when "Coats" -%}\u0645\u0639\u0627\u0637\u0641
{%- when "Jackets" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A
{%- when "Blouses" -%}\u0628\u0644\u0648\u0632\u0627\u062A
{%- when "Tops" -%}\u062A\u0648\u0628\u0627\u062A
{%- when "Trousers" -%}\u0628\u0646\u0627\u0637\u064A\u0644
{%- when "Vests" -%}\u0641\u064A\u0633\u062A\u0627\u062A
{%- when "Ponchos" -%}\u0628\u0648\u0646\u0634\u0648
{%- when "Sweatpants" -%}\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633
{%- when "Leggings" -%}\u0644\u064A\u062C\u0646
{%- when "Casual Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0643\u0627\u062C\u0648\u0627\u0644
{%- when "Training Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0631\u064A\u0627\u0636\u064A\u0629
{%- when "Loafers" -%}\u0644\u0648\u0641\u0631
{%- when "Abaya" -%}\u0639\u0628\u0627\u064A\u0629
{%- when "Dress" -%}\u0641\u0633\u0627\u062A\u064A\u0646
{%- when "Heels" -%}\u0643\u0639\u0648\u0628
{%- when "Skirt" -%}\u062C\u064A\u0628\u0627\u062A
{%- when "Women Boots" -%}\u0628\u0648\u062A\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Sneakers" -%}\u0633\u0646\u064A\u0643\u0631\u0632 \u0633\u062A\u0627\u062A
{%- when "Women Skirts" -%}\u062C\u064A\u0628\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Pullovers" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Sets" -%}\u0623\u0637\u0642\u0645 \u0633\u062A\u0627\u062A
{%- when "Women Sandals" -%}\u0635\u0646\u0627\u062F\u0644 \u0633\u062A\u0627\u062A
{%- when "Color" -%}\u0627\u0644\u0644\u0648\u0646
{%- when "Size" -%}\u0627\u0644\u0645\u0642\u0627\u0633
{%- when "Brand" -%}\u0627\u0644\u0628\u0631\u0627\u0646\u062F
{%- when "Price" -%}\u0627\u0644\u0633\u0639\u0631
{%- when "Product type" -%}\u0627\u0644\u0646\u0648\u0639
{%- when "Availability" -%}\u0627\u0644\u062A\u0648\u0641\u0631
{%- when "In stock" -%}\u0645\u062A\u0627\u062D
{%- when "Out of stock" -%}\u0645\u0634 \u0645\u062A\u0627\u062D
{%- when "Featured" -%}\u0627\u0644\u0645\u062E\u062A\u0627\u0631
{%- when "Best selling" -%}\u0627\u0644\u0623\u0643\u062A\u0631 \u0645\u0628\u064A\u0639\u064B\u0627
{%- when "Alphabetically, A-Z" -%}\u0623\u0628\u062C\u062F\u064A \u0623 - \u064A
{%- when "Alphabetically, Z-A" -%}\u0623\u0628\u062C\u062F\u064A \u064A - \u0623
{%- when "Price, low to high" -%}\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644
{%- when "Price, high to low" -%}\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649
{%- when "Date, old to new" -%}\u0627\u0644\u0623\u0642\u062F\u0645
{%- when "Date, new to old" -%}\u0627\u0644\u0623\u062D\u062F\u062B
{%- when "Black" -%}\u0623\u0633\u0648\u062F
{%- when "White" -%}\u0623\u0628\u064A\u0636
{%- when "Brown" -%}\u0628\u0646\u064A
{%- when "Dark Brown" -%}\u0628\u0646\u064A \u063A\u0627\u0645\u0642
{%- when "Caf\xE9" -%}\u0643\u0627\u0641\u064A\u0647
{%- when "Camel" -%}\u062C\u0645\u0644\u064A
{%- when "Beige" -%}\u0628\u064A\u062C
{%- when "Light Beige" -%}\u0628\u064A\u062C \u0641\u0627\u062A\u062D
{%- when "Greige" -%}\u062C\u0631\u064A\u062C
{%- when "Navy" -%}\u0643\u062D\u0644\u064A
{%- when "Blue" -%}\u0623\u0632\u0631\u0642
{%- when "Baby Blue" -%}\u0644\u0628\u0646\u064A
{%- when "Grey" -%}\u0631\u0645\u0627\u062F\u064A
{%- when "Grey Melange" -%}\u0631\u0645\u0627\u062F\u064A \u0645\u064A\u0644\u0627\u0646\u062C
{%- when "Pink" -%}\u0628\u064A\u0646\u0643
{%- when "Burgundy" -%}\u0646\u0628\u064A\u062A\u064A
{%- when "Red" -%}\u0623\u062D\u0645\u0631
{%- when "Olive" -%}\u0632\u064A\u062A\u064A
{%- when "Green" -%}\u0623\u062E\u0636\u0631
{%- when "Multicolor" -%}\u0623\u0644\u0648\u0627\u0646
{%- when "Light Beige & Black" -%}\u0628\u064A\u062C \u0641\u0627\u062A\u062D \u0648\u0623\u0633\u0648\u062F
{%- when "Off White" -%}\u0623\u0648\u0641 \u0648\u0627\u064A\u062A
{%- when "Off-White" -%}\u0623\u0648\u0641 \u0648\u0627\u064A\u062A
{%- when "Charcoal Grey" -%}\u0631\u0645\u0627\u062F\u064A \u063A\u0627\u0645\u0642
{%- when "Deep Green" -%}\u0623\u062E\u0636\u0631 \u063A\u0627\u0645\u0642
{%- when "Chocolate Brown" -%}\u0628\u0646\u064A \u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629
{%- when "French Blue" -%}\u0623\u0632\u0631\u0642 \u0641\u0631\u0646\u0633\u064A
{%- when "Havan" -%}\u0647\u0627\u0641\u0627\u0646
{%- else -%}{{ name }}{%- endcase -%}{%- else -%}{{ name }}{%- endif -%}`,"snippets/pagination.liquid":`{%- if paginate.pages > 1 -%}<nav class="pages" aria-label="{{ 'a11y.pages' | t }}">{% if paginate.previous %}<a class="btn btn--ghost" href="{{ paginate.previous.url }}">{{ 'general.previous' | t }}</a>{% endif %}<span>{{ paginate.current_page }} / {{ paginate.pages }}</span>{% if paginate.next %}<a class="btn" href="{{ paginate.next.url }}">{{ 'general.next' | t }}</a>{% endif %}</nav>{%- endif -%}
`,"snippets/policy-returns.liquid":`<div class="wrap pagew sec rte"><h1 class="d2">{{ 'returns.title' | t }}</h1><p class="lede">{{ 'returns.lede' | t }}</p>{% for i in (1..6) %}{% assign h = 'returns.h' | append: i %}{% assign p = 'returns.p' | append: i %}<h2>{{ h | t }}</h2><p>{{ p | t }}</p>{% endfor %}<p><a class="btn" href="{{ settings.returns_portal | default: 'https://return.malabisy.com/' }}">{{ 'returns.start' | t }}</a></p></div>
`,"snippets/policy-shipping.liquid":`<div class="wrap pagew sec rte"><h1 class="d2">{{ 'shipping.title' | t }}</h1><p class="lede">{{ 'shipping.lede' | t }}</p>{% for i in (1..5) %}{% assign h = 'shipping.h' | append: i %}{% assign p = 'shipping.p' | append: i %}<h2>{{ h | t }}</h2><p>{% if i == 2 and settings.delivery_cost != blank %}{{ settings.delivery_cost }}{% else %}{{ p | t }}{% endif %}</p>{% endfor %}</div>
`,"snippets/price.liquid":`{%- assign v = variant | default: product.selected_or_first_available_variant -%}
{%- assign now = v.price -%}{%- assign was = v.compare_at_price -%}
<p class="price">{% if was > now %}<span class="sr">{{ 'product.now' | t }}</span>{% endif %}<span>{{ now | money_without_trailing_zeros }}</span>{% if was > now %} <span class="sr">{{ 'product.was' | t }}</span><s>{{ was | money_without_trailing_zeros }}</s>{% endif %}</p>
`,"snippets/product-card.liquid":`{%- liquid
  assign is_label = false
  if product.vendor == settings.label_vendor
    assign is_label = true
  endif
  assign v = product.selected_or_first_available_variant
  capture design
    render 'design-name', title: product.title, part: 'design'
  endcapture
  unless is_label
    capture key
      render 'design-name', title: product.title, part: 'key'
    endcapture
    capture colour
      render 'design-name', title: product.title, part: 'colour'
    endcapture
    capture hex
      render 'colour-hex', name: colour
    endcapture
  endunless
-%}
<article class="card card--{% if is_label %}label{% else %}market{% endif %}"{% if is_label %} data-design="{{ design | handleize }}"{% elsif key != blank %} data-key="{{ product.vendor | handleize }}|{{ key }}" data-c="{{ colour | escape }}" data-x="{{ hex }}" data-price="{{ v.price }}"{% endif %}>
  <div class="card__media{% if is_label == false and product.featured_image.aspect_ratio < 0.86 %} is-tall{% endif %}">
    {%- if product.featured_image -%}<img src="{{ product.featured_image | image_url: width: 600 }}" srcset="{{ product.featured_image | image_url: width: 300 }} 300w,{{ product.featured_image | image_url: width: 600 }} 600w,{{ product.featured_image | image_url: width: 900 }} 900w" sizes="(min-width:1100px) 320px,(min-width:750px) 31vw,46vw" width="{{ product.featured_image.width }}" height="{{ product.featured_image.height }}" alt="{{ product.featured_image.alt | default: product.title | escape }}" loading="{{ loading | default: 'lazy' }}">
    {%- endif -%}
    {%- unless product.available -%}<span class="tag">{{ 'product.sold_out' | t }}</span>{%- endunless -%}
  </div>
  <div class="card__info">
    {% if is_label %}<span class="card__by">{{ 'label.badge' | t }}</span>{% else %}<a class="card__by" href="{{ product.vendor | url_for_vendor }}">{{ product.vendor }}</a>{% endif %}
    <h3 class="card__t"><a href="{{ product.url }}">{% if is_label %}{% render 'label-name', title: product.title, show: 'full' %}{% else %}{{ product.title }}{% endif %}</a></h3>
    {% render 'price', product: product, variant: v %}
    {%- if product.tags contains 'fulfilled-by-malabisy' -%}<span class="exp">{{ 'product.express' | t }}</span>{%- endif -%}
    {% if product.metafields.reviews.rating.value != blank %}<span class="mute">\u2605 {{ product.metafields.reviews.rating.value }} ({{ product.metafields.reviews.rating_count }})</span>{% endif %}
    {% if is_label or key != blank %}<div class="dots" data-dots></div>{% endif %}
  </div>
</article>
`,"snippets/seo-meta.liquid":`{%- liquid
  assign tt = ''
  assign td = page_description | default: ''
  assign brand = 'meta.brand' | t
  case request.page_type
    when 'index'
      assign tt = 'meta.home_title' | t
      if td == ''
        assign td = 'meta.home_desc' | t
      endif
    when 'collection'
      capture tt
        render 'collection-copy', handle: collection.handle, title: page_title, field: 'title'
      endcapture
      assign sfx = 'meta.egypt' | t
      assign tt = tt | append: ' ' | append: sfx | append: ' | ' | append: brand
      if td == '' or request.locale.iso_code == 'ar'
        capture td
          render 'collection-copy', handle: collection.handle, title: page_title, field: 'meta'
        endcapture
      endif
    when 'product'
      assign tt = page_title
      if product.vendor == settings.label_vendor and request.locale.iso_code == 'ar'
        capture tt
          render 'label-name', title: product.title, show: 'full'
        endcapture
        assign td = 'meta.product' | t: title: tt, brand: brand
      endif
      if td == ''
        assign td = 'meta.product' | t: title: product.title, brand: product.vendor
      endif
    else
      assign tt = page_title
  endcase
  unless tt contains brand or tt contains 'alabisy' or tt contains 'MALABISY'
    assign tt = tt | append: ' | ' | append: brand
  endunless
  if td == ''
    assign td = 'meta.home_desc' | t
  endif
  assign td = td | strip_html | strip_newlines | strip
-%}
<title>{{ tt | escape }}{% if current_page > 1 %} ({{ current_page }}){% endif %}</title>
<meta name="description" content="{{ td | truncate: 300 | escape }}">
<meta property="og:site_name" content="Malabisy"><meta property="og:url" content="{{ canonical_url }}"><meta property="og:title" content="{{ tt | escape }}"><meta property="og:description" content="{{ td | truncate: 300 | escape }}"><meta property="og:type" content="{% if request.page_type == 'product' %}product{% else %}website{% endif %}">
{%- assign share = settings.share_image -%}{%- if request.page_type == 'product' and product.featured_image -%}{%- assign share = product.featured_image -%}{%- elsif request.page_type == 'collection' and collection.featured_image -%}{%- assign share = collection.featured_image -%}{%- endif -%}
{%- if share != blank -%}<meta property="og:image" content="{{ share | image_url: width: 1200 }}">{%- else -%}<meta property="og:image" content="https:{{ 'hero-label.webp' | asset_url }}">{%- endif -%}
<meta name="twitter:card" content="summary_large_image">
`,"snippets/size-designs.liquid":"high-collar-asymmetric-zip-pu-leather-jacket|High-Collar Asymmetric Zip PU Leather Jacket,toggle-front-wool-jacket|Toggle-Front Wool Jacket,contrast-toggle-front-wool-jacket|Contrast Toggle-Front Wool Jacket,wide-leg-suede-pants|Wide-Leg Suede Pants,flap-pocket-cropped-suede-jacket|Flap-Pocket Cropped Suede Jacket,cape-style-belted-leather-jacket|Cape-Style Belted Leather Jacket,contrast-collar-gabardine-trench-coat|Contrast-Collar Gabardine Trench Coat,toggle-front-leather-jacket|Toggle-Front Leather Jacket,checked-asymmetric-button-wool-jacket|Checked Asymmetric Button Wool Jacket,asymmetric-button-front-wool-jacket|Asymmetric Button-Front Wool Jacket,toggle-front-cropped-wool-jacket|Toggle-Front Cropped Wool Jacket,maternity-lycra-flared-yoga-pants|Maternity Lycra Flared Yoga Pants,crossover-waist-lycra-flared-yoga-pants|Crossover-Waist Lycra Flared Yoga Pants,wide-leg-pocket-cotton-sweatpants|Wide-Leg Pocket Cotton Sweatpants,pleated-wide-leg-cotton-sweatpants|Pleated Wide-Leg Cotton Sweatpants,striped-asymmetric-button-blouse|Striped Asymmetric Button Blouse,striped-frog-closure-cropped-shirt|Striped Frog-Closure Cropped Shirt,checked-toggle-front-cropped-wool-jacket|Checked Toggle-Front Cropped Wool Jacket,high-collar-belted-gabardine-trench-coat|High-Collar Belted Gabardine Trench Coat,fringe-detail-belted-suede-coat|Fringe-Detail Belted Suede Coat,suede-cropped-jacket-wide-leg-set|Suede Cropped Jacket & Wide-Leg Set","snippets/size-table.liquid":`{%- comment -%} Real size tables (cm), typed from the size guide pictures on malabisy.com. key = design handle {%- endcomment -%}
{%- assign cols = "" -%}{%- assign rows = "" -%}{%- assign rows2 = "" -%}{%- assign cols2 = "" -%}
{%- case key -%}
{%- when 'high-collar-asymmetric-zip-pu-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:51,56,65|M:53,58,66|L:55,60,67|XL:57,62,68' -%}
{%- when 'toggle-front-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:52,53,55|M:54,55,56|L:56,57,57|XL:58,59,59' -%}
{%- when 'contrast-toggle-front-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:52,53,55|M:54,55,56|L:56,57,57|XL:58,59,59' -%}
{%- when 'wide-leg-suede-pants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:36,55,111|M:38,57,112|L:40,59,113|XL:42,61,114' -%}
{%- when 'flap-pocket-cropped-suede-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,57,50|M:52,59,51|L:54,61,52|XL:56,63,53' -%}
{%- when 'cape-style-belted-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:45,58,76|M:47,60,77|L:49,62,78|XL:51,64,79' -%}
{%- when 'contrast-collar-gabardine-trench-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:45,54,53,115|L - XL:49,58,57,118' -%}
{%- when 'toggle-front-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:58,51,55|M:60,53,56|L:62,55,57|XL:64,57,58' -%}
{%- when 'checked-asymmetric-button-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'asymmetric-button-front-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'toggle-front-cropped-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'maternity-lycra-flared-yoga-pants' -%}{%- assign cols = 'waist,stomach,hips,length' -%}{%- assign rows = 'S:35,72,40,105|M:37,76,42,106|L:39,80,44,107|XL:41,84,46,108|XXL:43,88,48,109' -%}
{%- when 'crossover-waist-lycra-flared-yoga-pants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:35,38,102|M:37,40,103|L:39,42,104|XL:41,44,105|XXL:43,46,106' -%}
{%- when 'wide-leg-pocket-cotton-sweatpants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:33,54,110|M:35,56,111|L:37,57,112|XL:39,59,113' -%}
{%- when 'pleated-wide-leg-cotton-sweatpants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:33,54,110|M:35,56,111|L:37,57,112|XL:39,59,113' -%}
{%- when 'striped-asymmetric-button-blouse' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:42,48,65|M:44,50,66|L:46,52,67|XL:48,54,67' -%}
{%- when 'striped-frog-closure-cropped-shirt' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:47,53,56|M:49,55,57|L:51,57,58|XL:52,59,59' -%}
{%- when 'checked-toggle-front-cropped-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,60,56|M:52,62,57|L:54,64,58|XL:56,66,59' -%}
{%- when 'high-collar-belted-gabardine-trench-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:60,54,54,114|L - XL:64,59,60,116' -%}
{%- when 'fringe-detail-belted-suede-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:45,52,55,115|L - XL:49,56,59,118' -%}
{%- when 'suede-cropped-jacket-wide-leg-set' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,57,50|M:52,59,51|L:54,61,52|XL:56,63,53' -%}{%- assign cols2 = 'waist,hips,length' -%}{%- assign rows2 = 'S:36,55,111|M:38,57,112|L:40,59,113|XL:42,61,114' -%}
{%- endcase -%}
{%- if rows != '' -%}
{%- for n in (1..2) -%}{%- if n == 1 -%}{%- assign cc = cols | split: ',' -%}{%- assign rr = rows | split: '|' -%}{%- else -%}{%- if rows2 == '' -%}{%- break -%}{%- endif -%}{%- assign cc = cols2 | split: ',' -%}{%- assign rr = rows2 | split: '|' -%}{%- endif -%}
<div class="scroll"{% if n == 2 %} style="margin-top:14px"{% endif %}><table class="stab"><caption class="sr">{{ 'size.caption' | t }}</caption><thead><tr><th scope="col">{{ 'size.size' | t }}</th>{%- for c in cc -%}{%- assign tk = 'size.' | append: c -%}<th scope="col">{{ tk | t }}</th>{%- endfor -%}</tr></thead><tbody>{%- for r in rr -%}{%- assign x = r | split: ':' -%}{%- assign v = x[1] | split: ',' -%}<tr><th scope="row">{{ x[0] }}</th>{%- for y in v -%}<td>{{ y }}</td>{%- endfor -%}</tr>{%- endfor -%}</tbody></table></div>
{%- endfor -%}<p class="mute" style="margin-top:8px">{{ 'size.note' | t }}</p>
{%- endif -%}
`,"snippets/stores.liquid":`{%- comment -%} big: photo cards on the home page. Otherwise two quiet tabs. {%- endcomment -%}
<nav class="wrap {% if big %}st{% else %}stabs{% endif %}" aria-label="{{ 'world.nav' | t }}">
  <a href="{{ label_url }}"{% if world == 'label' %} aria-current="true"{% endif %}>{% if big %}<img src="{{ 'store-label.webp' | asset_url }}" alt="" width="1400" height="800" loading="lazy"><span class="st__t"><b>{{ 'world.label' | t }}</b><span>{{ 'world.label_sub' | t }}</span></span><i>{% render 'icon', name: 'arrow', flip: true %}</i>{% else %}{{ 'world.label' | t }}{% endif %}</a>
  <a href="{{ routes.collections_url }}"{% if world == 'market' %} aria-current="true"{% endif %}>{% if big %}<img src="{{ 'store-market.webp' | asset_url }}" alt="" width="1400" height="800" loading="lazy"><span class="st__t"><b>{{ 'world.market' | t }}</b><span>{{ 'world.market_sub' | t }}</span></span><i>{% render 'icon', name: 'arrow', flip: true %}</i>{% else %}{{ 'world.market' | t }}{% endif %}</a>
</nav>
`,"templates/404.json":`{
 "sections": {
  "main": {
   "type": "main-404",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/article.json":`{
 "sections": {
  "main": {
   "type": "main-article",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/blog.json":`{
 "sections": {
  "main": {
   "type": "main-blog",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/cart.json":`{
 "sections": {
  "main": {
   "type": "main-cart",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/collection.colours.liquid":`{%- layout none -%}{%- comment -%} Small colour list the product cards read: design, link, colour {%- endcomment -%}
[{%- paginate collection.products by 250 -%}{%- for p in collection.products -%}{%- capture d -%}{% render 'design-name', title: p.title, part: 'design' %}{%- endcapture -%}{%- capture c -%}{% render 'design-name', title: p.title, part: 'colour' %}{%- endcapture -%}{%- capture x -%}{% render 'colour-hex', name: c %}{%- endcapture -%}{%- capture nm -%}{% render 'label-name', title: p.title, show: 'full' %}{%- endcapture -%}{%- capture pr -%}{% render 'price', product: p, variant: p.selected_or_first_available_variant %}{%- endcapture -%}{"i":{{ p.featured_image | image_url: width: 600 | json }},"i2":{{ p.images[1] | image_url: width: 600 | json }},"n":{{ nm | strip | json }},"p":{{ pr | strip | json }},"a":{{ p.available | json }},"d":{{ d | handleize | json }},"u":{{ p.url | json }},"c":{{ c | json }},"x":{{ x | json }}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}{%- endpaginate -%}]
`,"templates/collection.json":`{
 "sections": {
  "main": {
   "type": "main-collection",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/gift_card.liquid":`{% layout none %}<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{{ shop.name }}</title>{{ 'base.css' | asset_url | stylesheet_tag }}</head><body><main class="wrap empty"><img src="{{ 'logo-malabisy.png' | asset_url }}" alt="Malabisy" width="300" height="45"><p class="d1">{{ gift_card.balance | money }}</p><p class="d3">{{ gift_card.code | format_code }}</p><a class="btn" href="{{ shop.url }}">{{ 'general.back' | t }}</a></main></body></html>
`,"templates/index.json":`{
 "sections": {
  "label_new": {
   "type": "product-row",
   "settings": {
    "world": "label",
    "collection": "just-landed-by-malabisy",
    "count": 12,
    "title": "Winter, by Malabisy",
    "title_ar": "\u0634\u062A\u0627 \u0645\u0644\u0627\u0628\u064A\u0633\u064A",
    "text": "Tap a colour to see the same design in it.",
    "text_ar": "\u062F\u0648\u0633\u064A \u0639\u0644\u0649 \u0627\u0644\u0644\u0648\u0646 \u062A\u0634\u0648\u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0628\u064A\u0647.",
    "stone": true
   }
  },
  "market_cats": {
   "type": "category-grid",
   "blocks": {
    "c0": {
     "type": "cat",
     "settings": {
      "collection": "women-boots",
      "product": "solid-suede-block-heel-ankle-boots-beige-37"
     }
    },
    "c1": {
     "type": "cat",
     "settings": {
      "collection": "women-bags",
      "product": "floral-embroidered-sequin-clutch-bag-multicolor-4221"
     }
    },
    "c2": {
     "type": "cat",
     "settings": {
      "collection": "women-dresses",
      "product": "chiffon-polka-dot-dress-purple-1"
     }
    },
    "c3": {
     "type": "cat",
     "settings": {
      "collection": "women-high-heels",
      "product": "solid-pointed-toe-slingback-pumps-burgundy-3032"
     }
    },
    "c4": {
     "type": "cat",
     "settings": {
      "collection": "women-pullovers",
      "product": "poncho-leopard-pattern-medium-beige-clue"
     }
    },
    "c5": {
     "type": "cat",
     "settings": {
      "collection": "men-clothing",
      "product": "viscose-boxy-fit-shirt-verdant-mist"
     }
    },
    "c6": {
     "type": "cat",
     "settings": {
      "collection": "women-homewear",
      "product": "tossed-graphic-classic-pajama-set-white-09"
     }
    },
    "c7": {
     "type": "cat",
     "settings": {
      "collection": "kids-1",
      "product": "padel-long-sleeve-sports-t-shirt-orange-11"
     }
    },
    "c8": {
     "type": "cat",
     "settings": {
      "collection": "women-pants",
      "product": "savanna-safari-pants"
     }
    },
    "c9": {
     "type": "cat",
     "settings": {
      "collection": "women-sneakers",
      "product": "snwh69-3"
     }
    }
   },
   "block_order": [
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9"
   ],
   "settings": {
    "stone": true
   }
  },
  "market_shoes": {
   "type": "product-row",
   "settings": {
    "world": "market",
    "collection": "women-boots",
    "count": 10,
    "title": "Boots from many brands",
    "title_ar": "\u0628\u0648\u062A\u0627\u062A \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0643\u062A\u064A\u0631",
    "text": "",
    "text_ar": "",
    "stone": true
   }
  },
  "market_new": {
   "type": "product-row",
   "settings": {
    "world": "market",
    "collection": "new-in",
    "count": 10,
    "title": "New in the Marketplace",
    "title_ar": "\u062C\u062F\u064A\u062F \u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633",
    "text": "",
    "text_ar": "",
    "stone": false
   }
  },
  "know": {
   "type": "know",
   "settings": {}
  },
  "spot": {
   "type": "brand-spotlight",
   "blocks": {
    "b0": {
     "type": "brand",
     "settings": {
      "vendor": "Anja",
      "asset": "anja"
     }
    },
    "b1": {
     "type": "brand",
     "settings": {
      "vendor": "B.S COLLECTION",
      "asset": "bs"
     }
    },
    "b2": {
     "type": "brand",
     "settings": {
      "vendor": "Leocansa",
      "asset": "leocansa"
     }
    },
    "b3": {
     "type": "brand",
     "settings": {
      "vendor": "Mr.joe",
      "asset": "mrjoe"
     }
    },
    "b4": {
     "type": "brand",
     "settings": {
      "vendor": "Tobay",
      "asset": "tobay"
     }
    },
    "b5": {
     "type": "brand",
     "settings": {
      "vendor": "Clue",
      "asset": "clue"
     }
    },
    "b6": {
     "type": "brand",
     "settings": {
      "vendor": "Viola",
      "asset": "viola"
     }
    },
    "b7": {
     "type": "brand",
     "settings": {
      "vendor": "Chrisbella",
      "asset": "chrisbella"
     }
    },
    "b8": {
     "type": "brand",
     "settings": {
      "vendor": "Hoolt",
      "asset": "hoolt"
     }
    },
    "b9": {
     "type": "brand",
     "settings": {
      "vendor": "Marwa Elezaby",
      "asset": "marwa"
     }
    },
    "b10": {
     "type": "brand",
     "settings": {
      "vendor": "OG",
      "asset": "og"
     }
    },
    "b11": {
     "type": "brand",
     "settings": {
      "vendor": "Havanasocks",
      "asset": "havana"
     }
    }
   },
   "block_order": [
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "b10",
    "b11"
   ],
   "settings": {
    "title": "Brands people come for",
    "title_ar": "\u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0627\u0644\u0646\u0627\u0633 \u0628\u062A\u064A\u062C\u064A \u0639\u0644\u0634\u0627\u0646\u0647\u0627"
   }
  },
  "hero": {
   "type": "home-hero",
   "blocks": {
    "b0": {
     "type": "slide",
     "settings": {
      "asset": "hero-live-1",
      "alt": "Discount up to 30%. Woman in a black suede coat with fringe. Explore now",
      "alt_ar": "\u062E\u0635\u0645 \u0644\u062D\u062F 30%. \u0633\u062A \u0644\u0627\u0628\u0633\u0629 \u0645\u0639\u0637\u0641 \u0633\u0648\u064A\u062F \u0623\u0633\u0648\u062F \u0628\u0634\u0631\u0627\u0634\u064A\u0628",
      "link": "/collections/just-landed-by-malabisy",
      "title": ""
     }
    },
    "b1": {
     "type": "slide",
     "settings": {
      "asset": "hero-live-2",
      "alt": "Two women in wide-leg sweatpants: pleated wide, and unfinished pocket, each in three colours",
      "alt_ar": "\u0627\u062A\u0646\u064A\u0646 \u0633\u062A\u0627\u062A \u0644\u0627\u0628\u0633\u064A\u0646 \u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633 \u0648\u0627\u0633\u0639\u0629\u060C \u0643\u0644 \u0645\u0648\u062F\u064A\u0644 \u0628\u06403 \u0623\u0644\u0648\u0627\u0646",
      "link": "/collections/z",
      "title": ""
     }
    },
    "b2": {
     "type": "slide",
     "settings": {
      "asset": "hero-live-3",
      "alt": "Winter shoes, but make it fashion. Shop now",
      "alt_ar": "\u0634\u0648\u0632\u0627\u062A \u0627\u0644\u0634\u062A\u0627. \u062A\u0633\u0648\u0642\u064A \u062F\u0644\u0648\u0642\u062A\u064A",
      "link": "/collections/women-boots",
      "title": ""
     }
    },
    "xmas": {
     "type": "christmas",
     "settings": {
      "title": "Merry Christmas",
      "title_ar": "\u0643\u0631\u064A\u0633\u0645\u0627\u0633 \u0633\u0639\u064A\u062F"
     }
    }
   },
   "block_order": [
    "b0",
    "xmas",
    "b1",
    "b2"
   ],
   "settings": {}
  },
  "market_banner": {
   "type": "market-banner",
   "settings": {},
   "blocks": {
    "b0": {
     "type": "brand",
     "settings": {
      "vendor": "Anja",
      "asset": "anja",
      "alt": "Anja, end of year offers: 30% off",
      "alt_ar": "Anja\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 30%"
     }
    },
    "b1": {
     "type": "brand",
     "settings": {
      "vendor": "Clue",
      "asset": "clue-carina",
      "alt": "Clue and Carina, end of year offers: discounts on selected items",
      "alt_ar": "Clue \u0648Carina\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0648\u0645\u0627\u062A \u0639\u0644\u0649 \u0642\u0637\u0639 \u0645\u062E\u062A\u0627\u0631\u0629",
      "link": "/search?q=vendor%3AClue+OR+vendor%3ACarinawear&type=product"
     }
    },
    "b2": {
     "type": "brand",
     "settings": {
      "vendor": "Havanasocks",
      "asset": "havana",
      "alt": "Havana, end of year offers: buy 4, get 4 free",
      "alt_ar": "Havana\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u0627\u0634\u062A\u0631\u064A 4 \u0648\u062E\u062F\u064A 4 \u0647\u062F\u064A\u0629"
     }
    },
    "b3": {
     "type": "brand",
     "settings": {
      "vendor": "Hoolt",
      "asset": "hoolt",
      "alt": "Hoolt, end of year offers: extra 10% off existing discounts",
      "alt_ar": "Hoolt\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10% \u0632\u064A\u0627\u062F\u0629 \u0641\u0648\u0642 \u0627\u0644\u062E\u0635\u0648\u0645\u0627\u062A"
     }
    },
    "b4": {
     "type": "brand",
     "settings": {
      "vendor": "Leocansa",
      "asset": "leocansa",
      "alt": "Leocansa, end of year offers: 10% off",
      "alt_ar": "Leocansa\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10%"
     }
    },
    "b5": {
     "type": "brand",
     "settings": {
      "vendor": "Mr.joe",
      "asset": "mrjoe",
      "alt": "Mr Joe Elite, end of year offers: new prices on selected items",
      "alt_ar": "Mr Joe Elite\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u0623\u0633\u0639\u0627\u0631 \u062C\u062F\u064A\u062F\u0629 \u0639\u0644\u0649 \u0642\u0637\u0639 \u0645\u062E\u062A\u0627\u0631\u0629"
     }
    },
    "b6": {
     "type": "brand",
     "settings": {
      "vendor": "Red Circle",
      "asset": "redcircle",
      "alt": "Red Circle, end of year offers: 40% off",
      "alt_ar": "Red Circle\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 40%"
     }
    },
    "b7": {
     "type": "brand",
     "settings": {
      "vendor": "Remark",
      "asset": "remark",
      "alt": "Remark, end of year offers: 15% off",
      "alt_ar": "Remark\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 15%"
     }
    },
    "b8": {
     "type": "brand",
     "settings": {
      "vendor": "Viola",
      "asset": "viola",
      "alt": "Viola, end of year offers: 10% off",
      "alt_ar": "Viola\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10%"
     }
    }
   },
   "block_order": [
    "b6",
    "b4",
    "b1",
    "b3",
    "b5",
    "b2",
    "b7",
    "b8",
    "b0"
   ]
  },
  "stores": {
   "type": "stores",
   "settings": {}
  }
 },
 "order": [
  "hero",
  "label_new",
  "stores",
  "market_cats",
  "market_banner",
  "spot",
  "market_shoes",
  "market_new",
  "know"
 ]
}`,"templates/list-collections.json":`{
 "sections": {
  "hero": {
   "type": "market-banner",
   "settings": {
    "top": true
   },
   "blocks": {
    "b0": {
     "type": "brand",
     "settings": {
      "vendor": "Anja",
      "asset": "anja",
      "alt": "Anja, end of year offers: 30% off",
      "alt_ar": "Anja\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 30%"
     }
    },
    "b1": {
     "type": "brand",
     "settings": {
      "vendor": "Clue",
      "asset": "clue-carina",
      "alt": "Clue and Carina, end of year offers: discounts on selected items",
      "alt_ar": "Clue \u0648Carina\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0648\u0645\u0627\u062A \u0639\u0644\u0649 \u0642\u0637\u0639 \u0645\u062E\u062A\u0627\u0631\u0629",
      "link": "/search?q=vendor%3AClue+OR+vendor%3ACarinawear&type=product"
     }
    },
    "b2": {
     "type": "brand",
     "settings": {
      "vendor": "Havanasocks",
      "asset": "havana",
      "alt": "Havana, end of year offers: buy 4, get 4 free",
      "alt_ar": "Havana\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u0627\u0634\u062A\u0631\u064A 4 \u0648\u062E\u062F\u064A 4 \u0647\u062F\u064A\u0629"
     }
    },
    "b3": {
     "type": "brand",
     "settings": {
      "vendor": "Hoolt",
      "asset": "hoolt",
      "alt": "Hoolt, end of year offers: extra 10% off existing discounts",
      "alt_ar": "Hoolt\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10% \u0632\u064A\u0627\u062F\u0629 \u0641\u0648\u0642 \u0627\u0644\u062E\u0635\u0648\u0645\u0627\u062A"
     }
    },
    "b4": {
     "type": "brand",
     "settings": {
      "vendor": "Leocansa",
      "asset": "leocansa",
      "alt": "Leocansa, end of year offers: 10% off",
      "alt_ar": "Leocansa\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10%"
     }
    },
    "b5": {
     "type": "brand",
     "settings": {
      "vendor": "Mr.joe",
      "asset": "mrjoe",
      "alt": "Mr Joe Elite, end of year offers: new prices on selected items",
      "alt_ar": "Mr Joe Elite\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u0623\u0633\u0639\u0627\u0631 \u062C\u062F\u064A\u062F\u0629 \u0639\u0644\u0649 \u0642\u0637\u0639 \u0645\u062E\u062A\u0627\u0631\u0629"
     }
    },
    "b6": {
     "type": "brand",
     "settings": {
      "vendor": "Red Circle",
      "asset": "redcircle",
      "alt": "Red Circle, end of year offers: 40% off",
      "alt_ar": "Red Circle\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 40%"
     }
    },
    "b7": {
     "type": "brand",
     "settings": {
      "vendor": "Remark",
      "asset": "remark",
      "alt": "Remark, end of year offers: 15% off",
      "alt_ar": "Remark\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 15%"
     }
    },
    "b8": {
     "type": "brand",
     "settings": {
      "vendor": "Viola",
      "asset": "viola",
      "alt": "Viola, end of year offers: 10% off",
      "alt_ar": "Viola\u060C \u0639\u0631\u0648\u0636 \u0622\u062E\u0631 \u0627\u0644\u0633\u0646\u0629: \u062E\u0635\u0645 10%"
     }
    }
   },
   "block_order": [
    "b6",
    "b4",
    "b1",
    "b3",
    "b5",
    "b2",
    "b7",
    "b8",
    "b0"
   ]
  },
  "cats": {
   "type": "category-grid",
   "blocks": {
    "c0": {
     "type": "cat",
     "settings": {
      "collection": "women-boots",
      "product": "solid-suede-block-heel-ankle-boots-beige-37"
     }
    },
    "c1": {
     "type": "cat",
     "settings": {
      "collection": "women-bags",
      "product": "floral-embroidered-sequin-clutch-bag-multicolor-4221"
     }
    },
    "c2": {
     "type": "cat",
     "settings": {
      "collection": "women-dresses",
      "product": "chiffon-polka-dot-dress-purple-1"
     }
    },
    "c3": {
     "type": "cat",
     "settings": {
      "collection": "women-high-heels",
      "product": "solid-pointed-toe-slingback-pumps-burgundy-3032"
     }
    },
    "c4": {
     "type": "cat",
     "settings": {
      "collection": "women-pullovers",
      "product": "poncho-leopard-pattern-medium-beige-clue"
     }
    },
    "c5": {
     "type": "cat",
     "settings": {
      "collection": "men-clothing",
      "product": "viscose-boxy-fit-shirt-verdant-mist"
     }
    },
    "c6": {
     "type": "cat",
     "settings": {
      "collection": "women-homewear",
      "product": "tossed-graphic-classic-pajama-set-white-09"
     }
    },
    "c7": {
     "type": "cat",
     "settings": {
      "collection": "kids-1",
      "product": "padel-long-sleeve-sports-t-shirt-orange-11"
     }
    },
    "c8": {
     "type": "cat",
     "settings": {
      "collection": "women-pants",
      "product": "savanna-safari-pants"
     }
    },
    "c9": {
     "type": "cat",
     "settings": {
      "collection": "women-sneakers",
      "product": "snwh69-3"
     }
    }
   },
   "block_order": [
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9"
   ],
   "settings": {
    "stone": true
   }
  },
  "spot": {
   "type": "brand-spotlight",
   "settings": {
    "title": "Brands people come for",
    "title_ar": "\u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0627\u0644\u0646\u0627\u0633 \u0628\u062A\u064A\u062C\u064A \u0639\u0644\u0634\u0627\u0646\u0647\u0627"
   },
   "blocks": {
    "b0": {
     "type": "brand",
     "settings": {
      "vendor": "Anja",
      "asset": "anja"
     }
    },
    "b1": {
     "type": "brand",
     "settings": {
      "vendor": "B.S COLLECTION",
      "asset": "bs"
     }
    },
    "b2": {
     "type": "brand",
     "settings": {
      "vendor": "Leocansa",
      "asset": "leocansa"
     }
    },
    "b3": {
     "type": "brand",
     "settings": {
      "vendor": "Mr.joe",
      "asset": "mrjoe"
     }
    },
    "b4": {
     "type": "brand",
     "settings": {
      "vendor": "Tobay",
      "asset": "tobay"
     }
    },
    "b5": {
     "type": "brand",
     "settings": {
      "vendor": "Clue",
      "asset": "clue"
     }
    },
    "b6": {
     "type": "brand",
     "settings": {
      "vendor": "Viola",
      "asset": "viola"
     }
    },
    "b7": {
     "type": "brand",
     "settings": {
      "vendor": "Chrisbella",
      "asset": "chrisbella"
     }
    },
    "b8": {
     "type": "brand",
     "settings": {
      "vendor": "Hoolt",
      "asset": "hoolt"
     }
    },
    "b9": {
     "type": "brand",
     "settings": {
      "vendor": "Marwa Elezaby",
      "asset": "marwa"
     }
    },
    "b10": {
     "type": "brand",
     "settings": {
      "vendor": "OG",
      "asset": "og"
     }
    },
    "b11": {
     "type": "brand",
     "settings": {
      "vendor": "Havanasocks",
      "asset": "havana"
     }
    }
   },
   "block_order": [
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "b10",
    "b11"
   ]
  },
  "main": {
   "type": "marketplace",
   "settings": {}
  }
 },
 "order": [
  "hero",
  "cats",
  "spot",
  "main"
 ]
}`,"templates/page.json":`{
 "sections": {
  "main": {
   "type": "main-page",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/password.liquid":`{% layout 'password' %}<div class="wrap empty"><img src="{{ 'logo-malabisy.png' | asset_url }}" alt="Malabisy" width="300" height="45"><p class="lede">{{ shop.password_message }}</p>{% form 'storefront_password' %}{{ form.errors | default_errors }}<label class="lbl" for="p">{{ 'account.password' | t }}</label><input class="field" id="p" type="password" name="password"><button class="btn" style="margin-top:14px">{{ 'account.login' | t }}</button>{% endform %}</div>
`,"templates/product.json":`{
 "sections": {
  "main": {
   "type": "main-product",
   "settings": {}
  },
  "also": {
   "type": "recommendations",
   "settings": {}
  }
 },
 "order": [
  "main",
  "also"
 ]
}`,"templates/search.json":`{
 "sections": {
  "main": {
   "type": "main-search",
   "settings": {}
  }
 },
 "order": [
  "main"
 ]
}`,"templates/customers/account.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'a11y.account' | t }}</h1><p>{{ customer.name }} <a class="link" href="{{ routes.account_logout_url }}">{{ 'account.logout' | t }}</a></p><h2 class="d3" style="margin:32px 0 12px">{{ 'account.orders' | t }}</h2>{% if customer.orders.size == 0 %}<p>{{ 'account.none' | t }}</p>{% endif %}{% for o in customer.orders %}<p style="padding:14px 0;border-top:1px solid var(--line)"><a class="link" href="{{ o.customer_url }}">{{ o.name }}</a> {{ o.created_at | date: '%d/%m/%Y' }} {{ o.fulfillment_status_label }} {{ o.total_price | money }}</p>{% endfor %}<p style="margin-top:20px"><a class="link" href="{{ routes.account_addresses_url }}">{{ 'account.addresses' | t }}</a></p></div>
`,"templates/customers/activate_account.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.password' | t }}</h1>{% form 'activate_customer_password' %}{{ form.errors | default_errors }}<label class="lbl" for="p">{{ 'account.password' | t }}</label><input class="field" id="p" type="password" name="customer[password]" required><label class="lbl" for="p2">{{ 'account.password' | t }}</label><input class="field" id="p2" type="password" name="customer[password_confirmation]" required><button class="btn" style="margin-top:18px">{{ 'account.save' | t }}</button>{% endform %}</div>
`,"templates/customers/addresses.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.addresses' | t }}</h1>{% for a in customer.addresses %}<div style="padding:16px 0;border-top:1px solid var(--line)">{{ a | format_address }}</div>{% endfor %}<p><a class="link" href="{{ routes.account_url }}">{{ 'account.orders' | t }}</a></p></div>
`,"templates/customers/login.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.login' | t }}</h1>{% form 'customer_login' %}{{ form.errors | default_errors }}<label class="lbl" for="e">{{ 'account.email' | t }}</label><input class="field" id="e" type="email" name="customer[email]" autocomplete="email" required><label class="lbl" for="p">{{ 'account.password' | t }}</label><input class="field" id="p" type="password" name="customer[password]" autocomplete="current-password" required><button class="btn btn--full" style="margin-top:18px">{{ 'account.login' | t }}</button>{% endform %}<p style="margin-top:18px"><a class="link" href="{{ routes.account_register_url }}">{{ 'account.create' | t }}</a></p><h2 class="d3" style="margin-top:48px">{{ 'account.forgot' | t }}</h2>{% form 'recover_customer_password' %}{{ form.errors | default_errors }}<label class="lbl" for="r">{{ 'account.email' | t }}</label><input class="field" id="r" type="email" name="email" required><button class="btn btn--ghost" style="margin-top:14px">{{ 'account.reset' | t }}</button>{% endform %}</div>
`,"templates/customers/order.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.order' | t }} {{ order.name }}</h1><p>{{ order.created_at | date: '%d/%m/%Y' }} {{ order.fulfillment_status_label }}</p>{% for i in order.line_items %}<p style="padding:12px 0;border-top:1px solid var(--line)">{{ i.title }} \xD7 {{ i.quantity }} <b>{{ i.final_line_price | money }}</b></p>{% endfor %}<p class="tot"><span>{{ 'cart.total' | t }}</span><span>{{ order.total_price | money }}</span></p></div>
`,"templates/customers/register.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.create' | t }}</h1>{% form 'create_customer' %}{{ form.errors | default_errors }}<label class="lbl" for="f">{{ 'account.first' | t }}</label><input class="field" id="f" name="customer[first_name]" autocomplete="given-name"><label class="lbl" for="l">{{ 'account.last' | t }}</label><input class="field" id="l" name="customer[last_name]" autocomplete="family-name"><label class="lbl" for="e">{{ 'account.email' | t }}</label><input class="field" id="e" type="email" name="customer[email]" autocomplete="email" required><label class="lbl" for="p">{{ 'account.password' | t }}</label><input class="field" id="p" type="password" name="customer[password]" autocomplete="new-password" required><button class="btn btn--full" style="margin-top:18px">{{ 'account.create' | t }}</button>{% endform %}</div>
`,"templates/customers/reset_password.liquid":`<div class="wrap pagew sec" style="max-width:560px"><h1 class="d2">{{ 'account.password' | t }}</h1>{% form 'reset_customer_password' %}{{ form.errors | default_errors }}<label class="lbl" for="p">{{ 'account.password' | t }}</label><input class="field" id="p" type="password" name="customer[password]" required><label class="lbl" for="p2">{{ 'account.password' | t }}</label><input class="field" id="p2" type="password" name="customer[password_confirmation]" required><button class="btn" style="margin-top:18px">{{ 'account.save' | t }}</button>{% endform %}</div>
`,"layout/password.liquid":`<!doctype html><html lang="{{ request.locale.iso_code }}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{{ shop.name }}</title>{{ 'base.css' | asset_url | stylesheet_tag }}{{ content_for_header }}</head><body><main id="main">{{ content_for_layout }}</main></body></html>
`,"layout/theme.liquid":`<!doctype html>
<html lang="{{ request.locale.iso_code }}" dir="{% if request.locale.iso_code == 'ar' %}rtl{% else %}ltr{% endif %}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="{{ canonical_url }}">
{% render 'seo-meta' %}
<link rel="preload" href="{{ 'archivo-latin.woff2' | asset_url }}" as="font" type="font/woff2" crossorigin>
{% if request.locale.iso_code == 'ar' %}<link rel="preload" href="{{ 'cairo-arabic.woff2' | asset_url }}" as="font" type="font/woff2" crossorigin>{% endif %}
{% if settings.favicon != blank %}<link rel="icon" href="{{ settings.favicon | image_url: width: 48 }}">{% endif %}
{{ 'base.css' | asset_url | stylesheet_tag }}
{{ content_for_header }}
{% render 'json-ld' %}
</head>
<body class="t-{{ template.name | handleize }}">
<a class="skip" href="#main">{{ 'a11y.skip' | t }}</a>
{% sections 'header-group' %}
<main id="main" tabindex="-1">
{%- if request.path contains '/policies/shipping-policy' -%}{% render 'policy-shipping' %}
{%- elsif request.path contains '/policies/refund-policy' -%}{% render 'policy-returns' %}
{%- elsif request.path contains '/policies/' -%}<div class="wrap pagew sec rte">{{ content_for_layout }}</div>
{%- else -%}{{ content_for_layout }}{%- endif -%}
</main>
{% sections 'footer-group' %}
{% section 'cart-drawer' %}
{% section 'helper' %}
<script>window.MLB={root:{{ routes.root_url | json }},cart:{add:{{ routes.cart_add_url | json }},change:{{ routes.cart_change_url | json }},url:{{ routes.cart_url | json }}},suggest:{{ routes.predictive_search_url | json }},search:{{ routes.search_url | json }},locale:{{ request.locale.iso_code | json }},t:{empty:{{ 'cart.empty' | t | json }},remove:{{ 'cart.remove' | t | json }},soldout:{{ 'product.sold_out' | t | json }},add:{{ 'product.add' | t | json }},choose:{{ 'product.choose' | t | json }},colours:{{ 'product.colours' | t | json }},none:{{ 'search.none' | t | json }},all:{{ 'search.all' | t | json }},error:{{ 'cart.error' | t | json }}}};<\/script>
<script src="{{ 'theme.js' | asset_url }}" defer><\/script>
</body>
</html>
`,"locales/ar.json":`{
 "a11y": {
  "skip": "\u0627\u0646\u062A\u0642\u0644\u064A \u0644\u0644\u0645\u062D\u062A\u0648\u0649",
  "pages": "\u0627\u0644\u0635\u0641\u062D\u0627\u062A",
  "menu": "\u0627\u0644\u0642\u0627\u0626\u0645\u0629",
  "close": "\u0625\u063A\u0644\u0627\u0642",
  "search": "\u0628\u062D\u062B",
  "bag": "\u0627\u0644\u0634\u0646\u0637\u0629",
  "account": "\u062D\u0633\u0627\u0628\u064A",
  "less": "\u0623\u0642\u0644 \u0628\u0648\u0627\u062D\u062F",
  "more": "\u0623\u0643\u062A\u0631 \u0628\u0648\u0627\u062D\u062F"
 },
 "general": {
  "previous": "\u0627\u0644\u0633\u0627\u0628\u0642",
  "next": "\u0627\u0644\u062A\u0627\u0644\u064A",
  "view_all": "\u0634\u0648\u0641\u064A \u0627\u0644\u0643\u0644",
  "home": "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
  "back": "\u0627\u0631\u062C\u0639\u064A \u0644\u0644\u062A\u0633\u0648\u0642",
  "send": "\u0625\u0631\u0633\u0627\u0644"
 },
 "world": {
  "label": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644",
  "market": "\u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633",
  "label_sub": "\u062A\u0635\u0627\u0645\u064A\u0645\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0648\u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \u063A\u064A\u0631 \u0647\u0646\u0627",
  "market_sub": "\u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0628\u0631\u0627\u0646\u062F \u062A\u0627\u0646\u064A \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F",
  "note1": "\u062A\u0648\u0635\u064A\u0644 \u0645\u0646 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644",
  "note2": "14 \u064A\u0648\u0645 \u0644\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644",
  "note3": "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
  "nav": "\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u062A\u062C\u0631"
 },
 "label": {
  "badge": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644",
  "about": "\u062A\u0635\u0645\u064A\u0645 \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0648\u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u063A\u064A\u0631 \u0647\u0646\u0627.",
  "designs": {
   "one": "\u062A\u0635\u0645\u064A\u0645 \u0648\u0627\u062D\u062F",
   "other": "{{ count }} \u062A\u0635\u0645\u064A\u0645"
  },
  "pieces": "{{ count }} \u0642\u0637\u0639\u0629 \u0628\u0643\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646"
 },
 "market": {
  "about": "{{ brand }} \u0639\u0644\u0649 \u0645\u0644\u0627\u0628\u064A\u0633\u064A. \u0634\u0646\u0637\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u062F\u0641\u0639 \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629.",
  "more": "\u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 {{ brand }}"
 },
 "product": {
  "now": "\u0627\u0644\u0633\u0639\u0631 \u062F\u0644\u0648\u0642\u062A\u064A",
  "was": "\u0627\u0644\u0633\u0639\u0631 \u0642\u0628\u0644",
  "sold_out": "\u062E\u0644\u0635",
  "add": "\u0636\u064A\u0641\u064A \u0644\u0644\u0634\u0646\u0637\u0629",
  "buy": "\u0627\u0634\u062A\u0631\u064A \u062F\u0644\u0648\u0642\u062A\u064A",
  "choose": "\u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633",
  "express": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0625\u0643\u0633\u0628\u0631\u0633",
  "express_text": "\u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0645\u062E\u0632\u0646\u0646\u0627\u060C \u0648\u0645\u062A\u0631\u0627\u062C\u0639 \u0648\u0645\u062A\u063A\u0644\u0641 \u0628\u0625\u064A\u062F \u0641\u0631\u064A\u0642\u0646\u0627.",
  "colours": "\u0623\u0644\u0648\u0627\u0646",
  "colour": "\u0627\u0644\u0644\u0648\u0646",
  "other_colours": "\u0646\u0641\u0633 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0627\u0646\u064A\u0629",
  "details": "\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u0644\u0639\u0646\u0627\u064A\u0629",
  "size_fit": "\u0627\u0644\u0645\u0642\u0627\u0633",
  "delivery": "\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639",
  "reviews": "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
  "reviews_none": "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u0642\u064A\u064A\u0645\u0627\u062A. \u0628\u0639\u062F \u0645\u0627 \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u064A\u0648\u0635\u0644\u0643 \u0647\u0646\u0633\u0623\u0644\u0643 \u0639\u0646 \u0631\u0623\u064A\u0643.",
  "ask_size": "\u0645\u062D\u062A\u0627\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0642\u0627\u0633\u061F \u0627\u0633\u0623\u0644\u064A\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
  "quantity": "\u0627\u0644\u0643\u0645\u064A\u0629",
  "also": "\u064A\u0644\u064A\u0642 \u0639\u0644\u0649 \u062F\u0647",
  "photo": "\u0635\u0648\u0631\u0629 {{ n }} \u0645\u0646 {{ title }}",
  "sku": "\u0643\u0648\u062F \u0627\u0644\u0645\u0646\u062A\u062C"
 },
 "facts": {
  "delivery": "\u0647\u064A\u0648\u0635\u0644\u0643 \u0641\u064A 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644",
  "delivery_text": "\u0628\u0646\u0623\u0643\u062F \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0648\u0628\u0639\u062F\u0647\u0627 \u0628\u064A\u0637\u0644\u0639 \u0644\u0643.",
  "returns": "\u0645\u0634 \u0634\u0628\u0647\u0643\u061F \u0645\u0639\u0627\u0643\u064A 14 \u064A\u0648\u0645",
  "returns_text": "\u0631\u062C\u0651\u0639\u064A \u0623\u0648 \u0628\u062F\u0651\u0644\u064A \u0645\u0646 \u064A\u0648\u0645 \u0645\u0627 \u064A\u0648\u0635\u0644\u0643.",
  "cod": "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
  "cod_text": "\u0623\u0648 \u0627\u062F\u0641\u0639\u064A \u0628\u0627\u0644\u0643\u0627\u0631\u062A \u0648\u0625\u0646\u062A\u064A \u0628\u062A\u0637\u0644\u0628\u064A.",
  "cost": "\u0633\u0639\u0631 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
  "cost_text": "\u0628\u064A\u0638\u0647\u0631 \u062D\u0633\u0628 \u0639\u0646\u0648\u0627\u0646\u0643 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062F\u0641\u0639\u064A."
 },
 "home": {
  "ask": "\u0639\u0646\u062F\u0643 \u0633\u0624\u0627\u0644 \u062A\u0627\u0646\u064A\u061F \u0627\u0628\u0639\u062A\u064A\u0644\u0646\u0627 \u0648\u062D\u062F \u0645\u0646 \u0627\u0644\u0641\u0631\u064A\u0642 \u0647\u064A\u0631\u062F \u0639\u0644\u064A\u0643\u064A.",
  "faq": "\u0645\u0647\u0645 \u062A\u0639\u0631\u0641\u064A\u0647 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0637\u0644\u0628\u064A"
 },
 "faq": {
  "q1": "\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0628\u064A\u0627\u062E\u062F \u0642\u062F \u0625\u064A\u0647\u061F",
  "a1": "\u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0628\u064A\u0648\u0635\u0644\u0643 \u0641\u064A 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644.",
  "q2": "\u0623\u0642\u062F\u0631 \u0623\u0631\u062C\u0651\u0639\u0647 \u0644\u0648 \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u061F",
  "a2": "\u0623\u064A\u0648\u0647\u060C \u062E\u0644\u0627\u0644 14 \u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645. \u0633\u064A\u0628\u064A\u0647 \u0645\u0646 \u063A\u064A\u0631 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0628\u0627\u0644\u062A\u0627\u062C \u0648\u0627\u0644\u062A\u063A\u0644\u064A\u0641 \u0628\u062A\u0627\u0639\u0647.",
  "q3": "\u0623\u0637\u0644\u0628 \u0645\u0642\u0627\u0633 \u0625\u064A\u0647\u061F",
  "a3": "\u0643\u0644 \u0642\u0637\u0639\u0629 \u0645\u0646 \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644 \u0644\u064A\u0647\u0627 \u062C\u062F\u0648\u0644 \u0645\u0642\u0627\u0633\u0627\u062A \u0628\u0627\u0644\u0633\u0646\u062A\u064A \u0641\u064A \u0635\u0641\u062D\u062A\u0647\u0627. \u0644\u0648 \u0628\u064A\u0646 \u0645\u0642\u0627\u0633\u064A\u0646\u060C \u0627\u0628\u0639\u062A\u064A\u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",
  "q4": "\u0623\u0642\u062F\u0631 \u0623\u062F\u0641\u0639 \u0644\u0645\u0627 \u064A\u0648\u0635\u0644\u061F",
  "a4": "\u0623\u064A\u0648\u0647. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0623\u0648 \u0627\u062F\u0641\u0639\u064A \u0628\u0627\u0644\u0643\u0627\u0631\u062A.",
  "q5": "\u0625\u064A\u0647 \u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644 \u0648\u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633\u061F",
  "a5": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644 \u062A\u0635\u0645\u064A\u0645\u0646\u0627 \u0625\u062D\u0646\u0627 \u0648\u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u063A\u064A\u0631 \u0647\u0646\u0627. \u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633 \u0628\u064A\u062C\u0645\u0639 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u062A\u0627\u0646\u064A\u0629. \u0648\u062A\u0642\u062F\u0631\u064A \u062A\u0634\u062A\u0631\u064A \u0645\u0646 \u0627\u0644\u0627\u062A\u0646\u064A\u0646 \u0641\u064A \u0623\u0648\u0631\u062F\u0631 \u0648\u0627\u062D\u062F.",
  "q6": "\u0645\u0648\u062C\u0648\u062F \u0644\u0648\u0646 \u062A\u0627\u0646\u064A\u061F",
  "a6": "\u0628\u0635\u064A \u0639\u0644\u0649 \u062F\u0648\u0627\u064A\u0631 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u062A\u062D\u062A \u0627\u0644\u0645\u0646\u062A\u062C. \u0643\u0644 \u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u0641\u062A\u062D \u0646\u0641\u0633 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0628\u0627\u0644\u0644\u0648\u0646 \u062F\u0647."
 },
 "returns": {
  "title": "\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644",
  "lede": "\u0645\u0639\u0627\u0643\u064A 14 \u064A\u0648\u0645 \u0645\u0646 \u064A\u0648\u0645 \u0645\u0627 \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u064A\u0648\u0635\u0644\u0643.",
  "start": "\u0627\u0628\u062F\u0626\u064A \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0623\u0648 \u0627\u0633\u062A\u0628\u062F\u0627\u0644",
  "h1": "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u064A\u062A\u0631\u062C\u0639",
  "p1": "\u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u0641\u064A\u0647\u0627 \u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u062C\u0648\u062F\u0629 \u0623\u0648 \u0627\u0644\u0645\u0642\u0627\u0633. \u0631\u062C\u0651\u0639\u064A\u0647\u0627 \u0645\u0646 \u063A\u064A\u0631 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u060C \u0628\u0627\u0644\u062A\u063A\u0644\u064A\u0641 \u0627\u0644\u0623\u0635\u0644\u064A \u0648\u0643\u0644 \u0627\u0644\u062A\u0627\u062C\u0627\u062A.",
  "h2": "\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644",
  "p2": "\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u062E\u0644\u0627\u0644 14 \u064A\u0648\u0645 \u0645\u062C\u0627\u0646\u064A\u060C \u0637\u0648\u0644 \u0645\u0627 \u0627\u0644\u0645\u0642\u0627\u0633 \u0623\u0648 \u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632\u0627\u0647\u0627 \u0645\u062A\u0627\u062D\u0629.",
  "h3": "\u0645\u0635\u0627\u0631\u064A\u0641 \u0634\u062D\u0646 \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639",
  "p3": "\u0645\u0635\u0627\u0631\u064A\u0641 \u0634\u062D\u0646 \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0639\u0644\u064A\u0643\u064A. \u0648\u0644\u0648 \u0631\u0641\u0636\u062A\u064A \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0645\u0635\u0627\u0631\u064A\u0641 \u0627\u0644\u0634\u062D\u0646 \u0628\u062A\u062A\u062D\u0633\u0628.",
  "h4": "\u0641\u0644\u0648\u0633\u0643 \u0628\u062A\u0631\u062C\u0639 \u0625\u0632\u0627\u064A",
  "p4": "\u0628\u0646\u0631\u062C\u0651\u0639 \u0627\u0644\u0641\u0644\u0648\u0633 \u062E\u0644\u0627\u0644 14 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0628\u0639\u062F \u0645\u0627 \u0646\u0641\u062D\u0635 \u0627\u0644\u0642\u0637\u0639\u0629. \u0627\u0644\u062F\u0641\u0639 \u0628\u0627\u0644\u0643\u0627\u0631\u062A \u0623\u0648 \u0627\u0644\u0645\u062D\u0641\u0638\u0629 \u0628\u064A\u0631\u062C\u0639 \u0628\u0646\u0641\u0633 \u0627\u0644\u0637\u0631\u064A\u0642\u0629. \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0628\u064A\u0631\u062C\u0639 \u0631\u0635\u064A\u062F \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631.",
  "h5": "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0645\u0627\u064A\u062A\u0631\u062C\u0639\u0634",
  "p5": "\u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629 \u0648\u0627\u0644\u0643\u0648\u0631\u0633\u064A\u0647\u0627\u062A \u0648\u0627\u0644\u0644\u0627\u0646\u062C\u064A\u0631\u064A \u0648\u0627\u0644\u0645\u0627\u064A\u0648\u0647\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0627\u0628\u0627\u062A \u0648\u0627\u0644\u0639\u0637\u0648\u0631 \u0648\u0645\u0633\u062A\u062D\u0636\u0631\u0627\u062A \u0627\u0644\u062A\u062C\u0645\u064A\u0644.",
  "h6": "\u0627\u0641\u062D\u0635\u064A \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
  "p6": "\u0645\u0646 \u062D\u0642\u0643 \u062A\u0641\u062A\u062D\u064A \u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0642\u062F\u0627\u0645 \u0627\u0644\u0645\u0646\u062F\u0648\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0633\u062A\u0644\u0645\u064A\u0647."
 },
 "shipping": {
  "title": "\u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644",
  "lede": "\u0627\u0644\u0623\u0648\u0631\u062F\u0631 \u0628\u064A\u0648\u0635\u0644\u0643 \u0641\u064A 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644.",
  "h1": "\u0648\u0642\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
  "p1": "\u0645\u0646 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u0645\u0646 \u064A\u0648\u0645 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0623\u0648\u0631\u062F\u0631.",
  "h2": "\u0633\u0639\u0631 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
  "p2": "\u0627\u0643\u062A\u0628\u064A \u0639\u0646\u0648\u0627\u0646\u0643 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u062F\u0641\u0639 \u0648\u0647\u064A\u0638\u0647\u0631 \u0627\u0644\u0633\u0639\u0631 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062F\u0641\u0639\u064A.",
  "h3": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0625\u0643\u0633\u0628\u0631\u0633",
  "p3": "\u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u0639\u0644\u064A\u0647\u0627 \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0625\u0643\u0633\u0628\u0631\u0633 \u0628\u062A\u0637\u0644\u0639 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0645\u062E\u0632\u0646\u0646\u0627.",
  "h4": "\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639",
  "p4": "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0623\u0648 \u0628\u0627\u0644\u0643\u0627\u0631\u062A \u0648\u0625\u0646\u062A\u064A \u0628\u062A\u0637\u0644\u0628\u064A.",
  "h5": "\u0645\u062D\u062A\u0627\u062C\u0629 \u0645\u0633\u0627\u0639\u062F\u0629 \u0641\u064A \u0623\u0648\u0631\u062F\u0631\u061F",
  "p5": "\u0627\u0628\u0639\u062A\u064A\u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648 \u0639\u0644\u0649 support@malabisy.com \u0648\u0645\u0639\u0627\u0643\u064A \u0631\u0642\u0645 \u0627\u0644\u0623\u0648\u0631\u062F\u0631."
 },
 "size": {
  "title": "\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A",
  "lede": "\u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0642\u0637\u0639\u0629 \u0646\u0641\u0633\u0647\u0627 \u0628\u0627\u0644\u0633\u0646\u062A\u064A \u0648\u0647\u064A \u0645\u0641\u0631\u0648\u062F\u0629. \u0642\u0627\u0631\u0646\u064A\u0647\u0627 \u0628\u0642\u0637\u0639\u0629 \u0639\u0646\u062F\u0643.",
  "caption": "\u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0642\u0637\u0639\u0629 \u0628\u0627\u0644\u0633\u0646\u062A\u064A",
  "size": "\u0627\u0644\u0645\u0642\u0627\u0633",
  "shoulder": "\u0627\u0644\u0643\u062A\u0641",
  "chest": "\u0627\u0644\u0635\u062F\u0631",
  "waist": "\u0627\u0644\u0648\u0633\u0637",
  "stomach": "\u0627\u0644\u0628\u0637\u0646",
  "hips": "\u0627\u0644\u0623\u0631\u062F\u0627\u0641",
  "length": "\u0627\u0644\u0637\u0648\u0644",
  "note": "\u0628\u0627\u0644\u0633\u0646\u062A\u064A\u060C \u0648\u0627\u0644\u0642\u0637\u0639\u0629 \u0645\u0641\u0631\u0648\u062F\u0629.",
  "market": "\u0645\u0642\u0627\u0633\u0627\u062A \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633 \u0645\u0648\u062C\u0648\u062F\u0629 \u0641\u064A \u0635\u0641\u062D\u0629 \u0643\u0644 \u0645\u0646\u062A\u062C."
 },
 "cart": {
  "title": "\u0634\u0646\u0637\u062A\u0643",
  "empty": "\u0634\u0646\u0637\u062A\u0643 \u0641\u0627\u0636\u064A\u0629.",
  "remove": "\u0634\u064A\u0644",
  "total": "\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A",
  "note": "\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0628\u064A\u062A\u0636\u0627\u0641 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u062F\u0641\u0639.",
  "checkout": "\u0643\u0645\u0651\u0644\u064A \u0627\u0644\u0623\u0648\u0631\u062F\u0631",
  "view": "\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0634\u0646\u0637\u0629",
  "error": "\u0645\u0627\u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u0636\u064A\u0641\u0647\u0627. \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0642\u0627\u0633 \u062A\u0627\u0646\u064A \u0648\u062C\u0631\u0628\u064A.",
  "order_note": "\u0645\u0644\u0627\u062D\u0638\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0648\u0631\u062F\u0631"
 },
 "search": {
  "title": "\u0627\u0644\u0628\u062D\u062B",
  "placeholder": "\u0645\u0639\u0637\u0641\u060C \u0628\u0631\u0627\u0646\u062F\u060C \u0644\u0648\u0646\u2026",
  "results": {
   "one": "\u0646\u062A\u064A\u062C\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0640 \\"{{ terms }}\\"",
   "other": "{{ count }} \u0646\u062A\u064A\u062C\u0629 \u0644\u0640 \\"{{ terms }}\\""
  },
  "none": "\u0645\u0641\u064A\u0634 \u0646\u062A\u064A\u062C\u0629. \u062C\u0631\u0628\u064A \u0643\u0644\u0645\u0629 \u0648\u0627\u062D\u062F\u0629 \u0632\u064A \\"\u0645\u0639\u0637\u0641\\".",
  "all": "\u0634\u0648\u0641\u064A \u0643\u0644 \u0627\u0644\u0646\u062A\u0627\u064A\u062C"
 },
 "collection": {
  "filter": "\u0641\u0644\u062A\u0631",
  "sort": "\u062A\u0631\u062A\u064A\u0628",
  "items": {
   "one": "\u0645\u0646\u062A\u062C \u0648\u0627\u062D\u062F",
   "other": "{{ count }} \u0645\u0646\u062A\u062C"
  },
  "show": "\u0634\u0648\u0641\u064A {{ count }} \u0645\u0646\u062A\u062C",
  "clear": "\u0627\u0645\u0633\u062D\u064A \u0627\u0644\u0643\u0644",
  "empty": "\u0645\u0641\u064A\u0634 \u0645\u0646\u062A\u062C\u0627\u062A \u0628\u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u062F\u064A.",
  "from": "\u0645\u0646",
  "to": "\u0644\u0640",
  "everything": "\u0627\u0644\u0643\u0644",
  "brands": "\u0643\u0644 \u0627\u0644\u0628\u0631\u0627\u0646\u062F\u0627\u062A",
  "categories": "\u062A\u0633\u0648\u0642\u064A \u062D\u0633\u0628 \u0627\u0644\u0642\u0633\u0645",
  "market_title": "\u0627\u0644\u0645\u0627\u0631\u0643\u062A \u0628\u0644\u064A\u0633",
  "market_text": "\u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0628\u0631\u0627\u0646\u062F \u0641\u064A \u0634\u0646\u0637\u0629 \u0648\u0627\u062D\u062F\u0629. \u0627\u062E\u062A\u0627\u0631\u064A \u0628\u0631\u0627\u0646\u062F \u062A\u0639\u0631\u0641\u064A\u0647\u060C \u0623\u0648 \u0627\u0628\u062F\u0626\u064A \u0628\u0627\u0644\u0644\u064A \u0645\u062D\u062A\u0627\u062C\u0627\u0647.",
  "questions": "\u0642\u0628\u0644 \u0645\u0627 \u062A\u0637\u0644\u0628\u064A"
 },
 "helper": {
  "open": "\u0633\u0627\u0639\u062F\u064A\u0646\u064A \u0623\u062E\u062A\u0627\u0631",
  "q1": "\u0628\u062A\u062F\u0648\u0651\u0631\u064A \u0639\u0644\u0649 \u0625\u064A\u0647\u061F",
  "q2": "\u0646\u062F\u0648\u0651\u0631 \u0641\u064A\u0646\u061F",
  "q3": "\u0645\u064A\u0632\u0627\u0646\u064A\u062A\u0643 \u0643\u0627\u0645 \u0644\u0644\u0642\u0637\u0639\u0629\u061F",
  "b1": "\u0644\u062D\u062F 1,000 \u062C\u0646\u064A\u0647",
  "b2": "\u0645\u0646 1,000 \u0644\u0640 2,000 \u062C\u0646\u064A\u0647",
  "b3": "\u0623\u0643\u062A\u0631 \u0645\u0646 2,000 \u062C\u0646\u064A\u0647",
  "b0": "\u0623\u064A \u0633\u0639\u0631",
  "both": "\u0627\u0644\u0627\u062A\u0646\u064A\u0646",
  "back": "\u0627\u0628\u062F\u0626\u064A \u0645\u0646 \u0627\u0644\u0623\u0648\u0644"
 },
 "footer": {
  "shop": "\u062A\u0633\u0648\u0642\u064A",
  "help": "\u0645\u0633\u0627\u0639\u062F\u0629",
  "newsletter": "\u0627\u0644\u062C\u062F\u064A\u062F \u0639\u0644\u0649 \u0625\u064A\u0645\u064A\u0644\u0643",
  "email": "\u0625\u064A\u0645\u064A\u0644\u0643",
  "join": "\u0627\u0634\u062A\u0631\u0643\u064A",
  "thanks": "\u0634\u0643\u0631\u064B\u0627. \u0627\u062A\u0636\u0641\u062A\u064A \u0644\u0644\u0642\u0627\u064A\u0645\u0629.",
  "rights": "\u0643\u0644 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629."
 },
 "meta": {
  "home_title": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A | \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0645\u0648\u0636\u0629 \u0645\u0635\u0631\u064A\u0629 \u0648\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644",
  "home_desc": "\u062A\u0633\u0648\u0642\u064A \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644 \u0648\u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0628\u0631\u0627\u0646\u062F \u0641\u064A \u0623\u0648\u0631\u062F\u0631 \u0648\u0627\u062D\u062F. \u062A\u0648\u0635\u064A\u0644 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644\u060C \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0648\u0627\u0633\u062A\u0631\u062C\u0627\u0639 14 \u064A\u0648\u0645.",
  "tail": "\u062A\u0648\u0635\u064A\u0644 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u0648\u0627\u0633\u062A\u0631\u062C\u0627\u0639 14 \u064A\u0648\u0645.",
  "collection": "\u062A\u0633\u0648\u0642\u064A {{ title }} \u0639\u0644\u0649 \u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u0641\u064A \u0623\u0648\u0631\u062F\u0631 \u0648\u0627\u062D\u062F. \u062A\u0648\u0635\u064A\u0644 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u0648\u0627\u0633\u062A\u0631\u062C\u0627\u0639 14 \u064A\u0648\u0645.",
  "product": "{{ title }} \u0645\u0646 {{ brand }} \u0639\u0644\u0649 \u0645\u0644\u0627\u0628\u064A\u0633\u064A. \u062A\u0648\u0635\u064A\u0644 3 \u0644\u0640 5 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644\u060C \u0648\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0648\u0627\u0633\u062A\u0631\u062C\u0627\u0639 14 \u064A\u0648\u0645.",
  "brand": "\u0645\u0644\u0627\u0628\u064A\u0633\u064A",
  "egypt": "\u0623\u0648\u0646\u0644\u0627\u064A\u0646 \u0641\u064A \u0645\u0635\u0631"
 },
 "account": {
  "login": "\u0633\u062C\u0644\u064A \u062F\u062E\u0648\u0644",
  "email": "\u0627\u0644\u0625\u064A\u0645\u064A\u0644",
  "password": "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631",
  "forgot": "\u0646\u0633\u064A\u062A\u064A \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631\u061F",
  "create": "\u0627\u0639\u0645\u0644\u064A \u062D\u0633\u0627\u0628",
  "first": "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644",
  "last": "\u0627\u0633\u0645 \u0627\u0644\u0639\u064A\u0644\u0629",
  "orders": "\u0623\u0648\u0631\u062F\u0631\u0627\u062A\u0643",
  "none": "\u0644\u0633\u0647 \u0645\u0627\u0639\u0645\u0644\u062A\u064A\u0634 \u0623\u0648\u0631\u062F\u0631.",
  "logout": "\u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C",
  "reset": "\u0627\u0628\u0639\u062A\u064A \u0644\u064A\u0646\u0643 \u0627\u0644\u062A\u063A\u064A\u064A\u0631",
  "order": "\u0623\u0648\u0631\u062F\u0631",
  "addresses": "\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646",
  "save": "\u062D\u0641\u0638"
 },
 "contact": {
  "name": "\u0627\u0633\u0645\u0643",
  "message": "\u0646\u0633\u0627\u0639\u062F\u0643 \u0641\u064A \u0625\u064A\u0647\u061F",
  "thanks": "\u0634\u0643\u0631\u064B\u0627. \u0647\u0646\u0631\u062F \u0639\u0644\u064A\u0643\u064A \u0628\u0627\u0644\u0625\u064A\u0645\u064A\u0644.",
  "whatsapp": "\u0627\u0628\u0639\u062A\u064A\u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628"
 },
 "e404": {
  "title": "\u0627\u0644\u0635\u0641\u062D\u0629 \u062F\u064A \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629",
  "text": "\u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646 \u0627\u062A\u0646\u0642\u0644\u062A. \u062F\u0648\u0651\u0631\u064A \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632\u0627\u0647\u060C \u0623\u0648 \u0627\u0631\u062C\u0639\u064A \u0644\u0644\u0645\u062A\u062C\u0631."
 }
}`,"locales/en.default.json":`{
 "a11y": {
  "skip": "Skip to content",
  "pages": "Pages",
  "menu": "Menu",
  "close": "Close",
  "search": "Search",
  "bag": "Bag",
  "account": "Account",
  "less": "One less",
  "more": "One more"
 },
 "general": {
  "previous": "Previous",
  "next": "Next",
  "view_all": "View all",
  "home": "Home",
  "back": "Back to shopping",
  "send": "Send"
 },
 "world": {
  "label": "Malabisy Label",
  "market": "Marketplace",
  "label_sub": "Our own designs, sold only here",
  "market_sub": "50+ other brands in one place",
  "note1": "Delivery in 3 to 5 working days",
  "note2": "14 days to return or exchange",
  "note3": "Cash on delivery",
  "nav": "Choose a store"
 },
 "label": {
  "badge": "Malabisy Label",
  "about": "Designed by Malabisy and sold only here.",
  "designs": {
   "one": "{{ count }} design",
   "other": "{{ count }} designs"
  },
  "pieces": "{{ count }} pieces in every colour"
 },
 "market": {
  "about": "Sold on Malabisy by {{ brand }}. One bag, one checkout.",
  "more": "More from {{ brand }}"
 },
 "product": {
  "now": "Price now",
  "was": "Price before",
  "sold_out": "Sold out",
  "add": "Add to bag",
  "buy": "Buy now",
  "choose": "Choose a size",
  "express": "Malabisy Express",
  "express_text": "Ships from our own warehouse, checked and packed by our team.",
  "colours": "colours",
  "colour": "Colour",
  "other_colours": "Same design, other colours",
  "details": "Details and care",
  "size_fit": "Size and fit",
  "delivery": "Delivery and returns",
  "reviews": "Reviews",
  "reviews_none": "No reviews yet. After your order arrives, we will ask what you think.",
  "ask_size": "Not sure about your size? Ask us on WhatsApp",
  "quantity": "Quantity",
  "also": "Goes well with this",
  "photo": "Photo {{ n }} of {{ title }}",
  "sku": "Product code"
 },
 "facts": {
  "delivery": "With you in 3 to 5 working days",
  "delivery_text": "We confirm your order, then send it out.",
  "returns": "Not quite you? 14 days",
  "returns_text": "Return or exchange from the day it arrives.",
  "cod": "Cash on delivery",
  "cod_text": "Or pay by card when you order.",
  "cost": "Delivery cost",
  "cost_text": "Shown for your address before you pay."
 },
 "home": {
  "ask": "Something else on your mind? Write to us and a person answers.",
  "faq": "Good to know before you order"
 },
 "faq": {
  "q1": "How long does delivery take?",
  "a1": "Your order reaches you in 3 to 5 working days.",
  "q2": "Can I return it if it does not fit?",
  "a2": "Yes, within 14 days of receiving it. Keep it unused, with its tags and packaging.",
  "q3": "Which size should I order?",
  "a3": "Every Malabisy Label piece has a size table in centimetres on its page. If you are between two sizes, message us on WhatsApp.",
  "q4": "Can I pay when it arrives?",
  "a4": "Yes. Choose cash on delivery at checkout, or pay by card.",
  "q5": "What is the difference between Malabisy Label and the Marketplace?",
  "a5": "Malabisy Label is our own design, sold only here. The Marketplace brings other brands together. You can buy from both in one order.",
  "q6": "Do you have this in another colour?",
  "a6": "Look for the colour circles under the product. Each one opens the same design in that colour."
 },
 "returns": {
  "title": "Returns and exchanges",
  "lede": "You have 14 days from the day your order arrives.",
  "start": "Start a return or exchange",
  "h1": "What you can return",
  "p1": "Pieces with a quality or fit problem. Send them back unused, in their original packaging and with all tags on.",
  "h2": "Exchanges",
  "p2": "Exchanging within 14 days is free, as long as the size or piece you want is in stock.",
  "h3": "Delivery fees on returns",
  "p3": "Return delivery fees apply. If you refuse the order at the door, the delivery fee is still charged.",
  "h4": "Getting your money back",
  "p4": "We refund within 14 working days after we check the piece. Card and wallet payments go back the same way. Cash on delivery orders are refunded as store credit.",
  "h5": "What we cannot take back",
  "p5": "Underwear, shapewear, lingerie, swimwear, socks, perfume and cosmetics.",
  "h6": "Check it at the door",
  "p6": "You can open your package with the courier before you accept it."
 },
 "shipping": {
  "title": "Shipping and delivery",
  "lede": "Orders reach you in 3 to 5 working days.",
  "h1": "Delivery time",
  "p1": "3 to 5 working days from the day we confirm your order.",
  "h2": "Delivery cost",
  "p2": "Enter your address at checkout to see the cost before you pay.",
  "h3": "Malabisy Express",
  "p3": "Pieces marked Malabisy Express ship straight from our own warehouse.",
  "h4": "How you can pay",
  "p4": "Cash on delivery, or by card when you order.",
  "h5": "Need help with an order?",
  "p5": "Message us on WhatsApp or email support@malabisy.com with your order number."
 },
 "size": {
  "title": "Size chart",
  "lede": "Measurements of the garment in centimetres, laid flat. Compare them with a piece you already own.",
  "caption": "Garment measurements in centimetres",
  "size": "Size",
  "shoulder": "Shoulder",
  "chest": "Chest",
  "waist": "Waist",
  "stomach": "Stomach",
  "hips": "Hips",
  "length": "Length",
  "note": "In centimetres, garment laid flat.",
  "market": "For Marketplace brands, sizes are on each product page."
 },
 "cart": {
  "title": "Your bag",
  "empty": "Your bag is empty.",
  "remove": "Remove",
  "total": "Total",
  "note": "Delivery is added at checkout.",
  "checkout": "Checkout",
  "view": "View bag",
  "error": "That could not be added. Choose another size and try again.",
  "order_note": "Note for your order"
 },
 "search": {
  "title": "Search",
  "placeholder": "Coat, brand, colour\u2026",
  "results": {
   "one": "{{ count }} result for \u201C{{ terms }}\u201D",
   "other": "{{ count }} results for \u201C{{ terms }}\u201D"
  },
  "none": "Nothing matches that. Try one word, like \u201Ccoat\u201D.",
  "all": "See all results"
 },
 "collection": {
  "filter": "Filter",
  "sort": "Sort",
  "items": {
   "one": "{{ count }} item",
   "other": "{{ count }} items"
  },
  "show": "Show {{ count }} items",
  "clear": "Clear all",
  "empty": "Nothing matches these filters.",
  "from": "From",
  "to": "To",
  "everything": "Everything",
  "brands": "Brands A to Z",
  "categories": "Shop by category",
  "market_title": "The Marketplace",
  "market_text": "More than 50 brands in one bag. Pick a brand you know, or start with what you need.",
  "questions": "Before you order"
 },
 "helper": {
  "open": "Help me choose",
  "q1": "What are you looking for?",
  "q2": "Where should we look?",
  "q3": "What would you like to spend per piece?",
  "b1": "Up to LE 1,000",
  "b2": "LE 1,000 to 2,000",
  "b3": "Above LE 2,000",
  "b0": "Any price",
  "both": "Show me both",
  "back": "Start again"
 },
 "footer": {
  "shop": "Shop",
  "help": "Help",
  "newsletter": "New pieces by email",
  "email": "Your email",
  "join": "Join",
  "thanks": "Thank you. You are on the list.",
  "rights": "All rights reserved."
 },
 "meta": {
  "home_title": "Malabisy | Egyptian Fashion Brands and Our Own Label",
  "home_desc": "Shop Malabisy Label and more than 50 fashion brands in one order. Delivery in 3 to 5 working days, cash on delivery and 14-day returns.",
  "tail": "Delivery in 3 to 5 working days and 14-day returns.",
  "collection": "Shop {{ title }} on Malabisy, from brands you know, in one order. Delivery in 3 to 5 working days and 14-day returns.",
  "product": "{{ title }} by {{ brand }} on Malabisy. Delivery in 3 to 5 working days, cash on delivery and 14-day returns.",
  "brand": "Malabisy",
  "egypt": "Online in Egypt"
 },
 "account": {
  "login": "Log in",
  "email": "Email",
  "password": "Password",
  "forgot": "Forgot your password?",
  "create": "Create an account",
  "first": "First name",
  "last": "Last name",
  "orders": "Your orders",
  "none": "You have not placed an order yet.",
  "logout": "Log out",
  "reset": "Send reset link",
  "order": "Order",
  "addresses": "Addresses",
  "save": "Save"
 },
 "contact": {
  "name": "Your name",
  "message": "How can we help?",
  "thanks": "Thank you. We will reply by email.",
  "whatsapp": "Message us on WhatsApp"
 },
 "e404": {
  "title": "This page is not here",
  "text": "It may have moved. Search for a piece, or go back to the shop."
 }
}`,"config/settings_data.json":`{
 "current": {
  "label_vendor": "MALABISY",
  "label_collection": "malabisy",
  "return_days": 14,
  "whatsapp": "201041090437",
  "instagram": "https://www.instagram.com/malabisywoman",
  "facebook": "https://www.facebook.com/profile.php?id=100089627073029",
  "returns_portal": "https://return.malabisy.com/",
  "holiday": true,
  "holiday_end": "2027-01-08"
 },
 "presets": {
  "Default": {}
 }
}`,"config/settings_schema.json":`[
 {
  "name": "theme_info",
  "theme_name": "Malabisy",
  "theme_version": "1.0.0",
  "theme_author": "Malabisy",
  "theme_documentation_url": "https://malabisy.com",
  "theme_support_url": "https://malabisy.com/pages/contact"
 },
 {
  "name": "Malabisy Label and Marketplace",
  "settings": [
   {
    "type": "paragraph",
    "content": "Products with this vendor name are shown as Malabisy Label. Everything else is Marketplace."
   },
   {
    "type": "text",
    "id": "label_vendor",
    "label": "Vendor name of our own label",
    "default": "MALABISY"
   },
   {
    "type": "text",
    "id": "label_collection",
    "label": "Handle of the main label collection",
    "default": "malabisy"
   }
  ]
 },
 {
  "name": "Delivery and returns",
  "settings": [
   {
    "type": "number",
    "id": "return_days",
    "label": "Days to return",
    "default": 14
   },
   {
    "type": "text",
    "id": "delivery_cost",
    "label": "Delivery cost text",
    "info": "Example: LE 60 in Cairo, LE 80 elsewhere. Leave empty to say it shows at checkout."
   },
   {
    "type": "url",
    "id": "returns_portal",
    "label": "Returns portal link"
   }
  ]
 },
 {
  "name": "Contact and social",
  "settings": [
   {
    "type": "text",
    "id": "whatsapp",
    "label": "WhatsApp number with country code",
    "default": "201041090437"
   },
   {
    "type": "text",
    "id": "instagram",
    "label": "Instagram link",
    "default": "https://www.instagram.com/malabisywoman"
   },
   {
    "type": "text",
    "id": "facebook",
    "label": "Facebook link",
    "default": "https://www.facebook.com/profile.php?id=100089627073029"
   },
   {
    "type": "image_picker",
    "id": "favicon",
    "label": "Favicon"
   },
   {
    "type": "image_picker",
    "id": "share_image",
    "label": "Sharing image"
   }
  ]
 },
 {
  "name": "Christmas look",
  "settings": [
   {
    "type": "checkbox",
    "id": "holiday",
    "label": "Show lights, snow and the hat",
    "default": true
   },
   {
    "type": "text",
    "id": "holiday_end",
    "label": "Last day (year-month-day)",
    "default": "2027-01-08",
    "info": "The look turns itself off after this day."
   }
  ]
 }
]`,"dev/menus.json":`{
 "main-menu": [
  [
   "Women",
   "/collections/women",
   [
    [
     "Clothing",
     "/collections/women-clothing",
     [
      [
       "Tops & T-shirts",
       "/collections/women-tops-t-shirt"
      ],
      [
       "Shirts & Blouses",
       "/collections/women-shrits-blouses"
      ],
      [
       "Hoodies & Sweatshirts",
       "/collections/women-hoodies-sweatshirt"
      ],
      [
       "Jackets & Coats",
       "/collections/women-jacket-coats"
      ],
      [
       "Vests & Blazers",
       "/collections/women-vests-blazers"
      ],
      [
       "Pullovers",
       "/collections/women-pullovers"
      ],
      [
       "Cardigans & Kimonos",
       "/collections/women-cardigans-kimonos"
      ],
      [
       "Abaya & kaftan",
       "/collections/women-abaya-kaftan"
      ],
      [
       "Dresses",
       "/collections/women-dresses"
      ],
      [
       "Sets & Outfits",
       "/collections/women-sets"
      ],
      [
       "Jumpsuits",
       "/collections/women-jumpsuits"
      ],
      [
       "Jeans",
       "/collections/women-jeans"
      ],
      [
       "Pants",
       "/collections/women-pants"
      ],
      [
       "Skirts",
       "/collections/women-skirts"
      ],
      [
       "Shorts",
       "/collections/women-shorts"
      ],
      [
       "Lingerie & Nightwear",
       "/collections/women-lingerie-underwear"
      ],
      [
       "Homewear & Sleepwear",
       "/collections/women-homewear"
      ],
      [
       "Basics & Undergarments",
       "/collections/basics-undergarments"
      ],
      [
       "Activewear",
       "/collections/women-activewear"
      ],
      [
       "Maternity",
       "/collections/maternity"
      ],
      [
       "Swimwear & Beachwear",
       "/collections/swimwear"
      ]
     ]
    ],
    [
     "Footwear",
     "/collections/women-footwear",
     [
      [
       "Ballerinas & Loafers",
       "/collections/women-ballerinas-loafers"
      ],
      [
       "Sneakers",
       "/collections/women-sneakers"
      ],
      [
       "Boots",
       "/collections/women-boots"
      ],
      [
       "Slippers & Mules",
       "/collections/women-slippers"
      ],
      [
       "Sandals",
       "/collections/women-sandals"
      ],
      [
       "High Heels",
       "/collections/women-high-heels"
      ],
      [
       "Classic Shoes",
       "/collections/women-classic-shoes"
      ]
     ]
    ],
    [
     "Bags",
     "/collections/women-bags",
     [
      [
       "Shoulder Bags",
       "/collections/women-shoulder-bags"
      ],
      [
       "Hand Bags",
       "/collections/hand-bags"
      ],
      [
       "Tote Bags",
       "/collections/women-tote-bags"
      ],
      [
       "Cross Bags",
       "/collections/women-cross-bags"
      ],
      [
       "Clutches",
       "/collections/women-clutch-bag"
      ],
      [
       "Waist Bags",
       "/collections/women-waist-bags"
      ],
      [
       "Backpacks",
       "/collections/women-backpack"
      ]
     ]
    ],
    [
     "Accessories",
     "/collections/women-accessories",
     [
      [
       "Hijab",
       "/collections/hijab"
      ],
      [
       "Scarves & Veils",
       "/collections/women-scarves"
      ],
      [
       "Socks & Tights",
       "/collections/women-socks-tights"
      ],
      [
       "Jewelry",
       "/collections/jewelry"
      ],
      [
       "Wallets",
       "/collections/women-wallets"
      ],
      [
       "Watches",
       "/collections/women-watches"
      ]
     ]
    ]
   ]
  ],
  [
   "Men",
   "/collections/men",
   [
    [
     "Clothing",
     "/collections/men-clothing",
     [
      [
       "Jackets & Coats",
       "/collections/men-jackets-coats"
      ],
      [
       "Hoodies & Sweatshirt",
       "/collections/men-hoodies-sweatshirt"
      ],
      [
       "Pullovers",
       "/collections/men-pullovers"
      ],
      [
       "Shirts",
       "/collections/men-shirts"
      ],
      [
       "T-Shirt",
       "/collections/men-t-shirts"
      ],
      [
       "Pants",
       "/collections/men-pants"
      ],
      [
       "Shorts",
       "/collections/men-shorts"
      ],
      [
       "Sets",
       "/collections/men-sets"
      ],
      [
       "Homewear",
       "/collections/men-homewear"
      ],
      [
       "Underwear",
       "/collections/men-underwear"
      ],
      [
       "Activewear",
       "/collections/men-activewear"
      ]
     ]
    ],
    [
     "Footwear",
     "/collections/men-footwear",
     [
      [
       "Boots",
       "/collections/men-boots"
      ],
      [
       "Sneakers",
       "/collections/men-sneakers"
      ],
      [
       "Classic Shoes",
       "/collections/men-classic-shoes"
      ],
      [
       "Loafers & Moccasins",
       "/collections/men-loafers-moccasins"
      ]
     ]
    ],
    [
     "Accessories",
     "/collections/men-accessories",
     [
      [
       "Jewelry",
       "/collections/men-jewelry"
      ],
      [
       "Watches",
       "/collections/men-watches"
      ],
      [
       "Belts",
       "/collections/men-belts"
      ],
      [
       "Bags",
       "/collections/men-bags"
      ]
     ]
    ]
   ]
  ],
  [
   "Kids",
   "/collections/kids-1",
   [
    [
     "Boys",
     "/collections/boys",
     [
      [
       "Clothing",
       "/collections/boys-clothing"
      ],
      [
       "T-shirts",
       "/collections/boys-t-shirts"
      ],
      [
       "Shirts",
       "/collections/boys-shirts"
      ],
      [
       "Hoodies & Sweatshirts",
       "/collections/boys-hoodies-sweatshirts"
      ],
      [
       "Pullovers & Sweaters",
       "/collections/boys-pullovers-sweaters"
      ],
      [
       "Jackets & Coats",
       "/collections/boys-jackets-coats"
      ],
      [
       "Pants",
       "/collections/boys-pants"
      ],
      [
       "Shorts",
       "/collections/boys-shorts"
      ],
      [
       "Sets & Outfits",
       "/collections/boys-sets-outfits"
      ],
      [
       "Activewear",
       "/collections/boys-activewear"
      ],
      [
       "Swimwear",
       "/collections/boys-swimwear"
      ],
      [
       "Sleepwear",
       "/collections/boys-sleepwear"
      ],
      [
       "Underwear",
       "/collections/boys-underwear"
      ],
      [
       "Footwear",
       "/collections/boys-footwear"
      ],
      [
       "Sneakers",
       "/collections/boys-sneakers"
      ],
      [
       "Athletic Shoes",
       "/collections/boys-athletic-shoes"
      ],
      [
       "Boots",
       "/collections/boys-boots"
      ],
      [
       "Sandals",
       "/collections/boys-sandals"
      ],
      [
       "Slippers",
       "/collections/boys-slippers"
      ],
      [
       "Accessories",
       "/collections/boys-accessories"
      ],
      [
       "Bags",
       "/collections/boys-bags"
      ],
      [
       "Socks",
       "/collections/boys-socks"
      ]
     ]
    ],
    [
     "Girls",
     "/collections/girls",
     [
      [
       "Clothing",
       "/collections/girls-clothing"
      ],
      [
       "Dresses",
       "/collections/girls-dresses"
      ],
      [
       "T-Shirts & Tops",
       "/collections/girls-t-shirts-tops"
      ],
      [
       "Shirts & Blouses",
       "/collections/girls-shirts-blouses"
      ],
      [
       "Skirts",
       "/collections/girls-skirts"
      ],
      [
       "Jumpsuits",
       "/collections/girls-jumpsuits"
      ],
      [
       "Hoodies & Sweatshirts",
       "/collections/girls-hoodies-sweatshirts"
      ],
      [
       "Pullovers & Sweaters",
       "/collections/girls-pullovers-sweaters"
      ],
      [
       "Jackets & Coats",
       "/collections/girls-jackets-coats"
      ],
      [
       "Pants",
       "/collections/girls-pants"
      ],
      [
       "Shorts",
       "/collections/girls-shorts"
      ],
      [
       "Sets & Outfits",
       "/collections/girls-sets-outfits"
      ],
      [
       "Activewear",
       "/collections/girls-activewear"
      ],
      [
       "Swimwear",
       "/collections/girls-swimwear"
      ],
      [
       "Sleepwear",
       "/collections/girls-sleepwear"
      ],
      [
       "Underwear",
       "/collections/girls-underwear"
      ],
      [
       "Footwear",
       "/collections/girls-footwear"
      ],
      [
       "Sneakers",
       "/collections/girls-sneakers"
      ],
      [
       "Athletic Shoes",
       "/collections/girls-athletic-shoes"
      ],
      [
       "Boots",
       "/collections/girls-boots"
      ],
      [
       "Sandals",
       "/collections/girls-sandals"
      ],
      [
       "Slippers",
       "/collections/girls-slippers"
      ],
      [
       "Accessories",
       "/collections/girls-accessories"
      ],
      [
       "Bags",
       "/collections/girls-bags"
      ],
      [
       "Flats",
       "/collections/girls-flats"
      ],
      [
       "Socks & Tights",
       "/collections/girls-socks-tights"
      ]
     ]
    ]
   ]
  ],
  [
   "Brands",
   "/collections"
  ]
 ],
 "footer": [
  [
   "About Us",
   "/pages/about-us"
  ],
  [
   "Contact Us",
   "/pages/contact"
  ],
  [
   "Returns & Refunds Policy",
   "/pages/returns-and-refund-policy"
  ],
  [
   "Shipping",
   "/policies/shipping-policy"
  ],
  [
   "Size Chart",
   "/pages/size-chart"
  ],
  [
   "Start a return",
   "https://return.malabisy.com/"
  ],
  [
   "Return Tutorial",
   "/pages/return-tutorial"
  ],
  [
   "Sell with us",
   "/pages/sell-with-us"
  ],
  [
   "Privacy Policy",
   "/policies/privacy-policy"
  ]
 ],
 "footer-women": [
  [
   "New in",
   "/collections/new-in"
  ],
  [
   "Women Clothing",
   "/collections/women-clothing"
  ],
  [
   "Women Jackets & Coats",
   "/collections/women-jacket-coats"
  ],
  [
   "Women Dresses",
   "/collections/women-dresses"
  ],
  [
   "Women Pants",
   "/collections/women-pants"
  ],
  [
   "Women Footwear",
   "/collections/women-footwear"
  ],
  [
   "Women Bags",
   "/collections/women-bags"
  ],
  [
   "Women Accessories",
   "/collections/women-accessories"
  ]
 ],
 "footer-men": [
  [
   "Men",
   "/collections/men"
  ],
  [
   "Men Clothing",
   "/collections/men-clothing"
  ],
  [
   "Men Footwear",
   "/collections/men-footwear"
  ],
  [
   "Men Accessories",
   "/collections/men-accessories"
  ],
  [
   "Kids",
   "/collections/kids-1"
  ]
 ],
 "footer-brands": [
  [
   "Malabisy Label",
   "/collections/malabisy"
  ],
  [
   "Carina",
   "/collections/carina"
  ],
  [
   "XO Style",
   "/collections/xo"
  ],
  [
   "Leocansa",
   "/collections/leocansa"
  ],
  [
   "Clue",
   "/collections/clue"
  ],
  [
   "Malabisy X Katee",
   "/collections/malabisy-x-katee"
  ],
  [
   "Shoeroom",
   "/collections/malabisy-x-shoeroom-1"
  ],
  [
   "Libra",
   "/collections/libra"
  ]
 ]
}`,"dev/pages.json":`{\r
 "about-us": {\r
  "title": "About Us"\r
 },\r
 "contact": {\r
  "title": "Contact"\r
 },\r
 "returns-and-refund-policy": {\r
  "title": "Returns and Refund"\r
 },\r
 "size-chart": {\r
  "title": "Size Chart"\r
 },\r
 "return-tutorial": {\r
  "title": "Return Tutorial"\r
 },\r
 "sell-with-us": {\r
  "title": "Sell with us"\r
 },\r
 "faq": {\r
  "title": "Questions"\r
 },\r
 "vendor-portal": {\r
  "title": "Vendor Portal"\r
 },\r
 "vendor-directory": {\r
  "title": "Vendor Directory"\r
 },\r
 "brand-partnerships": {\r
  "title": "Brand Partnerships"\r
 }\r
}`,"dev/heroes.json":`{\r
 "cropped-jacket-wide-leg-set-cafe": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "toggle-front-leather-jacket-brown-ms43": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 12\r
 },\r
 "contrast-collar-trench-coat-beige-ms53": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 11\r
 },\r
 "cape-style-belted-leather-jacket-brown-ms45": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 0\r
 },\r
 "high-collar-belted-trench-coat-beige-ms54": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 11\r
 },\r
 "cropped-jacket-wide-leg-set-black": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "toggle-front-leather-jacket-black-ms43": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 0\r
 },\r
 "high-collar-asymmetric-zip-jacket-black-ms44": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 11\r
 },\r
 "high-collar-belted-trench-coat-brown-ms54": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 0\r
 },\r
 "cropped-jacket-wide-leg-set-brown": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 0\r
 },\r
 "high-collar-asymmetric-zip-jacket-brown-ms44": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 12\r
 },\r
 "cape-style-belted-leather-jacket-camel-ms45": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 11\r
 },\r
 "contrast-collar-trench-coat-black-ms53": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 11\r
 },\r
 "wool-blend-felt-plain-wrap-jacket-greige-08": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 5\r
 },\r
 "fringe-detail-belted-suede-coat-cafe-ms52": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "fringe-detail-belted-suede-coat-brown-ms52": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 0\r
 },\r
 "asymmetric-button-front-jacket-light-beige-ms48": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 11\r
 },\r
 "fringe-detail-belted-suede-coat-black-ms52": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 0\r
 },\r
 "wool-blend-felt-solid-belted-jacket-black-ms08": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 8\r
 },\r
 "checked-toggle-front-cropped-jacket-multicolor-ms46": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 11\r
 },\r
 "flap-pocket-cropped-jacket-cafe-ms49": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 8\r
 },\r
 "toggle-front-cropped-jacket-light-beige-ms46": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 11\r
 },\r
 "asymmetric-button-front-jacket-black-ms48": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 10\r
 },\r
 "flap-pocket-cropped-jacket-black-ms49": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 5\r
 },\r
 "toggle-front-cropped-jacket-black-ms46": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 11\r
 },\r
 "pleated-wide-leg-sweatpants-brown-ms55": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "pleated-wide-leg-sweatpants-black-ms55": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "checked-asymmetric-button-jacket-charcoal-grey-ms48": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 11\r
 },\r
 "striped-asymmetric-button-blouse-baby-blue-ms57": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 9\r
 },\r
 "crossover-waist-flared-yoga-pants-navy-ms59": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "crossover-waist-flared-yoga-pants-black-ms59": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "wide-leg-suede-pants-cafe-ms49": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "pleated-wide-leg-sweatpants-white-ms55": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "wide-leg-pocket-sweatpants-pink-ms56": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "wide-leg-pocket-sweatpants-grey-melange-ms56": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "wide-leg-pocket-sweatpants-black-ms56": {\r
  "w": 1200,\r
  "h": 1800,\r
  "g": 0\r
 },\r
 "striped-frog-closure-cropped-shirt-baby-blue-ms58": {\r
  "w": 1100,\r
  "h": 1649,\r
  "g": 9\r
 },\r
 "wide-leg-suede-pants-brown-ms49": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 0\r
 },\r
 "wide-leg-suede-pants-black-ms49": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 0\r
 },\r
 "toggle-front-wool-jacket-brown-ms47": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 11\r
 },\r
 "contrast-toggle-front-wool-jacket-light-beige-black-ms47": {\r
  "w": 1100,\r
  "h": 1651,\r
  "g": 14\r
 },\r
 "flap-pocket-cropped-jacket-brown-ms49": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 4\r
 },\r
 "toggle-front-wool-jacket-light-beige-ms47": {\r
  "w": 1100,\r
  "h": 1650,\r
  "g": 0\r
 }\r
}`},po={ask:`{%- comment -%} Questions with a red card and WhatsApp. only: how many to show {%- endcomment -%}
<div class="wrap ask"><div class="ask__c"><h2 class="d2">{{ heading }}</h2><p>{{ 'home.ask' | t }}</p><a class="btn" href="https://wa.me/{{ settings.whatsapp }}">{{ 'contact.whatsapp' | t }}</a></div>{% render 'faq', only: only %}</div>
`,"collection-copy":`{%- comment -%} Page names, intros and Google text. field: title | intro | meta {%- endcomment -%}
{%- assign ar = false -%}{%- if request.locale.iso_code == "ar" -%}{%- assign ar = true -%}{%- endif -%}{%- assign ct = "" -%}{%- assign ci = "" -%}
{%- case handle -%}
{%- when "malabisy" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- when "just-landed-by-malabisy" -%}{%- if ar -%}{%- assign ct = "\u0634\u062A\u0627 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0635\u0648\u0641 \u0648\u0633\u0648\u064A\u062F \u0648\u0623\u0637\u0642\u0645 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0645\u0631\u064A\u062D\u0629 \u0645\u0646 \u0627\u0644\u0644\u064A\u0628\u0644 \u0628\u062A\u0627\u0639\u0646\u0627. \u0643\u0644 \u062A\u0635\u0645\u064A\u0645 \u0628\u0643\u0644 \u0623\u0644\u0648\u0627\u0646\u0647." -%}{%- else -%}{%- assign ct = "Winter by Malabisy" -%}{%- assign ci = "Coats, wool and suede jackets, matching sets and soft trousers from our own label. Every design, in every colour." -%}{%- endif -%}
{%- when "malabisy-jackets-coats" -%}{%- if ar -%}{%- assign ct = "\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0635\u0648\u0641 \u0648\u0633\u0648\u064A\u062F \u0648\u062C\u0644\u062F\u060C \u062A\u0635\u0645\u064A\u0645\u0646\u0627 \u0648\u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \u063A\u064A\u0631 \u0647\u0646\u0627." -%}{%- else -%}{%- assign ct = "Jackets and Coats by Malabisy" -%}{%- assign ci = "Trench coats, wool, suede and leather-look jackets, designed by us and sold only here." -%}{%- endif -%}
{%- when "malabisy-tops-blouses" -%}{%- if ar -%}{%- assign ct = "\u062A\u0648\u0628\u0627\u062A \u0648\u0628\u0644\u0648\u0632\u0627\u062A \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0644\u0648\u0632\u0627\u062A \u0648\u062A\u0648\u0628\u0627\u062A \u062A\u0645\u0634\u064A \u0645\u0646 \u0627\u0644\u0634\u063A\u0644 \u0644\u0644\u0633\u0647\u0631\u0629." -%}{%- else -%}{%- assign ct = "Tops and Blouses by Malabisy" -%}{%- assign ci = "Shirts, blouses and tops that go from the office to the evening." -%}{%- endif -%}
{%- when "malabisy-dresses" -%}{%- if ar -%}{%- assign ct = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u0647\u0644\u0629 \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0633\u0647\u0631\u0627\u062A." -%}{%- else -%}{%- assign ct = "Dresses by Malabisy" -%}{%- assign ci = "Easy dresses for work, visits and warm evenings." -%}{%- endif -%}
{%- when "malabisy-sets" -%}{%- if ar -%}{%- assign ct = "\u0623\u0637\u0642\u0645 \u0645\u0644\u0627\u0628\u064A\u0633\u064A" -%}{%- assign ci = "\u0642\u0637\u0639\u062A\u064A\u0646 \u0648\u0642\u0631\u0627\u0631 \u0648\u0627\u062D\u062F. \u0627\u0644\u0628\u0633\u064A\u0647\u0645 \u0633\u0648\u0627 \u0623\u0648 \u0643\u0644 \u0648\u0627\u062D\u062F\u0629 \u0644\u0648\u062D\u062F\u0647\u0627." -%}{%- else -%}{%- assign ct = "Matching Sets by Malabisy" -%}{%- assign ci = "Two pieces, one decision. Wear them together or on their own." -%}{%- endif -%}
{%- when "women" -%}{%- if ar -%}{%- assign ct = "\u0645\u0648\u0636\u0629 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0644\u0628\u0633 \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0634\u0646\u0637 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u0646 \u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0628\u0631\u0627\u0646\u062F\u060C \u0641\u064A \u0623\u0648\u0631\u062F\u0631 \u0648\u0627\u062D\u062F." -%}{%- else -%}{%- assign ct = "Women\u2019s Fashion" -%}{%- assign ci = "Clothing, shoes, bags and accessories from more than 50 brands, in one order." -%}{%- endif -%}
{%- when "women-clothing" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u062A\u0648\u0628\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0644\u0628\u0633 \u0628\u064A\u062A \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0641\u064A \u0645\u0635\u0631." -%}{%- else -%}{%- assign ct = "Women\u2019s Clothing" -%}{%- assign ci = "Tops, dresses, trousers, abayas and homewear from brands across Egypt." -%}{%- endif -%}
{%- when "women-dresses" -%}{%- if ar -%}{%- assign ct = "\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0641\u0633\u0627\u062A\u064A\u0646 \u064A\u0648\u0645\u064A \u0648\u0633\u0647\u0631\u0629 \u0648\u062A\u0631\u064A\u0643\u0648 \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0643\u062A\u064A\u0631. \u0627\u062E\u062A\u0627\u0631\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0627\u0644\u0633\u0639\u0631." -%}{%- else -%}{%- assign ct = "Women\u2019s Dresses" -%}{%- assign ci = "Day, evening and knitted dresses from many brands. Filter by size, colour and price." -%}{%- endif -%}
{%- when "women-footwear" -%}{%- if ar -%}{%- assign ct = "\u0634\u0648\u0632\u0627\u062A \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0628\u0648\u062A\u0627\u062A \u0648\u0633\u0646\u064A\u0643\u0631\u0632 \u0648\u0643\u0639\u0648\u0628 \u0648\u0644\u0648\u0641\u0631 \u0648\u0634\u0628\u0627\u0634\u0628 \u0644\u0643\u0644 \u064A\u0648\u0645." -%}{%- else -%}{%- assign ct = "Women\u2019s Shoes" -%}{%- assign ci = "Boots, sneakers, heels, loafers and slippers in sizes for every day." -%}{%- endif -%}
{%- when "women-bags" -%}{%- if ar -%}{%- assign ct = "\u0634\u0646\u0637 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0634\u0646\u0637 \u0643\u062A\u0641 \u0648\u062A\u0648\u062A \u0648\u0643\u0631\u0648\u0633 \u0648\u0643\u0644\u0627\u062A\u0634 \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u062E\u0631\u0648\u062C." -%}{%- else -%}{%- assign ct = "Women\u2019s Bags" -%}{%- assign ci = "Shoulder, tote, cross and clutch bags for work and evenings out." -%}{%- endif -%}
{%- when "women-jacket-coats" -%}{%- if ar -%}{%- assign ct = "\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0633\u062A\u0627\u062A" -%}{%- assign ci = "\u0635\u0648\u0641 \u0648\u062C\u0644\u062F \u0648\u062C\u064A\u0646\u0632 \u0648\u062A\u0631\u0646\u0634 \u0645\u0646 \u0628\u0631\u0627\u0646\u062F\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629." -%}{%- else -%}{%- assign ct = "Women\u2019s Jackets and Coats" -%}{%- assign ci = "Wool, leather-look, denim and trench styles from several brands." -%}{%- endif -%}
{%- when "men" -%}{%- if ar -%}{%- assign ct = "\u0645\u0648\u0636\u0629 \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u0631\u062C\u0627\u0644\u0629." -%}{%- else -%}{%- assign ct = "Men\u2019s Fashion" -%}{%- assign ci = "Shirts, trousers, sleepwear, shoes and accessories for men." -%}{%- endif -%}
{%- when "men-clothing" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0642\u0645\u0635\u0627\u0646 \u0648\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0648\u0628\u0646\u0627\u0637\u064A\u0644 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0644\u0644\u0634\u063A\u0644 \u0648\u0627\u0644\u0648\u064A\u0643 \u0625\u0646\u062F." -%}{%- else -%}{%- assign ct = "Men\u2019s Clothing" -%}{%- assign ci = "Shirts, T-shirts, trousers and jackets for work and weekends." -%}{%- endif -%}
{%- when "men-footwear" -%}{%- if ar -%}{%- assign ct = "\u0634\u0648\u0632\u0627\u062A \u0631\u062C\u0627\u0644\u064A" -%}{%- assign ci = "\u0633\u0646\u064A\u0643\u0631\u0632 \u0648\u0644\u0648\u0641\u0631 \u0648\u0628\u0648\u062A\u0627\u062A \u0648\u0634\u0648\u0632\u0627\u062A \u0643\u0644\u0627\u0633\u064A\u0643." -%}{%- else -%}{%- assign ct = "Men\u2019s Shoes" -%}{%- assign ci = "Sneakers, loafers, boots and classic shoes." -%}{%- endif -%}
{%- when "kids-1" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0623\u0637\u0641\u0627\u0644" -%}{%- assign ci = "\u0644\u0628\u0633 \u0648\u0634\u0648\u0632\u0627\u062A \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u0623\u0648\u0644\u0627\u062F \u0648\u0627\u0644\u0628\u0646\u0627\u062A." -%}{%- else -%}{%- assign ct = "Kids\u2019 Fashion" -%}{%- assign ci = "Clothing, shoes and accessories for boys and girls." -%}{%- endif -%}
{%- when "modestwear" -%}{%- if ar -%}{%- assign ct = "\u0644\u0628\u0633 \u0645\u062D\u062C\u0628\u0627\u062A" -%}{%- assign ci = "\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0642\u0641\u0627\u0637\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0645\u062D\u062A\u0634\u0645\u0629." -%}{%- else -%}{%- assign ct = "Modestwear" -%}{%- assign ci = "Abayas, kaftans and covered looks." -%}{%- endif -%}
{%- when "malabisy-2" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- when "malabisy-1" -%}{%- if ar -%}{%- assign ct = "\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644" -%}{%- assign ci = "\u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0646\u0627 \u0625\u062D\u0646\u0627\u060C \u0645\u0639\u0645\u0648\u0644\u0629 \u0644\u064A\u0648\u0645 \u0637\u0648\u064A\u0644: \u0645\u0639\u0627\u0637\u0641 \u0648\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0641\u0633\u0627\u062A\u064A\u0646 \u0648\u0623\u0637\u0642\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062A\u0644\u064A\u0642 \u0639\u0644\u0649 \u0628\u0639\u0636." -%}{%- else -%}{%- assign ct = "Malabisy Label" -%}{%- assign ci = "Our own designs, made for full days: coats, jackets, dresses and sets in colours that work together." -%}{%- endif -%}
{%- endcase -%}
{%- if ct == "" -%}{%- assign clean = title | remove: "(Content Collection)" | strip -%}{%- capture ct -%}{%- render "name", name: clean -%}{%- endcapture -%}{%- endif -%}
{%- case field -%}
{%- when "title" -%}{{ ct }}
{%- when "intro" -%}{{ ci }}
{%- when "meta" -%}{%- if ci != "" -%}{{ ci }} {{ "meta.tail" | t }}{%- else -%}{{ "meta.collection" | t: title: ct }}{%- endif -%}
{%- endcase -%}`,"colour-hex":`{%- assign c = name | downcase | strip -%}{%- case c -%}
{%- when 'black' -%}#141414{%- when 'white', 'off white', 'off-white' -%}#fbfaf6{%- when 'brown' -%}#5b3a29{%- when 'dark brown' -%}#3b2519{%- when 'caf\xE9', 'cafe' -%}#8a6a52{%- when 'camel' -%}#b98654{%- when 'beige', 'light beige' -%}#d9c8b0{%- when 'greige' -%}#b9afa2{%- when 'navy', 'navy blue' -%}#1f2a44{%- when 'blue' -%}#3563a8{%- when 'baby blue', 'light blue' -%}#a9c8e8{%- when 'grey', 'gray', 'grey melange' -%}#9a9a98{%- when 'pink' -%}#eeb4c4{%- when 'burgundy' -%}#6b1a2b{%- when 'red' -%}#b3261e{%- when 'olive' -%}#6b6b3a{%- when 'green' -%}#3f6b4b{%- when 'deep green' -%}#1f4a3a{%- when 'charcoal grey' -%}#3d3f42{%- when 'chocolate brown' -%}#44291c{%- when 'french blue' -%}#4b78b8{%- when 'havan' -%}#a5713f{%- when 'mint' -%}#b5dcc8{%- when 'silver' -%}#c4c7cc{%- when 'gold' -%}#cfa85a{%- when 'rose', 'dusty pink' -%}#d49a9a{%- when 'coffee' -%}#5a4032{%- when 'nude' -%}#e0bfa6{%- when 'turquoise' -%}#3cb6b0{%- when 'fuchsia', 'fucshia', 'hot pink' -%}#d6257d{%- when 'light yellow' -%}#f6e9a6{%- when 'teal' -%}#1f7376{%- when 'peach blossom' -%}#f0b59f{%- when 'olive green' -%}#5f6538{%- when 'light pink' -%}#f6d3dc{%- when 'light mint', 'mint green' -%}#c4e6d5{%- when 'dark blue', 'midnight blue' -%}#1b2a52{%- when 'lavender' -%}#c8bde6{%- when 'smoky grey', 'smoky', 'dark grey' -%}#5b5e63{%- when 'dark beige', 'taupe', 'tan' -%}#b59a7c{%- when 'sage green' -%}#9caf94{%- when 'wine' -%}#5e1224{%- when 'light grey' -%}#d2d4d6{%- when 'sky blue' -%}#8ec5ec{%- when 'havana' -%}#a5713f{%- when 'royal blue' -%}#2446b8{%- when 'light brown' -%}#a27b5c{%- when 'light green' -%}#a8d5a0{%- when 'lime' -%}#b6d83c{%- when 'black & white' -%}linear-gradient(90deg,#141414 50%,#fbfaf6 50%){%- when 'yellow', 'butter yellow' -%}#f1d976{%- when 'orange' -%}#dd7a35{%- when 'purple' -%}#6d4a8c{%- when 'lilac' -%}#c9b4dd{%- when 'khaki' -%}#a59a72{%- when 'cream', 'ivory' -%}#f3ead7{%- when 'light beige & black' -%}linear-gradient(90deg,#d9c8b0 50%,#141414 50%){%- else -%}linear-gradient(135deg,#c98,#79a,#cb8){%- endcase -%}
`,"design-name":`{%- comment -%} "Trench Coat \u2013 Beige" gives design "Trench Coat" and colour "Beige" {%- endcomment -%}
{%- assign t = title | replace: '- ', '\u2013 ' | replace: '  ', ' ' -%}{%- assign parts = t | split: '\u2013' -%}{%- if part == 'colour' -%}{%- if parts.size > 1 -%}{{ parts | last | strip }}{%- endif -%}{%- elsif part == 'key' -%}{%- if parts.size > 1 -%}{%- assign last = parts | last -%}{{ t | remove_last: last | handleize }}{%- endif -%}{%- else -%}{{ parts | first | strip }}{%- endif -%}
`,facts:`<ul class="facts">
  <li><b>{{ 'facts.delivery' | t }}</b><span>{{ 'facts.delivery_text' | t }}</span></li>
  <li><b>{{ 'facts.returns' | t }}</b><span>{{ 'facts.returns_text' | t }}</span></li>
  <li><b>{{ 'facts.cod' | t }}</b><span>{{ 'facts.cod_text' | t }}</span></li>
  <li><b>{{ 'facts.cost' | t }}</b><span>{% if settings.delivery_cost != blank %}{{ settings.delivery_cost }}{% else %}{{ 'facts.cost_text' | t }}{% endif %}</span></li>
</ul>
`,faq:`<div class="faq">{% for i in (1..6) %}{% if only == blank or i <= only %}{% assign q = 'faq.q' | append: i %}{% assign a = 'faq.a' | append: i %}<details{% if i == 1 %} open{% endif %}><summary>{{ q | t }}<span class="pm" aria-hidden="true"></span></summary><div class="a">{{ a | t }}</div></details>{% endif %}{% endfor %}</div>
`,"holiday-on":`{%- if settings.holiday -%}{%- assign today = 'now' | date: '%Y%m%d' | plus: 0 -%}{%- assign last = settings.holiday_end | default: '2027-01-08' | remove: '-' | plus: 0 -%}{%- if today <= last -%}1{%- endif -%}{%- endif -%}
`,icon:`<svg class="ico{% if flip %} ico--flip{% endif %}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{%- case name -%}
{%- when 'menu' -%}<path d="M3 6h18M3 12h18M3 18h18"/>{%- when 'close' -%}<path d="m5 5 14 14M19 5 5 19"/>{%- when 'search' -%}<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>{%- when 'bag' -%}<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>{%- when 'user' -%}<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>{%- when 'arrow' -%}<path d="M4 12h16m-6-6 6 6-6 6"/>{%- when 'filter' -%}<path d="M3 7h18M6 12h12M10 17h4"/>{%- when 'truck' -%}<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>{%- when 'back' -%}<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>{%- when 'cash' -%}<path d="M2 6h20v12H2z"/><circle cx="12" cy="12" r="3"/>{%- when 'size' -%}<path d="M2 8h20v8H2zM6 8v4M10 8v5M14 8v4M18 8v5"/>{%- when 'chat' -%}<path d="M4 4h16v12H9l-5 4V4Z"/>{%- endcase -%}</svg>
`,"json-ld":`<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
{"@type":"OnlineStore","@id":"{{ shop.url }}/#store","name":"Malabisy","url":"{{ shop.url }}","logo":"https:{{ 'logo-malabisy.png' | asset_url }}","description":{{ 'meta.home_desc' | t | json }},"email":"{{ shop.email }}","address":{"@type":"PostalAddress","addressLocality":"Cairo","addressCountry":"EG"},"contactPoint":{"@type":"ContactPoint","contactType":"customer service","telephone":"+{{ settings.whatsapp }}","availableLanguage":["ar","en"]},"sameAs":[{{ settings.instagram | json }},{{ settings.facebook | json }}],
"hasMerchantReturnPolicy":{"@type":"MerchantReturnPolicy","@id":"{{ shop.url }}/#returns","applicableCountry":"EG","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":{{ settings.return_days | default: 14 }},"returnMethod":"https://schema.org/ReturnByMail","returnFees":"https://schema.org/ReturnFeesCustomerResponsibility"}},
{"@type":"WebSite","@id":"{{ shop.url }}/#site","url":"{{ shop.url }}","name":"Malabisy","inLanguage":"{{ request.locale.iso_code }}","potentialAction":{"@type":"SearchAction","target":"{{ shop.url }}{{ routes.search_url }}?q={search_term_string}","query-input":"required name=search_term_string"}}
{%- if request.page_type == 'product' -%}
,{"@type":"ProductGroup","@id":"{{ canonical_url }}#product","name":{{ product.title | json }},"url":"{{ canonical_url }}","description":{{ product.description | strip_html | strip_newlines | truncate: 900 | json }},"image":[{% for i in product.images limit: 5 %}{{ i | image_url: width: 1200 | prepend: '' | json }}{% unless forloop.last %},{% endunless %}{% endfor %}],"brand":{"@type":"Brand","name":{{ product.vendor | json }}},"category":{{ product.type | json }},"productGroupID":"{{ product.id }}","variesBy":["https://schema.org/size"]
{%- if product.metafields.reviews.rating.value != blank -%},"aggregateRating":{"@type":"AggregateRating","ratingValue":"{{ product.metafields.reviews.rating.value }}","reviewCount":"{{ product.metafields.reviews.rating_count }}"}{%- endif -%}
,"hasVariant":[{%- for v in product.variants -%}{"@type":"Product","name":{{ product.title | append: ' ' | append: v.title | json }},"sku":{{ v.sku | default: v.id | json }},"image":{{ v.featured_image | default: product.featured_image | image_url: width: 1200 | json }},"offers":{"@type":"Offer","url":"{{ shop.url }}{{ v.url }}","price":"{{ v.price | divided_by: 100.0 }}","priceCurrency":"{{ cart.currency.iso_code | default: 'EGP' }}","availability":"https://schema.org/{% if v.available %}InStock{% else %}OutOfStock{% endif %}","itemCondition":"https://schema.org/NewCondition","hasMerchantReturnPolicy":{"@id":"{{ shop.url }}/#returns"},"shippingDetails":{"@type":"OfferShippingDetails","shippingDestination":{"@type":"DefinedRegion","addressCountry":"EG"},"deliveryTime":{"@type":"ShippingDeliveryTime","transitTime":{"@type":"QuantitativeValue","minValue":3,"maxValue":5,"unitCode":"DAY"}}}}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}
{%- elsif request.page_type == 'collection' -%}
,{"@type":"CollectionPage","url":"{{ canonical_url }}","name":{{ collection.title | remove: '(Content Collection)' | strip | json }},"isPartOf":{"@id":"{{ shop.url }}/#site"},"mainEntity":{"@type":"ItemList","numberOfItems":{{ collection.all_products_count }},"itemListElement":[{%- for p in collection.products limit: 24 -%}{"@type":"ListItem","position":{{ forloop.index }},"url":"{{ shop.url }}{{ p.url }}","name":{{ p.title | json }}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}}
{%- endif -%}
{%- if request.page_type == 'index' or page.handle == 'faq' or request.page_type == 'collection' and collection.all_vendors.first == settings.label_vendor -%}
,{"@type":"FAQPage","@id":"{{ canonical_url }}#faq","mainEntity":[{%- for i in (1..6) -%}{%- assign q = 'faq.q' | append: i -%}{%- assign a = 'faq.a' | append: i -%}{"@type":"Question","name":{{ q | t | json }},"acceptedAnswer":{"@type":"Answer","text":{{ a | t | json }}}}{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%}]}
{%- endif -%}
]}
<\/script>
`,"label-name":`{%- comment -%} Malabisy Label product names in Arabic, used when the store has no Arabic translation yet. show: full | design {%- endcomment -%}
{%- capture d -%}{% render "design-name", title: title, part: "design" %}{%- endcapture -%}{%- capture c -%}{% render "design-name", title: title, part: "colour" %}{%- endcapture -%}{%- assign k = d | handleize -%}{%- assign n = "" -%}
{%- if request.locale.iso_code == "ar" -%}{%- case k -%}
{%- when "wool-blend-felt-plain-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0633\u0627\u062F\u0629" -%}
{%- when "gold-buckle-chunky-suede-loafers" -%}{%- assign n = "\u0644\u0648\u0641\u0631 \u0633\u0648\u064A\u062F \u0628\u0625\u0628\u0632\u064A\u0645 \u062F\u0647\u0628\u064A \u0648\u0646\u0639\u0644 \u0633\u0645\u064A\u0643" -%}
{%- when "cotton-off-shoulders-slip-on-summer-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0645\u0643\u0634\u0648\u0641 \u0627\u0644\u0643\u062A\u0641" -%}
{%- when "belted-funnel-neck-zip-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0628\u0633\u0648\u0633\u062A\u0629 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062D\u0632\u0627\u0645" -%}
{%- when "solid-crinkled-linen-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0645\u0643\u0631\u0645\u0634\u0629 \u0637\u0648\u064A\u0644\u0629" -%}
{%- when "solid-asymmetrical-hem-mini-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0642\u0635\u064A\u0631\u0629 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "high-collar-asymmetric-zip-pu-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0635\u0646\u0627\u0639\u064A \u0628\u0633\u0648\u0633\u062A\u0629 \u0645\u0627\u064A\u0644\u0629 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629" -%}
{%- when "wool-blend-felt-plain-toggle-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644 \u0633\u0627\u062F\u0629" -%}
{%- when "wool-blend-felt-solid-belted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u062D\u0632\u0627\u0645" -%}
{%- when "toggle-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "contrast-toggle-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644 \u0644\u0648\u0646\u064A\u0646" -%}
{%- when "suede-cropped-jacket-wide-leg-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0633\u0648\u064A\u062F \u062C\u0627\u0643\u064A\u062A \u0642\u0635\u064A\u0631 \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "wide-leg-suede-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0633\u0648\u064A\u062F \u0648\u0627\u0633\u0639" -%}
{%- when "flap-pocket-cropped-suede-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0642\u0635\u064A\u0631 \u0628\u062C\u064A\u0648\u0628" -%}
{%- when "cape-style-belted-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0643\u064A\u0628 \u0628\u062D\u0632\u0627\u0645" -%}
{%- when "contrast-collar-gabardine-trench-coat" -%}{%- assign n = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u064A\u0627\u0642\u0629 \u0644\u0648\u0646 \u0645\u062E\u062A\u0644\u0641" -%}
{%- when "toggle-front-leather-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0644\u062F \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "checked-asymmetric-button-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0643\u0627\u0631\u0648\u0647 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "asymmetric-button-front-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "maternity-lycra-flared-yoga-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u064A\u0648\u062C\u0627 \u0644\u064A\u0643\u0631\u0627 \u0644\u0644\u062D\u0645\u0644" -%}
{%- when "crossover-waist-lycra-flared-yoga-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u064A\u0648\u062C\u0627 \u0644\u064A\u0643\u0631\u0627 \u0628\u0648\u0633\u0637 \u0643\u0631\u0648\u0633" -%}
{%- when "wide-leg-pocket-cotton-sweatpants" -%}{%- assign n = "\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633 \u0642\u0637\u0646 \u0648\u0627\u0633\u0639 \u0628\u062C\u064A\u0648\u0628" -%}
{%- when "pleated-wide-leg-cotton-sweatpants" -%}{%- assign n = "\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633 \u0642\u0637\u0646 \u0648\u0627\u0633\u0639 \u0628\u0643\u0633\u0631\u0627\u062A" -%}
{%- when "striped-asymmetric-button-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0645\u0642\u0644\u0645\u0629 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "striped-frog-closure-cropped-shirt" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0642\u0635\u064A\u0631 \u0645\u0642\u0644\u0645 \u0628\u0623\u0642\u0641\u0627\u0644 \u0645\u0636\u0641\u0631\u0629" -%}
{%- when "checked-toggle-front-cropped-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0642\u0635\u064A\u0631 \u0643\u0627\u0631\u0648\u0647 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "toggle-front-cropped-wool-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0635\u0648\u0641 \u0642\u0635\u064A\u0631 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "high-collar-belted-gabardine-trench-coat" -%}{%- assign n = "\u062A\u0631\u0646\u0634 \u0643\u0648\u062A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u062D\u0632\u0627\u0645 \u0648\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629" -%}
{%- when "fringe-detail-belted-suede-coat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u0633\u0648\u064A\u062F \u0628\u0634\u0631\u0627\u0634\u064A\u0628 \u0648\u062D\u0632\u0627\u0645" -%}
{%- when "solid-open-back-flared-mini-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0642\u0635\u064A\u0631 \u0643\u0644\u0648\u0634 \u0628\u0636\u0647\u0631 \u0645\u0641\u062A\u0648\u062D" -%}
{%- when "solid-structured-peplum-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u064A\u0628\u0644\u0648\u0645 \u0645\u062D\u062F\u062F\u0629" -%}
{%- when "solid-single-button-tailored-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0643\u0644\u0627\u0633\u064A\u0643 \u0628\u0632\u0631\u0627\u0631 \u0648\u0627\u062D\u062F" -%}
{%- when "solid-wide-leg-tailored-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u0644\u0627\u0633\u064A\u0643 \u0648\u0627\u0633\u0639" -%}
{%- when "solid-tiered-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0637\u0648\u064A\u0644\u0629 \u0628\u0637\u0628\u0642\u0627\u062A" -%}
{%- when "solid-button-front-sleeveless-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0628\u0632\u0631\u0627\u064A\u0631 \u0645\u0646 \u063A\u064A\u0631 \u0643\u0645" -%}
{%- when "teddy-fur-solid-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0641\u0631\u0648 \u062A\u064A\u062F\u064A" -%}
{%- when "wool-blend-felt-solid-toggle-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0642\u0641\u0644 \u062A\u0648\u062C\u0644" -%}
{%- when "suede-plain-sleeveless-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629" -%}
{%- when "suede-solid-button-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0633\u0648\u064A\u062F \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-plain-poncho" -%}{%- assign n = "\u0628\u0648\u0646\u0634\u0648 \u0633\u0648\u064A\u062F" -%}
{%- when "solid-linen-maxi-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0637\u0648\u064A\u0644\u0629" -%}
{%- when "solid-linen-wide-leg-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "solid-tie-front-wrap-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0644\u0641 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "solid-split-neck-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u0628\u0641\u062A\u062D\u0629 \u0631\u0642\u0628\u0629" -%}
{%- when "solid-v-neck-sleeveless-vest" -%}{%- assign n = "\u0641\u064A\u0633\u062A \u0628\u0641\u062A\u062D\u0629 V \u0645\u0646 \u063A\u064A\u0631 \u0643\u0645" -%}
{%- when "solid-wide-leg-linen-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639 \u0633\u0627\u062F\u0629" -%}
{%- when "solid-tie-front-skirt-set" -%}{%- assign n = "\u0637\u0642\u0645 \u062C\u064A\u0628\u0629 \u0648\u062A\u0648\u0628 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "wrap-side-tie-linen-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0644\u0641 \u0628\u0631\u0628\u0627\u0637 \u062C\u0646\u0628" -%}
{%- when "solid-asymmetrical-linen-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "lace-up-linen-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637" -%}
{%- when "solid-pleated-front-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0628\u0643\u0633\u0631\u0627\u062A \u0623\u0645\u0627\u0645\u064A\u0629" -%}
{%- when "solid-button-front-shirt-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0642\u0645\u064A\u0635 \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "solid-tie-front-long-sleeve-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644 \u0648\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "minimal-elastic-back-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "minimal-back-elastic-linen-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "solid-bow-strapless-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u0645\u0646 \u063A\u064A\u0631 \u062D\u0645\u0627\u0644\u0627\u062A \u0628\u0641\u064A\u0648\u0646\u0643\u0629" -%}
{%- when "minimal-linen-shorts" -%}{%- assign n = "\u0634\u0648\u0631\u062A \u0643\u062A\u0627\u0646" -%}
{%- when "solid-tie-front-linen-crop-top" -%}{%- assign n = "\u0643\u0631\u0648\u0628 \u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "chiffon-slip-on-asymmetric-mini-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0634\u064A\u0641\u0648\u0646 \u0642\u0635\u064A\u0631\u0629 \u0628\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "solid-drawstring-linen-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637 \u0648\u0633\u0637" -%}
{%- when "gabardine-waist-pleated-button-down-midi-dress" -%}{%- assign n = "\u0641\u0633\u062A\u0627\u0646 \u0645\u064A\u062F\u064A \u062C\u0628\u0631\u062F\u064A\u0646 \u0628\u0632\u0631\u0627\u064A\u0631 \u0648\u0643\u0633\u0631\u0627\u062A \u0648\u0633\u0637" -%}
{%- when "solid-open-back-bow-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0636\u0647\u0631 \u0645\u0641\u062A\u0648\u062D \u0648\u0641\u064A\u0648\u0646\u0643\u0629" -%}
{%- when "solid-tie-shoulder-fitted-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0645\u062D\u062F\u062F\u0629 \u0628\u0631\u0628\u0627\u0637 \u0643\u062A\u0641" -%}
{%- when "solid-tailored-vest-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0641\u064A\u0633\u062A \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u0644\u0627\u0633\u064A\u0643" -%}
{%- when "solid-asymmetric-linen-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "minimal-back-elastic-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0633\u0627\u062F\u0629 \u0628\u0623\u0633\u062A\u0643 \u0636\u0647\u0631" -%}
{%- when "solid-tie-front-linen-pant-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "solid-lace-up-linen-short-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0634\u0648\u0631\u062A \u0648\u0631\u0628\u0627\u0637" -%}
{%- when "cotton-one-shoulder-asymmetric-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u0643\u062A\u0641 \u0648\u0627\u062D\u062F \u0648\u0642\u0635\u0629 \u0645\u0627\u064A\u0644\u0629" -%}
{%- when "poplin-front-tie-peplum-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0628\u0644\u064A\u0646 \u0628\u064A\u0628\u0644\u0648\u0645 \u0628\u0631\u0628\u0627\u0637 \u0623\u0645\u0627\u0645\u064A" -%}
{%- when "lace-up-linen-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u0628\u0631\u0628\u0627\u0637" -%}
{%- when "linen-wrap-top-wide-leg-pants-set" -%}{%- assign n = "\u0637\u0642\u0645 \u0643\u062A\u0627\u0646 \u062A\u0648\u0628 \u0644\u0641 \u0648\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0627\u0633\u0639" -%}
{%- when "linen-wrap-skirt" -%}{%- assign n = "\u062C\u064A\u0628\u0629 \u0643\u062A\u0627\u0646 \u0644\u0641" -%}
{%- when "wool-blend-felt-plain-two-button-long-coat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u062C\u0648\u062E \u0635\u0648\u0641 \u0637\u0648\u064A\u0644 \u0628\u0632\u0631\u0627\u0631\u064A\u0646" -%}
{%- when "wool-blend-felt-double-breasted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0628\u0635\u0641\u064A\u0646 \u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-solid-poncho" -%}{%- assign n = "\u0628\u0648\u0646\u0634\u0648 \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629" -%}
{%- when "suede-solid-button-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "wool-solid-turtle-neck-pullover" -%}{%- assign n = "\u0628\u0644\u0648\u0641\u0631 \u0635\u0648\u0641 \u0647\u0627\u064A \u0643\u0648\u0644" -%}
{%- when "wool-blend-felt-plain-overcoat" -%}{%- assign n = "\u0645\u0639\u0637\u0641 \u062C\u0648\u062E \u0635\u0648\u0641 \u0648\u0627\u0633\u0639" -%}
{%- when "wool-blend-felt-plain-double-breasted-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u062C\u0648\u062E \u0635\u0648\u0641 \u0633\u0627\u062F\u0629 \u0628\u0635\u0641\u064A\u0646 \u0632\u0631\u0627\u064A\u0631" -%}
{%- when "suede-plain-button-up-jacket" -%}{%- assign n = "\u062C\u0627\u0643\u064A\u062A \u0633\u0648\u064A\u062F \u0633\u0627\u062F\u0629 \u0628\u0632\u0631\u0627\u064A\u0631" -%}
{%- when "linen-wrap-front-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0643\u062A\u0627\u0646 \u0644\u0641" -%}
{%- when "linen-long-sleeve-cropped-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0643\u062A\u0627\u0646 \u0642\u0635\u064A\u0631\u0629 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644" -%}
{%- when "poplin-elegant-balloon-sleeve-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0628\u0644\u064A\u0646 \u0628\u0643\u0645 \u0628\u0627\u0644\u0648\u0646" -%}
{%- when "synthetic-boho-cropped-wrap-blouse" -%}{%- assign n = "\u0628\u0644\u0648\u0632\u0629 \u0628\u0648\u0647\u0648 \u0642\u0635\u064A\u0631\u0629 \u0644\u0641" -%}
{%- when "cotton-mock-neck-with-twist-knot-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0639\u0642\u062F\u0629" -%}
{%- when "cotton-feminine-one-shoulder-summer-top" -%}{%- assign n = "\u062A\u0648\u0628 \u0642\u0637\u0646 \u0628\u0643\u062A\u0641 \u0648\u0627\u062D\u062F" -%}
{%- when "linen-wide-leg-pants" -%}{%- assign n = "\u0628\u0646\u0637\u0644\u0648\u0646 \u0643\u062A\u0627\u0646 \u0628\u0642\u0635\u0629 \u0648\u0627\u0633\u0639\u0629" -%}
{%- when "linen-long-sleeves-relaxed-textured-shirt" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0643\u062A\u0627\u0646 \u0648\u0627\u0633\u0639 \u0628\u0643\u0645 \u0637\u0648\u064A\u0644" -%}
{%- when "linen-buttoned-casual-shirt-with-front-pockets" -%}{%- assign n = "\u0642\u0645\u064A\u0635 \u0643\u062A\u0627\u0646 \u0643\u0627\u062C\u0648\u0627\u0644 \u0628\u062C\u064A\u0648\u0628 \u0623\u0645\u0627\u0645\u064A\u0629" -%}
{%- endcase -%}{%- endif -%}
{%- if n == "" -%}{%- if show == "design" -%}{{ d }}{%- else -%}{{ title }}{%- endif -%}{%- elsif show == "design" or c == "" -%}{{ n }}{%- else -%}{{ n }} \u2013 {% render "name", name: c %}{%- endif -%}`,name:`{%- comment -%} Arabic for the menu, category, filter and colour names. Shows the original when there is no match. {%- endcomment -%}
{%- if request.locale.iso_code == "ar" -%}{%- case name -%}
{%- when "Women" -%}\u0633\u062A\u0627\u062A
{%- when "Men" -%}\u0631\u062C\u0627\u0644\u064A
{%- when "Kids" -%}\u0623\u0637\u0641\u0627\u0644
{%- when "Boys" -%}\u0623\u0648\u0644\u0627\u062F
{%- when "Girls" -%}\u0628\u0646\u0627\u062A
{%- when "Clothing" -%}\u0644\u0628\u0633
{%- when "All Women Clothing" -%}\u0643\u0644 \u0644\u0628\u0633 \u0627\u0644\u0633\u062A\u0627\u062A
{%- when "Tops & T-shirts" -%}\u062A\u0648\u0628\u0627\u062A \u0648\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "Shirts & Blouses" -%}\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u0644\u0648\u0632\u0627\u062A
{%- when "Hoodies & Sweatshirts" -%}\u0647\u0648\u062F\u064A\u0632 \u0648\u0633\u0648\u064A\u062A \u0634\u064A\u0631\u062A
{%- when "Hoodies & Sweatshirt" -%}\u0647\u0648\u062F\u064A\u0632 \u0648\u0633\u0648\u064A\u062A \u0634\u064A\u0631\u062A
{%- when "Jackets & Coats" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641
{%- when "Vests & Blazers" -%}\u0641\u064A\u0633\u062A\u0627\u062A \u0648\u0628\u0644\u064A\u0632\u0631\u0627\u062A
{%- when "Pullovers" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A
{%- when "Cardigans & Kimonos" -%}\u0643\u0627\u0631\u062F\u064A\u062C\u0627\u0646 \u0648\u0643\u064A\u0645\u0648\u0646\u0648
{%- when "Abaya & kaftan" -%}\u0639\u0628\u0627\u064A\u0627\u062A \u0648\u0642\u0641\u0627\u0637\u064A\u0646
{%- when "Dresses" -%}\u0641\u0633\u0627\u062A\u064A\u0646
{%- when "Sets & Outfits" -%}\u0623\u0637\u0642\u0645
{%- when "Jumpsuits" -%}\u062C\u0645\u0628\u0633\u0648\u062A
{%- when "Jeans" -%}\u062C\u064A\u0646\u0632
{%- when "Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644
{%- when "Skirts" -%}\u062C\u064A\u0628\u0627\u062A
{%- when "Shorts" -%}\u0634\u0648\u0631\u062A\u0627\u062A
{%- when "Lingerie & Nightwear" -%}\u0644\u0627\u0646\u062C\u064A\u0631\u064A \u0648\u0644\u0628\u0633 \u0646\u0648\u0645
{%- when "Homewear & Sleepwear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0646\u0648\u0645
{%- when "Basics & Undergarments" -%}\u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0648\u0645\u0644\u0627\u0628\u0633 \u062F\u0627\u062E\u0644\u064A\u0629
{%- when "Activewear" -%}\u0644\u0628\u0633 \u0631\u064A\u0627\u0636\u064A
{%- when "Maternity" -%}\u0644\u0628\u0633 \u062D\u0645\u0644
{%- when "Swimwear & Beachwear" -%}\u0645\u0627\u064A\u0648\u0647\u0627\u062A \u0648\u0644\u0628\u0633 \u0628\u062D\u0631
{%- when "Footwear" -%}\u0634\u0648\u0632\u0627\u062A
{%- when "All Footwear" -%}\u0643\u0644 \u0627\u0644\u0634\u0648\u0632\u0627\u062A
{%- when "Ballerinas & Loafers" -%}\u0628\u0627\u0644\u064A\u0631\u064A\u0646\u0627 \u0648\u0644\u0648\u0641\u0631
{%- when "Sneakers" -%}\u0633\u0646\u064A\u0643\u0631\u0632
{%- when "Boots" -%}\u0628\u0648\u062A\u0627\u062A
{%- when "Slippers & Mules" -%}\u0634\u0628\u0627\u0634\u0628 \u0648\u0645\u064A\u0648\u0644\u0632
{%- when "Sandals" -%}\u0635\u0646\u0627\u062F\u0644
{%- when "High Heels" -%}\u0643\u0639\u0628 \u0639\u0627\u0644\u064A
{%- when "Classic Shoes" -%}\u0634\u0648\u0632\u0627\u062A \u0643\u0644\u0627\u0633\u064A\u0643
{%- when "Bags" -%}\u0634\u0646\u0637
{%- when "All Bags" -%}\u0643\u0644 \u0627\u0644\u0634\u0646\u0637
{%- when "Shoulder Bags" -%}\u0634\u0646\u0637 \u0643\u062A\u0641
{%- when "Hand Bags" -%}\u0634\u0646\u0637 \u064A\u062F
{%- when "Tote Bags" -%}\u062A\u0648\u062A \u0628\u0627\u062C
{%- when "Cross Bags" -%}\u0634\u0646\u0637 \u0643\u0631\u0648\u0633
{%- when "Clutches" -%}\u0643\u0644\u0627\u062A\u0634
{%- when "Waist Bags" -%}\u0634\u0646\u0637 \u0648\u0633\u0637
{%- when "Backpacks" -%}\u0634\u0646\u0637 \u0636\u0647\u0631
{%- when "Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A
{%- when "Hijab" -%}\u062D\u062C\u0627\u0628
{%- when "Scarves & Veils" -%}\u0637\u0631\u062D \u0648\u0625\u064A\u0634\u0627\u0631\u0628\u0627\u062A
{%- when "Socks & Tights" -%}\u0634\u0631\u0627\u0628\u0627\u062A \u0648\u0643\u0648\u0644\u0648\u0646\u0627\u062A
{%- when "Jewelry" -%}\u0645\u062C\u0648\u0647\u0631\u0627\u062A
{%- when "Wallets" -%}\u0645\u062D\u0627\u0641\u0638
{%- when "Watches" -%}\u0633\u0627\u0639\u0627\u062A
{%- when "Shirts" -%}\u0642\u0645\u0635\u0627\u0646
{%- when "T-Shirt" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "T-shirts" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A
{%- when "Sets" -%}\u0623\u0637\u0642\u0645
{%- when "Homewear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A
{%- when "Underwear" -%}\u0645\u0644\u0627\u0628\u0633 \u062F\u0627\u062E\u0644\u064A\u0629
{%- when "Loafers & Moccasins" -%}\u0644\u0648\u0641\u0631 \u0648\u0645\u0648\u0643\u0627\u0633\u0627\u0646
{%- when "Belts" -%}\u0623\u062D\u0632\u0645\u0629
{%- when "All Boys Clothing" -%}\u0643\u0644 \u0644\u0628\u0633 \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Pullovers & Sweaters" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A \u0648\u0633\u0648\u064A\u062A\u0631\u0627\u062A
{%- when "Swimwear" -%}\u0645\u0627\u064A\u0648\u0647\u0627\u062A
{%- when "Sleepwear" -%}\u0644\u0628\u0633 \u0646\u0648\u0645
{%- when "All Boys Footwear" -%}\u0643\u0644 \u0634\u0648\u0632\u0627\u062A \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Athletic Shoes" -%}\u0634\u0648\u0632\u0627\u062A \u0631\u064A\u0627\u0636\u064A\u0629
{%- when "Slippers" -%}\u0634\u0628\u0627\u0634\u0628
{%- when "All Boys Accessories" -%}\u0643\u0644 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0648\u0644\u0627\u062F
{%- when "Socks" -%}\u0634\u0631\u0627\u0628\u0627\u062A
{%- when "T-Shirts & Tops" -%}\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0648\u062A\u0648\u0628\u0627\u062A
{%- when "All Girls Footwear" -%}\u0643\u0644 \u0634\u0648\u0632\u0627\u062A \u0627\u0644\u0628\u0646\u0627\u062A
{%- when "Flats" -%}\u0641\u0644\u0627\u062A
{%- when "All Girls Accessories" -%}\u0643\u0644 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u0646\u0627\u062A
{%- when "New in" -%}\u0648\u0635\u0644 \u062C\u062F\u064A\u062F
{%- when "New In" -%}\u0648\u0635\u0644 \u062C\u062F\u064A\u062F
{%- when "Brands" -%}\u0627\u0644\u0628\u0631\u0627\u0646\u062F\u0627\u062A
{%- when "Malabisy Label" -%}\u0645\u0644\u0627\u0628\u064A\u0633\u064A \u0644\u064A\u0628\u0644
{%- when "About Us" -%}\u0645\u0646 \u0625\u062D\u0646\u0627
{%- when "Contact Us" -%}\u062A\u0648\u0627\u0635\u0644\u064A \u0645\u0639\u0627\u0646\u0627
{%- when "Returns & Refunds Policy" -%}\u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644
{%- when "Privacy Policy" -%}\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629
{%- when "Shipping" -%}\u0627\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u062A\u0648\u0635\u064A\u0644
{%- when "Size Chart" -%}\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A
{%- when "Start a return" -%}\u0627\u0628\u062F\u0626\u064A \u0627\u0633\u062A\u0631\u062C\u0627\u0639
{%- when "Return Tutorial" -%}\u0634\u0631\u062D \u0627\u0644\u0627\u0633\u062A\u0631\u062C\u0627\u0639
{%- when "Sell with us" -%}\u0628\u064A\u0639\u064A \u0645\u0639\u0627\u0646\u0627
{%- when "Women Clothing" -%}\u0644\u0628\u0633 \u0633\u062A\u0627\u062A
{%- when "Women Jackets & Coats" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A \u0648\u0645\u0639\u0627\u0637\u0641 \u0633\u062A\u0627\u062A
{%- when "Women Homewear & Sleepwear" -%}\u0644\u0628\u0633 \u0628\u064A\u062A \u0648\u0646\u0648\u0645 \u0633\u062A\u0627\u062A
{%- when "Women Dresses" -%}\u0641\u0633\u0627\u062A\u064A\u0646 \u0633\u062A\u0627\u062A
{%- when "Women Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0633\u062A\u0627\u062A
{%- when "Women Footwear" -%}\u0634\u0648\u0632\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Bags" -%}\u0634\u0646\u0637 \u0633\u062A\u0627\u062A
{%- when "Women Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Men Clothing" -%}\u0644\u0628\u0633 \u0631\u062C\u0627\u0644\u064A
{%- when "Men Footwear" -%}\u0634\u0648\u0632\u0627\u062A \u0631\u062C\u0627\u0644\u064A
{%- when "Men Accessories" -%}\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0631\u062C\u0627\u0644\u064A
{%- when "Just landed" -%}\u0648\u0635\u0644 \u062D\u062F\u064A\u062B\u064B\u0627
{%- when "Modestwear" -%}\u0644\u0628\u0633 \u0645\u062D\u062C\u0628\u0627\u062A
{%- when "Coats" -%}\u0645\u0639\u0627\u0637\u0641
{%- when "Jackets" -%}\u062C\u0627\u0643\u064A\u062A\u0627\u062A
{%- when "Blouses" -%}\u0628\u0644\u0648\u0632\u0627\u062A
{%- when "Tops" -%}\u062A\u0648\u0628\u0627\u062A
{%- when "Trousers" -%}\u0628\u0646\u0627\u0637\u064A\u0644
{%- when "Vests" -%}\u0641\u064A\u0633\u062A\u0627\u062A
{%- when "Ponchos" -%}\u0628\u0648\u0646\u0634\u0648
{%- when "Sweatpants" -%}\u0633\u0648\u064A\u062A \u0628\u0627\u0646\u062A\u0633
{%- when "Leggings" -%}\u0644\u064A\u062C\u0646
{%- when "Casual Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0643\u0627\u062C\u0648\u0627\u0644
{%- when "Training Pants" -%}\u0628\u0646\u0627\u0637\u064A\u0644 \u0631\u064A\u0627\u0636\u064A\u0629
{%- when "Loafers" -%}\u0644\u0648\u0641\u0631
{%- when "Abaya" -%}\u0639\u0628\u0627\u064A\u0629
{%- when "Dress" -%}\u0641\u0633\u0627\u062A\u064A\u0646
{%- when "Heels" -%}\u0643\u0639\u0648\u0628
{%- when "Skirt" -%}\u062C\u064A\u0628\u0627\u062A
{%- when "Women Boots" -%}\u0628\u0648\u062A\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Sneakers" -%}\u0633\u0646\u064A\u0643\u0631\u0632 \u0633\u062A\u0627\u062A
{%- when "Women Skirts" -%}\u062C\u064A\u0628\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Pullovers" -%}\u0628\u0644\u0648\u0641\u0631\u0627\u062A \u0633\u062A\u0627\u062A
{%- when "Women Sets" -%}\u0623\u0637\u0642\u0645 \u0633\u062A\u0627\u062A
{%- when "Women Sandals" -%}\u0635\u0646\u0627\u062F\u0644 \u0633\u062A\u0627\u062A
{%- when "Color" -%}\u0627\u0644\u0644\u0648\u0646
{%- when "Size" -%}\u0627\u0644\u0645\u0642\u0627\u0633
{%- when "Brand" -%}\u0627\u0644\u0628\u0631\u0627\u0646\u062F
{%- when "Price" -%}\u0627\u0644\u0633\u0639\u0631
{%- when "Product type" -%}\u0627\u0644\u0646\u0648\u0639
{%- when "Availability" -%}\u0627\u0644\u062A\u0648\u0641\u0631
{%- when "In stock" -%}\u0645\u062A\u0627\u062D
{%- when "Out of stock" -%}\u0645\u0634 \u0645\u062A\u0627\u062D
{%- when "Featured" -%}\u0627\u0644\u0645\u062E\u062A\u0627\u0631
{%- when "Best selling" -%}\u0627\u0644\u0623\u0643\u062A\u0631 \u0645\u0628\u064A\u0639\u064B\u0627
{%- when "Alphabetically, A-Z" -%}\u0623\u0628\u062C\u062F\u064A \u0623 - \u064A
{%- when "Alphabetically, Z-A" -%}\u0623\u0628\u062C\u062F\u064A \u064A - \u0623
{%- when "Price, low to high" -%}\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644
{%- when "Price, high to low" -%}\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649
{%- when "Date, old to new" -%}\u0627\u0644\u0623\u0642\u062F\u0645
{%- when "Date, new to old" -%}\u0627\u0644\u0623\u062D\u062F\u062B
{%- when "Black" -%}\u0623\u0633\u0648\u062F
{%- when "White" -%}\u0623\u0628\u064A\u0636
{%- when "Brown" -%}\u0628\u0646\u064A
{%- when "Dark Brown" -%}\u0628\u0646\u064A \u063A\u0627\u0645\u0642
{%- when "Caf\xE9" -%}\u0643\u0627\u0641\u064A\u0647
{%- when "Camel" -%}\u062C\u0645\u0644\u064A
{%- when "Beige" -%}\u0628\u064A\u062C
{%- when "Light Beige" -%}\u0628\u064A\u062C \u0641\u0627\u062A\u062D
{%- when "Greige" -%}\u062C\u0631\u064A\u062C
{%- when "Navy" -%}\u0643\u062D\u0644\u064A
{%- when "Blue" -%}\u0623\u0632\u0631\u0642
{%- when "Baby Blue" -%}\u0644\u0628\u0646\u064A
{%- when "Grey" -%}\u0631\u0645\u0627\u062F\u064A
{%- when "Grey Melange" -%}\u0631\u0645\u0627\u062F\u064A \u0645\u064A\u0644\u0627\u0646\u062C
{%- when "Pink" -%}\u0628\u064A\u0646\u0643
{%- when "Burgundy" -%}\u0646\u0628\u064A\u062A\u064A
{%- when "Red" -%}\u0623\u062D\u0645\u0631
{%- when "Olive" -%}\u0632\u064A\u062A\u064A
{%- when "Green" -%}\u0623\u062E\u0636\u0631
{%- when "Multicolor" -%}\u0623\u0644\u0648\u0627\u0646
{%- when "Light Beige & Black" -%}\u0628\u064A\u062C \u0641\u0627\u062A\u062D \u0648\u0623\u0633\u0648\u062F
{%- when "Off White" -%}\u0623\u0648\u0641 \u0648\u0627\u064A\u062A
{%- when "Off-White" -%}\u0623\u0648\u0641 \u0648\u0627\u064A\u062A
{%- when "Charcoal Grey" -%}\u0631\u0645\u0627\u062F\u064A \u063A\u0627\u0645\u0642
{%- when "Deep Green" -%}\u0623\u062E\u0636\u0631 \u063A\u0627\u0645\u0642
{%- when "Chocolate Brown" -%}\u0628\u0646\u064A \u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629
{%- when "French Blue" -%}\u0623\u0632\u0631\u0642 \u0641\u0631\u0646\u0633\u064A
{%- when "Havan" -%}\u0647\u0627\u0641\u0627\u0646
{%- else -%}{{ name }}{%- endcase -%}{%- else -%}{{ name }}{%- endif -%}`,pagination:`{%- if paginate.pages > 1 -%}<nav class="pages" aria-label="{{ 'a11y.pages' | t }}">{% if paginate.previous %}<a class="btn btn--ghost" href="{{ paginate.previous.url }}">{{ 'general.previous' | t }}</a>{% endif %}<span>{{ paginate.current_page }} / {{ paginate.pages }}</span>{% if paginate.next %}<a class="btn" href="{{ paginate.next.url }}">{{ 'general.next' | t }}</a>{% endif %}</nav>{%- endif -%}
`,"policy-returns":`<div class="wrap pagew sec rte"><h1 class="d2">{{ 'returns.title' | t }}</h1><p class="lede">{{ 'returns.lede' | t }}</p>{% for i in (1..6) %}{% assign h = 'returns.h' | append: i %}{% assign p = 'returns.p' | append: i %}<h2>{{ h | t }}</h2><p>{{ p | t }}</p>{% endfor %}<p><a class="btn" href="{{ settings.returns_portal | default: 'https://return.malabisy.com/' }}">{{ 'returns.start' | t }}</a></p></div>
`,"policy-shipping":`<div class="wrap pagew sec rte"><h1 class="d2">{{ 'shipping.title' | t }}</h1><p class="lede">{{ 'shipping.lede' | t }}</p>{% for i in (1..5) %}{% assign h = 'shipping.h' | append: i %}{% assign p = 'shipping.p' | append: i %}<h2>{{ h | t }}</h2><p>{% if i == 2 and settings.delivery_cost != blank %}{{ settings.delivery_cost }}{% else %}{{ p | t }}{% endif %}</p>{% endfor %}</div>
`,price:`{%- assign v = variant | default: product.selected_or_first_available_variant -%}
{%- assign now = v.price -%}{%- assign was = v.compare_at_price -%}
<p class="price">{% if was > now %}<span class="sr">{{ 'product.now' | t }}</span>{% endif %}<span>{{ now | money_without_trailing_zeros }}</span>{% if was > now %} <span class="sr">{{ 'product.was' | t }}</span><s>{{ was | money_without_trailing_zeros }}</s>{% endif %}</p>
`,"product-card":`{%- liquid
  assign is_label = false
  if product.vendor == settings.label_vendor
    assign is_label = true
  endif
  assign v = product.selected_or_first_available_variant
  capture design
    render 'design-name', title: product.title, part: 'design'
  endcapture
  unless is_label
    capture key
      render 'design-name', title: product.title, part: 'key'
    endcapture
    capture colour
      render 'design-name', title: product.title, part: 'colour'
    endcapture
    capture hex
      render 'colour-hex', name: colour
    endcapture
  endunless
-%}
<article class="card card--{% if is_label %}label{% else %}market{% endif %}"{% if is_label %} data-design="{{ design | handleize }}"{% elsif key != blank %} data-key="{{ product.vendor | handleize }}|{{ key }}" data-c="{{ colour | escape }}" data-x="{{ hex }}" data-price="{{ v.price }}"{% endif %}>
  <div class="card__media{% if is_label == false and product.featured_image.aspect_ratio < 0.86 %} is-tall{% endif %}">
    {%- if product.featured_image -%}<img src="{{ product.featured_image | image_url: width: 600 }}" srcset="{{ product.featured_image | image_url: width: 300 }} 300w,{{ product.featured_image | image_url: width: 600 }} 600w,{{ product.featured_image | image_url: width: 900 }} 900w" sizes="(min-width:1100px) 320px,(min-width:750px) 31vw,46vw" width="{{ product.featured_image.width }}" height="{{ product.featured_image.height }}" alt="{{ product.featured_image.alt | default: product.title | escape }}" loading="{{ loading | default: 'lazy' }}">
    {%- endif -%}
    {%- unless product.available -%}<span class="tag">{{ 'product.sold_out' | t }}</span>{%- endunless -%}
  </div>
  <div class="card__info">
    {% if is_label %}<span class="card__by">{{ 'label.badge' | t }}</span>{% else %}<a class="card__by" href="{{ product.vendor | url_for_vendor }}">{{ product.vendor }}</a>{% endif %}
    <h3 class="card__t"><a href="{{ product.url }}">{% if is_label %}{% render 'label-name', title: product.title, show: 'full' %}{% else %}{{ product.title }}{% endif %}</a></h3>
    {% render 'price', product: product, variant: v %}
    {%- if product.tags contains 'fulfilled-by-malabisy' -%}<span class="exp">{{ 'product.express' | t }}</span>{%- endif -%}
    {% if product.metafields.reviews.rating.value != blank %}<span class="mute">\u2605 {{ product.metafields.reviews.rating.value }} ({{ product.metafields.reviews.rating_count }})</span>{% endif %}
    {% if is_label or key != blank %}<div class="dots" data-dots></div>{% endif %}
  </div>
</article>
`,"seo-meta":`{%- liquid
  assign tt = ''
  assign td = page_description | default: ''
  assign brand = 'meta.brand' | t
  case request.page_type
    when 'index'
      assign tt = 'meta.home_title' | t
      if td == ''
        assign td = 'meta.home_desc' | t
      endif
    when 'collection'
      capture tt
        render 'collection-copy', handle: collection.handle, title: page_title, field: 'title'
      endcapture
      assign sfx = 'meta.egypt' | t
      assign tt = tt | append: ' ' | append: sfx | append: ' | ' | append: brand
      if td == '' or request.locale.iso_code == 'ar'
        capture td
          render 'collection-copy', handle: collection.handle, title: page_title, field: 'meta'
        endcapture
      endif
    when 'product'
      assign tt = page_title
      if product.vendor == settings.label_vendor and request.locale.iso_code == 'ar'
        capture tt
          render 'label-name', title: product.title, show: 'full'
        endcapture
        assign td = 'meta.product' | t: title: tt, brand: brand
      endif
      if td == ''
        assign td = 'meta.product' | t: title: product.title, brand: product.vendor
      endif
    else
      assign tt = page_title
  endcase
  unless tt contains brand or tt contains 'alabisy' or tt contains 'MALABISY'
    assign tt = tt | append: ' | ' | append: brand
  endunless
  if td == ''
    assign td = 'meta.home_desc' | t
  endif
  assign td = td | strip_html | strip_newlines | strip
-%}
<title>{{ tt | escape }}{% if current_page > 1 %} ({{ current_page }}){% endif %}</title>
<meta name="description" content="{{ td | truncate: 300 | escape }}">
<meta property="og:site_name" content="Malabisy"><meta property="og:url" content="{{ canonical_url }}"><meta property="og:title" content="{{ tt | escape }}"><meta property="og:description" content="{{ td | truncate: 300 | escape }}"><meta property="og:type" content="{% if request.page_type == 'product' %}product{% else %}website{% endif %}">
{%- assign share = settings.share_image -%}{%- if request.page_type == 'product' and product.featured_image -%}{%- assign share = product.featured_image -%}{%- elsif request.page_type == 'collection' and collection.featured_image -%}{%- assign share = collection.featured_image -%}{%- endif -%}
{%- if share != blank -%}<meta property="og:image" content="{{ share | image_url: width: 1200 }}">{%- else -%}<meta property="og:image" content="https:{{ 'hero-label.webp' | asset_url }}">{%- endif -%}
<meta name="twitter:card" content="summary_large_image">
`,"size-designs":"high-collar-asymmetric-zip-pu-leather-jacket|High-Collar Asymmetric Zip PU Leather Jacket,toggle-front-wool-jacket|Toggle-Front Wool Jacket,contrast-toggle-front-wool-jacket|Contrast Toggle-Front Wool Jacket,wide-leg-suede-pants|Wide-Leg Suede Pants,flap-pocket-cropped-suede-jacket|Flap-Pocket Cropped Suede Jacket,cape-style-belted-leather-jacket|Cape-Style Belted Leather Jacket,contrast-collar-gabardine-trench-coat|Contrast-Collar Gabardine Trench Coat,toggle-front-leather-jacket|Toggle-Front Leather Jacket,checked-asymmetric-button-wool-jacket|Checked Asymmetric Button Wool Jacket,asymmetric-button-front-wool-jacket|Asymmetric Button-Front Wool Jacket,toggle-front-cropped-wool-jacket|Toggle-Front Cropped Wool Jacket,maternity-lycra-flared-yoga-pants|Maternity Lycra Flared Yoga Pants,crossover-waist-lycra-flared-yoga-pants|Crossover-Waist Lycra Flared Yoga Pants,wide-leg-pocket-cotton-sweatpants|Wide-Leg Pocket Cotton Sweatpants,pleated-wide-leg-cotton-sweatpants|Pleated Wide-Leg Cotton Sweatpants,striped-asymmetric-button-blouse|Striped Asymmetric Button Blouse,striped-frog-closure-cropped-shirt|Striped Frog-Closure Cropped Shirt,checked-toggle-front-cropped-wool-jacket|Checked Toggle-Front Cropped Wool Jacket,high-collar-belted-gabardine-trench-coat|High-Collar Belted Gabardine Trench Coat,fringe-detail-belted-suede-coat|Fringe-Detail Belted Suede Coat,suede-cropped-jacket-wide-leg-set|Suede Cropped Jacket & Wide-Leg Set","size-table":`{%- comment -%} Real size tables (cm), typed from the size guide pictures on malabisy.com. key = design handle {%- endcomment -%}
{%- assign cols = "" -%}{%- assign rows = "" -%}{%- assign rows2 = "" -%}{%- assign cols2 = "" -%}
{%- case key -%}
{%- when 'high-collar-asymmetric-zip-pu-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:51,56,65|M:53,58,66|L:55,60,67|XL:57,62,68' -%}
{%- when 'toggle-front-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:52,53,55|M:54,55,56|L:56,57,57|XL:58,59,59' -%}
{%- when 'contrast-toggle-front-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:52,53,55|M:54,55,56|L:56,57,57|XL:58,59,59' -%}
{%- when 'wide-leg-suede-pants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:36,55,111|M:38,57,112|L:40,59,113|XL:42,61,114' -%}
{%- when 'flap-pocket-cropped-suede-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,57,50|M:52,59,51|L:54,61,52|XL:56,63,53' -%}
{%- when 'cape-style-belted-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:45,58,76|M:47,60,77|L:49,62,78|XL:51,64,79' -%}
{%- when 'contrast-collar-gabardine-trench-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:45,54,53,115|L - XL:49,58,57,118' -%}
{%- when 'toggle-front-leather-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:58,51,55|M:60,53,56|L:62,55,57|XL:64,57,58' -%}
{%- when 'checked-asymmetric-button-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'asymmetric-button-front-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'toggle-front-cropped-wool-jacket' -%}{%- assign cols = 'chest,length' -%}{%- assign rows = 'S:53,63|M:55,64|L:57,65|XL:59,66' -%}
{%- when 'maternity-lycra-flared-yoga-pants' -%}{%- assign cols = 'waist,stomach,hips,length' -%}{%- assign rows = 'S:35,72,40,105|M:37,76,42,106|L:39,80,44,107|XL:41,84,46,108|XXL:43,88,48,109' -%}
{%- when 'crossover-waist-lycra-flared-yoga-pants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:35,38,102|M:37,40,103|L:39,42,104|XL:41,44,105|XXL:43,46,106' -%}
{%- when 'wide-leg-pocket-cotton-sweatpants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:33,54,110|M:35,56,111|L:37,57,112|XL:39,59,113' -%}
{%- when 'pleated-wide-leg-cotton-sweatpants' -%}{%- assign cols = 'waist,hips,length' -%}{%- assign rows = 'S:33,54,110|M:35,56,111|L:37,57,112|XL:39,59,113' -%}
{%- when 'striped-asymmetric-button-blouse' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:42,48,65|M:44,50,66|L:46,52,67|XL:48,54,67' -%}
{%- when 'striped-frog-closure-cropped-shirt' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:47,53,56|M:49,55,57|L:51,57,58|XL:52,59,59' -%}
{%- when 'checked-toggle-front-cropped-wool-jacket' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,60,56|M:52,62,57|L:54,64,58|XL:56,66,59' -%}
{%- when 'high-collar-belted-gabardine-trench-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:60,54,54,114|L - XL:64,59,60,116' -%}
{%- when 'fringe-detail-belted-suede-coat' -%}{%- assign cols = 'shoulder,chest,waist,length' -%}{%- assign rows = 'S - M:45,52,55,115|L - XL:49,56,59,118' -%}
{%- when 'suede-cropped-jacket-wide-leg-set' -%}{%- assign cols = 'shoulder,chest,length' -%}{%- assign rows = 'S:50,57,50|M:52,59,51|L:54,61,52|XL:56,63,53' -%}{%- assign cols2 = 'waist,hips,length' -%}{%- assign rows2 = 'S:36,55,111|M:38,57,112|L:40,59,113|XL:42,61,114' -%}
{%- endcase -%}
{%- if rows != '' -%}
{%- for n in (1..2) -%}{%- if n == 1 -%}{%- assign cc = cols | split: ',' -%}{%- assign rr = rows | split: '|' -%}{%- else -%}{%- if rows2 == '' -%}{%- break -%}{%- endif -%}{%- assign cc = cols2 | split: ',' -%}{%- assign rr = rows2 | split: '|' -%}{%- endif -%}
<div class="scroll"{% if n == 2 %} style="margin-top:14px"{% endif %}><table class="stab"><caption class="sr">{{ 'size.caption' | t }}</caption><thead><tr><th scope="col">{{ 'size.size' | t }}</th>{%- for c in cc -%}{%- assign tk = 'size.' | append: c -%}<th scope="col">{{ tk | t }}</th>{%- endfor -%}</tr></thead><tbody>{%- for r in rr -%}{%- assign x = r | split: ':' -%}{%- assign v = x[1] | split: ',' -%}<tr><th scope="row">{{ x[0] }}</th>{%- for y in v -%}<td>{{ y }}</td>{%- endfor -%}</tr>{%- endfor -%}</tbody></table></div>
{%- endfor -%}<p class="mute" style="margin-top:8px">{{ 'size.note' | t }}</p>
{%- endif -%}
`,stores:`{%- comment -%} big: photo cards on the home page. Otherwise two quiet tabs. {%- endcomment -%}
<nav class="wrap {% if big %}st{% else %}stabs{% endif %}" aria-label="{{ 'world.nav' | t }}">
  <a href="{{ label_url }}"{% if world == 'label' %} aria-current="true"{% endif %}>{% if big %}<img src="{{ 'store-label.webp' | asset_url }}" alt="" width="1400" height="800" loading="lazy"><span class="st__t"><b>{{ 'world.label' | t }}</b><span>{{ 'world.label_sub' | t }}</span></span><i>{% render 'icon', name: 'arrow', flip: true %}</i>{% else %}{{ 'world.label' | t }}{% endif %}</a>
  <a href="{{ routes.collections_url }}"{% if world == 'market' %} aria-current="true"{% endif %}>{% if big %}<img src="{{ 'store-market.webp' | asset_url }}" alt="" width="1400" height="800" loading="lazy"><span class="st__t"><b>{{ 'world.market' | t }}</b><span>{{ 'world.market_sub' | t }}</span></span><i>{% render 'icon', name: 'arrow', flip: true %}</i>{% else %}{{ 'world.market' | t }}{% endif %}</a>
</nav>
`},R="/malabisy-preview",bn="2ed8907dbc",Dt=null,je=n=>{if(!(n in Rt))throw new Error("missing "+n);return Rt[n]},$=n=>JSON.parse(je(n).replace(/^\s*\/\*[\s\S]*?\*\//,"")),fo=n=>n in Rt,Ot=n=>Dt[n],gn={name:"MALABISY",url:"https://malabisy.com",secure_url:"https://malabisy.com",domain:"malabisy.com",email:"support@malabisy.com",currency:"EGP",money_format:"LE {{amount}}",locale:"en",enabled_payment_types:["visa","master"],customer_accounts_enabled:!0,published_locales:[{iso_code:"en",endonym_name:"English",root_url:"/",primary:!0},{iso_code:"ar",endonym_name:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",root_url:"/ar"}],policies:["refund","privacy","shipping"].map(n=>({title:{refund:"Refund policy",privacy:"Privacy policy",shipping:"Shipping policy"}[n],url:`/policies/${n}-policy`,body:""})),address:{city:"Cairo",country:"Egypt"}},Gs=n=>n==null||n===""?null:Math.round(parseFloat(n)*100),Re=(n,e)=>n&&{src:n.src,url:n.src,width:n.width||1e3,height:n.height||1500,aspect_ratio:(n.width||1e3)/(n.height||1500),alt:n.alt||e,id:n.id,toString(){return n.src}},F=null;function go(){let n=$("dev/heroes.json"),e=Ot("products.json"),t=Ot("collections.json"),s=Ot("members.json"),i={},a={},r=e.map(o=>{let h=o.images.map(p=>Re(p,o.title)),d=n[o.handle];if(d){let p=[Re({id:"look-"+o.id,src:`/assets/look-${o.handle}.webp`,width:d.w,height:d.h},o.title),...Array.from({length:d.g||0},(y,b)=>Re({id:`look-${o.id}-${b+1}`,src:`/assets/look-${o.handle}--${b+1}.webp`,width:1e3,height:1500},o.title))];d.g?h.splice(0,h.length,...p):h.splice(0,1,...p)}let c={id:o.id,title:o.title,handle:o.handle,vendor:o.vendor,type:o.product_type,tags:o.tags,content:o.body_html||"",description:o.body_html||"",published_at:o.published_at,created_at:o.created_at,images:h,media:h.map((p,y)=>({...p,media_type:"image",preview_image:p,position:y+1})),featured_image:h[0]||null,featured_media:h[0]?{preview_image:h[0],media_type:"image",alt:o.title}:null,metafields:{reviews:{},custom:{}},selling_plan_groups:[],url:`/products/${o.handle}`,template_suffix:""};c.variants=o.variants.map(p=>{let y=p.featured_image?h.find(b=>b.id===p.featured_image.id):null;return{id:p.id,title:p.title,sku:p.sku,price:Gs(p.price),compare_at_price:Gs(p.compare_at_price),available:p.available,option1:p.option1,option2:p.option2,option3:p.option3,options:[p.option1,p.option2,p.option3].filter(Boolean),featured_image:y,featured_media:y?{preview_image:y,id:y.id}:null,url:`/products/${o.handle}?variant=${p.id}`,inventory_management:"shopify",barcode:""}});let u=c.variants.map(p=>p.price);return c.available=c.variants.some(p=>p.available),c.selected_or_first_available_variant=c.variants.find(p=>p.available)||c.variants[0],c.first_available_variant=c.variants.find(p=>p.available),c.price=c.price_min=Math.min(...u),c.price_max=Math.max(...u),c.price_varies=c.price_min!==c.price_max,c.compare_at_price=c.compare_at_price_max=Math.max(0,...c.variants.map(p=>p.compare_at_price||0))||null,c.options=o.options.map(p=>p.name),c.options_with_values=o.options.map((p,y)=>({name:p.name,position:y+1,values:p.values,selected_value:c.selected_or_first_available_variant["option"+(y+1)]})),c.has_only_default_variant=o.variants.length===1&&o.variants[0].title==="Default Title",i[o.id]=a[o.handle]=c,c}),l={};for(let o of t){let h=(s[o.handle]||[]).map(d=>i[d]).filter(Boolean);l[o.handle]=Wt(o.title,o.handle,h,o)}l.all=Wt("Products","all",r,{}),F={products:r,byId:i,byH:a,C:l},console.log("catalogue",r.length,"products",t.length,"collections")}function Wt(n,e,t,s){return{id:s.id||e,title:n,handle:e,url:`/collections/${e}`,description:s.description||"",image:s.image?Re(s.image,n):null,featured_image:s.image?Re(s.image,n):t[0]?.featured_image,all:t,products:t,products_count:t.length,all_products_count:t.length,all_vendors:[...new Set(t.map(i=>i.vendor))].sort(),all_types:[...new Set(t.map(i=>i.type).filter(Boolean))].sort(),all_tags:[],default_sort_by:"manual",template_suffix:""}}var Xs=[["manual","Featured"],["best-selling","Best selling"],["title-ascending","Alphabetically, A-Z"],["title-descending","Alphabetically, Z-A"],["price-ascending","Price, low to high"],["price-descending","Price, high to low"],["created-ascending","Date, old to new"],["created-descending","Date, new to old"]].map(([n,e])=>({value:n,name:e})),Ys=(n,e)=>{let t=n.options.findIndex(s=>e.test(s));return t<0?[]:[...new Set(n.variants.map(s=>s["option"+(t+1)]))]};function Zs(n,e,t){let s=[["filter.p.vendor","Brand",u=>[u.vendor]],["filter.p.product_type","Product type",u=>[u.type].filter(Boolean)],["filter.v.option.size","Size",u=>Ys(u,/size/i)],["filter.v.option.color","Color",u=>Ys(u,/colou?r/i)],["filter.v.availability","Availability",u=>[u.available?"1":"0"]]],i=e.get("filter.v.price.gte"),a=e.get("filter.v.price.lte"),r=(u,p)=>s.every(([y,,b])=>{let B=e.getAll(y);return y===p||!B.length||b(u).some(D=>B.includes(D))})&&(!i||u.price>=i*100)&&(!a||u.price<=a*100),l=u=>{let p=new URLSearchParams(e);p.delete("page"),u(p);let y=p.toString();return t+(y?"?"+y:"")},o=s.map(([u,p,y])=>{let b=new Map;for(let L of n)for(let H of y(L))b.has(H)||b.set(H,0);for(let L of n)if(r(L,u))for(let H of y(L))b.set(H,b.get(H)+1);let B=e.getAll(u),D=[...b].sort((L,H)=>String(L[0]).localeCompare(String(H[0]),"en",{numeric:!0})).map(([L,H])=>({label:u.endsWith("availability")?L==="1"?"In stock":"Out of stock":L,value:L,param_name:u,count:H,active:B.includes(L),url_to_remove:l(he=>{let W=he.getAll(u).filter(J=>J!==L);he.delete(u),W.forEach(J=>he.append(u,J))}),url_to_add:l(he=>he.append(u,L))}));return{type:"list",label:p,param_name:u,values:D,active_values:D.filter(L=>L.active),url_to_remove:l(L=>L.delete(u))}}).filter(u=>u.values.length);o.push({type:"price_range",label:"Price",param_name:"filter.v.price",range_max:Math.max(0,...n.map(u=>u.price)),min_value:{param_name:"filter.v.price.gte",value:i?i*100:null},max_value:{param_name:"filter.v.price.lte",value:a?a*100:null},active_values:[],values:[],url_to_remove:l(u=>{u.delete("filter.v.price.gte"),u.delete("filter.v.price.lte")})});let h=n.filter(u=>r(u)),d=e.get("sort_by"),c={"price-ascending":(u,p)=>u.price-p.price,"price-descending":(u,p)=>p.price-u.price,"title-ascending":(u,p)=>u.title.localeCompare(p.title),"title-descending":(u,p)=>p.title.localeCompare(u.title),"created-descending":(u,p)=>p.created_at<u.created_at?-1:1,"created-ascending":(u,p)=>u.created_at<p.created_at?-1:1};return c[d]&&(h=[...h].sort(c[d])),{filters:o,list:h,sort:d||""}}var De=new dn({templates:po,cache:!0,jsTruthy:!1,strictFilters:!0,strictVariables:!1,ownPropertyOnly:!1}),ei=n=>String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Qs=n=>n==null||n===""?"":"LE "+(n/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),Ks=n=>Object.fromEntries(n.filter(Array.isArray)),mn={},mo=(n,e)=>e.split(".").reduce((s,i)=>s?.[i],mn[n])??e.split(".").reduce((s,i)=>s?.[i],mn.en),ni=()=>{mn.en=$("locales/en.default.json"),mn.ar=$("locales/ar.json")};Object.entries({asset_url:n=>`/assets/${n}?v=${bn}`,stylesheet_tag:n=>`<link rel="stylesheet" href="${n}" media="all">`,image_url(n,...e){let t=Ks(e),s=n?.src||n?.preview_image?.src||n?.featured_image?.src||n;if(!s)return"";if(String(s).startsWith("/assets"))return s;let i=new URL(String(s).replace(/^\/\//,"https://"));return t.width&&i.searchParams.set("width",t.width),t.height&&i.searchParams.set("height",t.height),t.crop&&i.searchParams.set("crop",t.crop),i.href},money:Qs,money_without_trailing_zeros:n=>Qs(n).replace(/\.00$/,""),json:n=>JSON.stringify((n?.toJSON,n),(e,t)=>["all","products","collections"].includes(e)?void 0:t)??"null",t(n,...e){let t=Ks(e),s=this.context.getSync(["request","locale","iso_code"])||"en",i=mo(s,n);return i&&typeof i=="object"&&(i=t.count===1?i.one??i.other:i.other),i==null?`[missing: ${n}]`:i.replace(/\{\{\s*(\w+)\s*\}\}/g,(a,r)=>ei(t[r]))},handle:n=>We(n),handleize:n=>We(n),media_tag:()=>"",format_code:n=>n,placeholder_svg_tag:()=>'<svg viewBox="0 0 10 10"></svg>',payment_type_svg_tag:n=>`<span>${n}</span>`,url_for_vendor:n=>`/collections/vendors?q=${encodeURIComponent(n)}`,default_errors:()=>"",time_tag:n=>`<time>${String(n).slice(0,10)}</time>`,color_to_rgb:n=>n,format_address:()=>"",customer_login_link:n=>n,weight_with_unit:n=>n}).forEach(([n,e])=>De.registerFilter(n,e));var We=n=>String(n??"").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,""),Le=(n,e)=>De.registerTag(n,{parse(t,s){this.args=t.args,this.tpls=[];let i=this.liquid.parser.parseStream(s);i.on("tag:end"+n,()=>i.stop()).on("template",a=>this.tpls.push(a)).on("end",()=>{throw new Error(n+" not closed")}),i.start()},*render(t,s){yield*e.call(this,t,s)}});Le("schema",function*(){});Le("style",function*(n,e){e.write("<style>"),yield this.liquid.renderer.renderTemplates(this.tpls,n,e),e.write("</style>")});Le("javascript",function*(){});Le("stylesheet",function*(){});Le("form",function*(n,e){let[t,...s]=this.args.match(/'[^']*'|"[^"]*"|[^,\s:]+\s*:\s*(?:'[^']*'|"[^"]*"|[^,]+)|[^,\s]+/g)||[],i=t.replace(/['"]/g,""),a={};for(let l of s){let o=l.match(/^([\w-]+)\s*:\s*(.+)$/);o&&(a[o[1]]=yield this.liquid._evalValue(o[2].trim(),n))}let r={product:"/cart/add",cart:"/cart",contact:"/contact#contact",customer:"/contact#newsletter",localization:"/localization",customer_login:"/account/login",create_customer:"/account",recover_customer_password:"/account/recover",storefront_password:"/password",new_comment:"/comments"}[i]||"/";e.write(`<form method="post" action="${r}" accept-charset="UTF-8"${Object.entries(a).map(([l,o])=>` ${l}="${ei(o)}"`).join("")}><input type="hidden" name="form_type" value="${i}">`),n.push({form:{errors:null,"posted_successfully?":!1}}),yield this.liquid.renderer.renderTemplates(this.tpls,n,e),n.pop(),e.write("</form>")});Le("paginate",function*(n,e){let t=this.args.match(/^(\S+)\s+by\s+(\S+)/),s=t[1],i=+(yield this.liquid._evalValue(t[2],n)),a=s.split("."),r=(yield this.liquid._evalValue(s,n))||[],l=r.__full||r,o=+(n.getSync(["__page"])||1),h=Math.max(1,Math.ceil(l.length/i)),d=l.slice((o-1)*i,o*i);d.__full=l;let c=b=>{let B=new URL(n.getSync(["__url"]),"http://x");return B.searchParams.set("page",b),B.pathname+B.search},u=yield this.liquid._evalValue(a.slice(0,-1).join("."),n),p={paginate:{current_page:o,pages:h,items:l.length,page_size:i,previous:o>1?{url:c(o-1)}:null,next:o<h?{url:c(o+1)}:null,parts:[]}},y=u?.[a.at(-1)];u&&(u[a.at(-1)]=d),n.push(p),yield this.liquid.renderer.renderTemplates(this.tpls,n,e),n.pop(),u&&(u[a.at(-1)]=y)});var wo=n=>{let e=je(`sections/${n}.liquid`).match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);return e?JSON.parse(e[1]):{}},Nt=(n,e={})=>{let t={};for(let s of n||[])s.id&&(t[s.id]=s.default??null);for(let[s,i]of Object.entries(e))t[s]=i;for(let s of n||[]){let i=t[s.id];i&&(s.type==="collection"&&(t[s.id]=F.C[i]||null),s.type==="product"&&(t[s.id]=F.byH[i]||null),s.type==="link_list"&&(t[s.id]=Vt[i]?i:null),s.type==="collection_list"&&(t[s.id]=i.map(a=>F.C[a]).filter(Boolean)))}return t};async function wn(n,e,t,s){let i=wo(n),a=(t.block_order||Object.keys(t.blocks||{})).filter(l=>!t.blocks[l].disabled).map(l=>{let o=(i.blocks||[]).find(h=>h.type===t.blocks[l].type)||{};return{id:l,type:t.blocks[l].type,settings:Nt(o.settings,t.blocks[l].settings),shopify_attributes:""}}),r=await De.parseAndRender(je(`sections/${n}.liquid`),{...s,section:{id:e,type:n,settings:Nt(i.settings,t.settings),blocks:a}},{globals:s});return`<${i.tag||"div"} id="shopify-section-${e}" class="shopify-section ${i.class||""}">${r}</${i.tag||"div"}>`}async function bo(n,e){let t=$(n),s="";for(let i of t.order)t.sections[i].disabled||(s+=await wn(t.sections[i].type,i,t.sections[i],e));return s}var Vt={},yo=()=>{let n=$("dev/menus.json");for(let[e,t]of Object.entries(n)){let s=i=>i.map(([a,r,l=[]])=>({title:a,url:r,links:s(l),active:!1,child_active:!1,type:"http_link",handle:We(a)}));Vt[e]={title:e,handle:e,links:s(t)}}},de=new Map,ti=n=>{de.has(n)||de.set(n,[]);let e=de.get(n).map((t,s)=>{let i=F.byId[t.pid],a=i.variants.find(r=>r.id===t.id);return{key:String(t.id),id:t.id,index:s,quantity:t.q,variant_id:t.id,product:i,variant:a,title:i.title,product_title:i.title,variant_title:a.title==="Default Title"?null:a.title,vendor:i.vendor,url:a.url,image:(a.featured_image||i.featured_image)?.src,price:a.price,final_price:a.price,original_price:a.price,line_price:a.price*t.q,final_line_price:a.price*t.q,original_line_price:a.price*t.q,options_with_values:i.options.map((r,l)=>({name:r,value:a.options[l]})),properties:{},line_level_discount_allocations:[]}});return{items:e,item_count:e.reduce((t,s)=>t+s.quantity,0),total_price:e.reduce((t,s)=>t+s.line_price,0),note:"",cart_level_discount_applications:[],currency:"EGP"}},Bt=n=>{let e=ti(n);return{...e,items:e.items.map(({product:t,variant:s,...i})=>({...i,handle:t.handle}))}};async function Pt(n){let e="";for await(let s of n)e+=s;let t=n.headers["content-type"]||"";if(t.includes("json"))return JSON.parse(e||"{}");if(t.includes("multipart")){let s={};for(let i of e.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g))s[i[1]]=i[2];return s}return Object.fromEntries(new URLSearchParams(e))}async function _o(n,e,t,s,i,a){ni(),yo();let r=t.searchParams,l=s==="ar"?"/ar":"/",o="404",h={},d=200,c="Page not found",u=null,p,y=$("config/settings_schema.json").flatMap(g=>g.settings||[]),b=$("config/settings_data.json").current,B=Nt(y,typeof b=="string"?$("config/settings_data.json").presets[b]:b);if(i==="/")o="index",c="MALABISY";else if(p=i.match(/^(?:\/collections\/[^/]+)?\/products\/([^/]+)$/)){let g=F.byH[decodeURIComponent(p[1])];if(g){let k=g.variants.find(M=>String(M.id)===r.get("variant"));h.product=k?{...g,selected_or_first_available_variant:k,selected_variant:k,options_with_values:g.options_with_values.map((M,Y)=>({...M,selected_value:k["option"+(Y+1)]}))}:g,o="product",c=g.title,u=g.description.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,155)}}else if(i==="/collections")o="list-collections",c="Collections";else if(p=i.match(/^\/collections\/([^/]+)/)){let g=decodeURIComponent(p[1]),k=g==="vendors"||g==="types"?Wt(r.get("q")||"",g,F.products.filter(M=>We(g==="vendors"?M.vendor:M.type)===We(r.get("q"))),{}):F.C[g];if(k){let M=Zs(k.all,r,(l==="/"?"":l)+i);h.collection={...k,products:M.list,products_count:M.list.length,filters:M.filters,sort_by:M.sort,sort_options:Xs,current_vendor:g==="vendors"?r.get("q"):null},o=r.get("view")==="colours"?"collection.colours":"collection",c=k.title,u=k.description?.replace(/<[^>]+>/g," ").trim()||null}}else if(i==="/cart")o="cart",c="Your bag";else if(i==="/search"){o="search",c="Search";let g=(r.get("q")||"").toLowerCase().split(/\s+/).filter(Boolean),k=g.length?F.products.filter(Y=>g.every(oi=>(Y.title+" "+Y.vendor+" "+Y.type).toLowerCase().includes(oi))):[],M=Zs(k,r,(l==="/"?"":l)+i);h.search={performed:!!g.length,terms:r.get("q")||"",results:M.list.map(Y=>Object.assign(Object.create(Y),{object_type:"product"})),results_count:M.list.length,filters:M.filters,sort_by:M.sort,sort_options:Xs.filter(Y=>/price/.test(Y.value))}}else if(p=i.match(/^\/pages\/([^/]+)/)){let g=$("dev/pages.json")[p[1]];g&&(o=g.template||"page",c=g.title,h.page={title:g.title,handle:p[1],content:g.content||"",url:i})}else(p=i.match(/^\/policies\/([^/]+)/))?(o="policy",c=gn.policies.find(g=>g.url===i)?.title||"Policy"):(p=i.match(/^\/account(?:\/(\w+))?/))?(o="customers/"+(p[1]||"login"),c="Account"):i==="/password"?o="password":i==="/blogs/news"&&(o="blog",c="News",h.blog={title:"News",handle:"news",url:i,articles:[],articles_count:0,all_tags:[]});o==="404"&&(d=404);let[D,L]=o.split("."),H=new Proxy(F.C,{get:(g,k)=>k in g?g[k]:typeof k=="string"&&k!=="toLiquid"?{title:"",handle:"",url:"",products:[],products_count:0,all_products_count:0,all_vendors:[]}:void 0}),he="https://malabisy.com"+(l==="/"?"":l)+(i==="/"?"":i),W={...h,shop:gn,settings:B,collections:H,all_products:F.byH,linklists:Vt,cart:ti(a),customer:null,routes:Object.fromEntries(Object.entries({root_url:"/",cart_url:"/cart",cart_add_url:"/cart/add",cart_change_url:"/cart/change",search_url:"/search",predictive_search_url:"/search/suggest",account_url:"/account",account_login_url:"/account/login",account_register_url:"/account/register",account_logout_url:"/account/logout",account_recover_url:"/account/recover",collections_url:"/collections",all_products_collection_url:"/collections/all",product_recommendations_url:"/recommendations/products"}).map(([g,k])=>[g,l==="/"?k:k==="/"?l:l+k])),request:{locale:{iso_code:s,endonym_name:s==="ar"?"\u0627\u0644\u0639\u0631\u0628\u064A\u0629":"English",root_url:l,primary:s==="en"},page_type:D==="index"?"index":D,path:(l==="/"?"":l)+i,host:"malabisy.com",origin:"https://malabisy.com",design_mode:!1},localization:{language:{iso_code:s,endonym_name:s==="ar"?"\u0627\u0644\u0639\u0631\u0628\u064A\u0629":"English"},available_languages:gn.published_locales,country:{iso_code:"EG",name:"Egypt",currency:{iso_code:"EGP"}}},template:Object.assign(new String(o),{name:D,suffix:L||null,directory:null}),canonical_url:he,page_title:c,page_description:u,current_page:+(r.get("page")||1),current_tags:null,content_for_header:"<!-- content_for_header -->",__page:+(r.get("page")||1),__url:t.pathname+t.search};W.template={name:D,suffix:L||null,toString:()=>o,valueOf:()=>o};let J="",Me="theme";if(D==="policy")J=`<div class="shopify-policy__container"><div class="shopify-policy__title"><h1>${c}</h1></div><div class="shopify-policy__body"></div></div>`;else if(fo(`templates/${o}.json`)){let g=$(`templates/${o}.json`);g.layout!==void 0&&(Me=g.layout);let k=r.get("section_id");for(let M of k?[k]:g.order)g.sections[M]&&!g.sections[M].disabled&&(J+=await wn(g.sections[M].type,"template--1__"+M,g.sections[M],W));if(k)return e.writeHead(200,{"content-type":"text/html; charset=utf-8"}),e.end(J)}else{let g=je(`templates/${o}.liquid`);/\{%-?\s*layout none/.test(g)&&(Me=!1),J=await De.parseAndRender(g.replace(/\{%-?\s*layout[^%]*%\}/,""),W,{globals:W})}if(Me===!1)return e.writeHead(d,{"content-type":"text/html; charset=utf-8"}),e.end(J);let ue=je(`layout/${Me}.liquid`);for(let g of ue.matchAll(/\{%-?\s*sections '([^']+)'\s*-?%\}/g))ue=ue.replace(g[0],()=>`{{ __g_${g[1].replace(/-/g,"_")} }}`);for(let g of ue.matchAll(/\{%-?\s*section '([^']+)'\s*-?%\}/g))ue=ue.replace(g[0],()=>`{{ __s_${g[1].replace(/-/g,"_")} }}`);for(let g of je(`layout/${Me}.liquid`).matchAll(/\{%-?\s*(sections?) '([^']+)'\s*-?%\}/g))W[(g[1]==="sections"?"__g_":"__s_")+g[2].replace(/-/g,"_")]=g[1]==="sections"?await bo(`sections/${g[2]}.json`,W):await wn(g[2],g[2],{settings:{}},W);W.content_for_layout=J;let ri=await De.parseAndRender(ue,W,{globals:W});e.writeHead(d,{"content-type":"text/html; charset=utf-8"}),e.end(ri)}var vo=(async(n,e)=>{let t=new URL(n.url,"http://localhost"),s=decodeURI(t.pathname),i=(a,r=200)=>{e.writeHead(r,{"content-type":"application/json; charset=utf-8"}),e.end(JSON.stringify(a))};try{if(s==="/favicon.ico")return e.writeHead(204),e.end();let a=(n.headers.cookie||"").match(/sid=(\w+)/)?.[1];a||(a=Math.random().toString(36).slice(2),e.setHeader("set-cookie",`sid=${a}; path=/`));let r="en";(s==="/ar"||s.startsWith("/ar/"))&&(r="ar",s=s.slice(3)||"/"),s.length>1&&(s=s.replace(/\/$/,""));let l=de.get(a)||[];if(/^\/cart\/add(\.js)?$/.test(s)&&n.method==="POST"){let o=await Pt(n),h=o.items||[o];for(let d of h){let c=+d.id,u=F.products.find(b=>b.variants.some(B=>B.id===c));if(!u?.variants.find(b=>b.id===c)?.available)return i({status:422,message:"Cart Error",description:"This size is sold out."},422);let y=l.find(b=>b.id===c);y?y.q+=+(d.quantity||1):l.push({id:c,pid:u.id,q:+(d.quantity||1)})}return de.set(a,l),s.endsWith(".js")||/json/.test(n.headers.accept||"")?i(Bt(a).items.at(-1)):(e.writeHead(302,{location:"/cart"}),e.end())}if(/^\/cart\/change(\.js)?$/.test(s)&&n.method==="POST"){let o=await Pt(n),h=o.line?o.line-1:l.findIndex(d=>String(d.id)===String(o.id));return l[h]&&(+o.quantity?l[h].q=+o.quantity:l.splice(h,1)),de.set(a,l),i(Bt(a))}if(s==="/cart.js")return i(Bt(a));if(s==="/cart"&&n.method==="POST"){let o=await Pt(n);return e.writeHead(302,{location:"checkout"in o?"/checkout":"/cart"}),e.end()}if(s==="/checkout")return e.writeHead(200,{"content-type":"text/html; charset=utf-8"}),e.end('<p style="font:18px sans-serif;padding:40px">This is a preview, so no order is placed. \u062F\u064A \u0646\u0633\u062E\u0629 \u0645\u0639\u0627\u064A\u0646\u0629\u060C \u0648\u0645\u0641\u064A\u0634 \u0623\u0648\u0631\u062F\u0631 \u0628\u064A\u062A\u0633\u062C\u0644. <a href="/cart">Back to bag</a></p>');if(s==="/search/suggest.json"){let o=(t.searchParams.get("q")||"").toLowerCase().split(/\s+/).filter(Boolean),h=F.products.filter(c=>o.every(u=>(c.title+" "+c.vendor+" "+c.type).toLowerCase().includes(u))).slice(0,+(t.searchParams.get("resources[limit]")||8)),d=Object.values(F.C).filter(c=>c.all.length&&o.every(u=>c.title.toLowerCase().includes(u))).slice(0,4);return i({resources:{results:{products:h.map(c=>({id:c.id,title:c.title,handle:c.handle,vendor:c.vendor,type:c.type,url:c.url,image:c.featured_image?.src,price:(c.price/100).toFixed(2),compare_at_price_max:((c.compare_at_price||0)/100).toFixed(2),available:c.available})),collections:d.map(c=>({title:c.title,url:c.url}))}}})}if(s==="/recommendations/products"){let o=F.byId[t.searchParams.get("product_id")],h=+(t.searchParams.get("limit")||8),d=F.products.filter(b=>b.id!==o?.id&&b.available&&b.type===o?.type&&b.vendor==="MALABISY"==(o?.vendor==="MALABISY")).slice(0,h),c=t.searchParams.get("section_id"),u=$("templates/product.json"),p=c.split("__").pop();e.writeHead(200,{"content-type":"text/html; charset=utf-8"});let y={shop:gn,recommendations:{performed:!0,products:d,products_count:d.length},product:o,collections:F.C,request:{locale:{iso_code:r}},settings:{label_vendor:"MALABISY",label_collection:"malabisy"},routes:{root_url:r==="ar"?"/ar":"/"}};return ni(),e.end(await wn(u.sections[p].type,c,u.sections[p],{...y,request:{locale:{iso_code:r}}}))}await _o(n,e,t,r,s,a)}catch(a){console.error(n.url,a.message),e.writeHead(500,{"content-type":"text/plain; charset=utf-8"}),e.end(`PREVIEW ERROR
`+n.url+`
`+a.stack)}}),ko="ar|products|collections|pages|cart|search|account|policies|assets|blogs|recommendations|contact|localization|checkout|password|comments",xo=new RegExp("([\"'(=`]|,s*)/(?=(?:"+ko+")(?:[/?#.&\"'`) ]|$))","g"),So=/((?:href|action|value)=["']|"root":|root:")\/(?=["'#?])/g,jo=/(root:)"\/"/g,Lo=n=>n.replace(xo,(e,t)=>t+R+"/").replace(So,(e,t)=>t+R+"/").replace(jo,(e,t)=>t+'"'+R+'/"'),Et=null,Mo={match:async()=>null,put:async()=>{}},si=async()=>{try{return await caches.open("mlb-"+bn)}catch{return Mo}},ii=()=>Et??(Et=(async()=>{let n=await si(),e=await n.match(R+"/catalogue.json");if(!e){if(e=await fetch(R+"/catalogue.json?v="+bn),!e.ok)throw new Error("catalogue "+e.status);await n.put(R+"/catalogue.json",e.clone()).catch(()=>{})}Dt=await e.json(),go(),Dt=null;let t=await n.match(R+"/__cart");t&&de.set("me",await t.json())})().catch(n=>{throw Et=null,n}));async function ai(n){await ii();let e=new URL(n.url),t=e.pathname;(t===R||t.startsWith(R+"/"))&&(t=t.slice(R.length)||"/");let s=["GET","HEAD"].includes(n.method)?"":await n.text(),i={},a=200,r="",l={setHeader(){},writeHead(h,d={}){a=h;for(let c in d)i[c.toLowerCase()]=d[c]},end(h=""){r=h}};if(await vo({url:t+e.search,method:n.method,headers:{cookie:"sid=me","content-type":n.headers.get("content-type")||"",accept:n.headers.get("accept")||""},async*[Symbol.asyncIterator](){yield s}},l),(t.startsWith("/cart")||t.startsWith("/ar/cart"))&&await(await si()).put(R+"/__cart",new Response(JSON.stringify(de.get("me")||[]))),i.location)return Response.redirect(new URL(R+i.location,e.origin).href,302);let o=Lo(String(r));return/html/.test(i["content-type"]||"")&&(o=o.replace("<head>",'<head><meta name="robots" content="noindex,nofollow">')),new Response(o,{status:a,headers:{"content-type":i["content-type"]||"text/html; charset=utf-8"}})}self.__answer=ai;self.addEventListener("install",n=>n.waitUntil(ii().then(()=>self.skipWaiting())));self.addEventListener("activate",n=>n.waitUntil((async()=>{for(let e of await caches.keys())e.startsWith("mlb-")&&e!=="mlb-"+bn&&await caches.delete(e);await self.clients.claim()})()));self.addEventListener("fetch",n=>{let e=new URL(n.request.url);if(e.origin!==location.origin)return;let t=e.pathname.startsWith(R)?e.pathname.slice(R.length):e.pathname;/^\/(assets\/|catalogue\.json|sw\.js|favicon)/.test(t)||n.respondWith(ai(n.request).catch(s=>new Response("Preview error: "+s.message,{status:500,headers:{"content-type":"text/plain; charset=utf-8"}})))});})();
