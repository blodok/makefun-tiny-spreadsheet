import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&typeof v=='object',F=Math.floor,T=Math.trunc;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const cl=l=>{let a=l>4?pc():cl(l+1);while(t[i]&&LV[l].includes(t[i][5]))a=['b',t[i++][5],a,cl(l+1)];return a};
const pr=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const[a,b=a]=q[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],a==b?1:0]}
if(q[4]){const w=q[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cl(0));i++;return['f',w,a]}
const e=cl(0);i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
return cl(0)}
const D=864e5,EP=Date.UTC(1899,11,30)/D;
const dy=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t/D};
const cv=z=>{const t=new Date(z*D);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!'))(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const fin=x=>Number.isFinite(x)?x:E('#NUM!');
const whole=v=>X(v)?v:T(v);
const rect=n=>n[0]=='g'?n[1]:null;
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
function wb(text){
const C=new Map(),O2=[];
for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),r=l.slice(0,t),[c,rr]=at(r),s=l.slice(t+1),x={c,r:rr};
if(s[0]=='='){x.a=ps(s.slice(1));O2.push(r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(rr*32+c,x)}
const fs=[...C.values()].filter(x=>x.a),dep=new Map();
const nm=(n,q)=>{if(n[0]=='g')q.push(n[1]);else if(n[0]=='b'){nm(n[2],q);nm(n[3],q)}else if(n[0]=='n')nm(n[2],q);else if(n[0]=='p')nm(n[1],q);else if(n[0]=='f')for(const a of n[2])nm(a,q)};
for(const f of fs){const q=[];nm(f.a,q);const d=new Set();for(const r of q)for(const g of fs)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])d.add(g);dep.set(f,[...d])}
const circ=new Set();
for(const f of fs){const s=new Set([f]),k=[...dep.get(f)];let h=false;while(k.length){const g=k.pop();if(g===f){h=true;break}if(!s.has(g)){s.add(g);k.push(...dep.get(g))}}if(h)circ.add(f)}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v};
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of cells(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||typeof x!=typeof v)continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const FN={
SUM:a=>{const x=nums(a);return X(x)?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nums(a);if(X(x))return x;if(!x.length)return E('#DIV/0!');return fin(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>{const x=nums(a);return X(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return X(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const q of a){const r=rect(q);if(r){for(const v of cells(r))n+=typeof v=='number'}else{const v=ev(q);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!X(N(v)))}}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(n[1][0],n[1][1]):E('#VALUE!');
if(k=='m')return E('#NAME?');
if(k=='n')return n[1]=='+'?ev(n[2]):(x=>X(x)?x:x===0?0:-x)(N(ev(n[2])));
if(k=='p'){const x=N(ev(n[1]));return X(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):E('#NAME?')}
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const x=S(a);if(X(x))return x;const y=S(b);return X(y)?y:x+y}
if('=<><><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');
const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):fin(p)}
return O2.map(r=>{const[c,rr]=at(r);return r+'\t'+fmt(get(c,rr))+'\n'}).join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
