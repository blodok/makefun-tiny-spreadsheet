import{mkdirSync as j,readdirSync as k,readFileSync as u,writeFileSync as v}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),X=v=>v?.e,F=Math.floor;
const R=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const at=s=>[s.charCodeAt(0)-64,s.slice(1)|0];
function ps(s){const t=s.match(R);let i=0;
const op=v=>t[i]===v,LV=['=<><><=>=','&','+-','*/','^'];
const cl=l=>{let a=l>4?pc():cl(l+1);while(l<5&&LV[l].includes(t[i]))a=['b',t[i++],a,cl(l+1)];return a};
const pr=()=>{const q=t[i++];
if(q[0]=='"')return['l',q.slice(1,-1).replaceAll('""','"')];
if(/^\d/.test(q))return['l',+q];
if(/^\$?[A-Z]\$?\d/.test(q)){const[a,b=a]=q.replaceAll('$','').split(':').map(at);return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],a==b?1:0]}
if(q!='('){const w=q.toUpperCase(),a=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cl(0));i++;return['f',w,a]}
const e=cl(0);i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',0,a];return a};
return cl(0)}
const D=864e5,EP=-25569;
const dy=(y,m,d)=>Date.UTC(y,m-1,d)/D;
const cv=z=>{const t=new Date(z*D);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:V())(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V();
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fin=x=>isFinite(x)?x:E('#NUM!');
const whole=v=>X(v)?v:Math.trunc(v);
const rect=n=>n[0]=='g'?n[1]:null;
const V=()=>E('#VALUE!');
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
function wb(text){
const C={};
for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,rr]=at(r),x={c,r:rr,ref:r};
if(s[0]=='=')x.a=ps(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[rr*32+c]=x}
const fs=Object.values(C).filter(x=>x.a),circ=new Set();
const reach=(f,t,s)=>{const st=[f.a];while(st.length){const n=st.pop();if(!n)continue;if(n[0]=='g'){const q=n[1];for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]){if(g===t)return true;if(!s.has(g)&&s.add(g)&&reach(g,t,s))return true}}else if(n[0]=='f')st.push(...n[2]);else st.push(n[2],n[3])}return false};
for(const f of fs)if(reach(f,f,new Set([f])))circ.add(f);
const get=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');x.v??=ev(x.a)??0;return x.v};
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of cells(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W=n=>whole(N(ev(n)));
const FN={
SUM:a=>{const x=nums(a);return x.e?x:fin(x.reduce((a,b)=>a+b,0))},
AVERAGE:a=>{const x=nums(a);return x.e?x:x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=nums(a);return x.e?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return x.e?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const q of a){const r=rect(q);if(r){for(const v of cells(r))n+=typeof v=='number'}else{const v=ev(q);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!X(N(v))}}return n},
IF:a=>{if(a.length-2&&a.length-3)return V();const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(a.length-3&&a.length-4)return V();const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rect(a[1]);if(!q)return V();const c=W(a[2]);if(X(c))return c;const p=a[3]?B(ev(a[3])):true;if(X(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V():E('#REF!');q[2]=q[0];const k=lk(v,cells(q),p?1:0);return k<0?E('#N/A'):get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2&&a.length-3)return V();const q=rect(a[0]);if(!q)return V();let r=W(a[1]),c=1;if(X(r))return r;if(a[2]){c=W(a[2]);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}return r<1||c<1?V():r>q[3]-q[1]+1||c>q[2]-q[0]+1?E('#REF!'):get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2&&a.length-3)return V();const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rect(a[1]);if(!q)return V();let t=1;if(a[2]){t=W(a[2]);if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=lk(v,cells(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rect(n);for(const v of q?cells(q):[ev(n)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length-1)return V();const t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length-3)return V();const p=[];for(const n of a){const x=W(n);if(X(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=dy(y,m,1)+d-1-EP;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
function sd(a,l){if(a.length-1&&a.length-2)return V();const t=S(ev(a[0]));if(X(t))return t;const n=a[1]?W(a[1]):1;if(X(n))return n;if(n<0)return V();return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(a.length-1)return V();let n=N(ev(a[0]));if(X(n))return n;n=F(n);if(n<61||n>2958465)return E('#NUM!');return cv(n+EP)[k]}
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(...n[1]):E('#VALUE!');
if(k=='m')return E('#NAME?');
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return X(x)?x:-x||0}
if(k=='p'){const x=N(ev(n[2]));return X(x)?x:x/100}
if(k=='f')return(FN[n[1]]||(_=>E('#NAME?')))(n[2]);
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const x=S(a);if(X(x))return x;const y=S(b);return X(y)?y:x+y}
if('=<><><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(o=='^'){if(x==0&&y<=0)return y==0?E('#NUM!'):E('#DIV/0!');const p=x**y;return p!=p?E('#NUM!'):fin(p)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
return fs.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
k(I).forEach(id=>{const p=O+'/'+id;j(p,{recursive:true});v(p+'/values.txt',wb(u(I+'/'+id+'/workbook.txt','utf8')))});
