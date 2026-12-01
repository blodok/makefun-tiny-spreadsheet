import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&typeof v=='object',F=Math.floor;
const R=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=s.match(R)||[];let i=0;
const op=v=>t[i]===v,LV=['=<><><=>=','&','+-','*/','^'];
const cl=l=>{let a=l>4?pc():cl(l+1);while(l<5&&LV[l].includes(t[i]))a=['b',t[i++],a,cl(l+1)];return a};
const pr=()=>{const q=t[i++];
if(q[0]=='"')return['l',q.slice(1,-1).replaceAll('""','"')];
if(/^\d/.test(q))return['l',+q];
if(/^\$?[A-Z]\$?\d/.test(q)){const[a,b=a]=q.replaceAll('$','').split(':').map(at);return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],a==b?1:0]}
if(/^[A-Za-z_]/.test(q)){const w=q.toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cl(0));i++;return['f',w,a]}
const e=cl(0);i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',0,a];return a};
return cl(0)}
const D=864e5,EP=Date.UTC(1899,11,30)/D;
const dy=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t/D};
const cv=z=>{const t=new Date(z*D);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!'))(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fin=x=>Number.isFinite(x)?x:E('#NUM!');
const whole=v=>X(v)?v:Math.trunc(v);
const rect=n=>n[0]=='g'?n[1]:null;
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function wb(text){
const C={},O2=[];
for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,rr]=at(r),x={c,r:rr};
if(s[0]=='='){x.a=ps(s.slice(1));O2.push([r,c,rr])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[rr*32+c]=x}
const fs=Object.values(C).filter(x=>x.a),circ=new Set();
const reach=(f,t,s)=>{const st=[f.a];while(st.length){const n=st.pop();if(!n)continue;if(n[0]=='g'){for(const g of fs)if(g.c>=n[1][0]&&g.c<=n[1][2]&&g.r>=n[1][1]&&g.r<=n[1][3]){if(g===t)return true;if(!s.has(g)){s.add(g);if(reach(g,t,s))return true}}}else if(n[0]=='f')st.push(...n[2]);else st.push(n[2],n[3])}return false};
for(const f of fs)if(reach(f,f,new Set([f])))circ.add(f);
const get=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v};
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of cells(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const FN={
SUM:a=>{const x=nums(a);return x.e?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nums(a);return x.e?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=nums(a);return x.e?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.e?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const q of a){const r=rect(q);if(r){for(const v of cells(r))n+=typeof v=='number'}else{const v=ev(q);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!X(N(v)))}}return n},
IF:a=>{if(a.length-2&&a.length-3)return E('#VALUE!');const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length-3&&a.length-4)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rect(a[1]);if(!q)return E('#VALUE!');const c=whole(N(ev(a[2])));if(X(c))return c;const p=a.length==4?B(ev(a[3])):true;if(X(p))return p;if(c<1||c>q[2]-q[0]+1)return E(c<1?'#VALUE!':'#REF!');const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E('#N/A'):get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2&&a.length-3)return E('#VALUE!');const q=rect(a[0]);if(!q)return E('#VALUE!');let r=whole(N(ev(a[1]))),c=1;if(X(r))return r;if(a.length==3){c=whole(N(ev(a[2])));if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2&&a.length-3)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rect(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=whole(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=lk(v,cells(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rect(n);for(const v of q?cells(q):[ev(n)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length-1)return E('#VALUE!');const t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length-3)return E('#VALUE!');const p=[];for(const n of a){const x=whole(N(ev(n)));if(X(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const mo=y*12+m-1,yy=F(mo/12),s=dy(yy,mo-yy*12+1,1)+d-1-EP;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
function sd(a,l){if(a.length-1&&a.length-2)return E('#VALUE!');const t=S(ev(a[0]));if(X(t))return t;const n=a.length==2?whole(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(a.length-1)return E('#VALUE!');let n=N(ev(a[0]));if(X(n))return n;n=F(n);if(n<61||n>2958465)return E('#NUM!');return cv(n+EP)[k]}
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(n[1][0],n[1][1]):E('#VALUE!');
if(k=='m')return E('#NAME?');
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return X(x)?x:-x||0}
if(k=='p'){const x=N(ev(n[2]));return X(x)?x:x/100}
if(k=='f')return(FN[n[1]]||(_=>E('#NAME?')))(n[2]);
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const x=S(a);if(X(x))return x;const y=S(b);return X(y)?y:x+y}
if('=<><><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(o=='^'){if(x==0&&y<=0)return y==0?E('#NUM!'):E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):fin(p)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
return O2.map(([r,c,rr])=>r+'\t'+fmt(get(c,rr))+'\n').join('')}
readdirSync(I).forEach(id=>{const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
