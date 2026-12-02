import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const isE=v=>Array.isArray(v)&&v[0]?.[0]==='#',fl=Math.floor,tr=Math.trunc;
const sN=v=>typeof v==='number',sS=v=>typeof v==='string',sB=v=>typeof v==='boolean';
const V=['#VALUE!'],Z=['#DIV/0!'],K=['#REF!'],J=['#NAME?'],Q=['#N/A'],U=['#NUM!'];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){s=s.trimEnd();const o=[];let a=0,m;TR.lastIndex=0;while(a<s.length){TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;const[,n,g,r,w,p]=m;o.push(n!==undefined?[0,+n]:g!==undefined?[0,g.slice(1,-1).replaceAll('""','"')]:r!==undefined?[1,r.replaceAll('$','')]:w!==undefined?[2,w.toUpperCase()]:[3,p])}return o}
function parse(s){const t=tok(s);let i=0;const is=v=>t[i]&&t[i][0]===3&&t[i][1]===v;const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};const prim=()=>{const x=t[i++];if(!x)throw 0;if(x[0]===0)return['l',x[1]];if(x[0]===1){const q=x[1].split(':'),A=at(q[0]),B=at(q[1]||q[0]);return q[1]?['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]]}if(x[0]===2){if(is('(')){i++;const a=[e2(1)];while(is(',')){i++;a.push(e2(1))}i++;return['f',x[1],a]}if(x[1]==='TRUE'||x[1]==='FALSE')return['l',x[1]==='TRUE'];return['n',x[1]]}if(x[1]==='('){const e=e2(1);i++;return e}throw 0};const pu=()=>{let a;if(is('-')){i++;a=['u','-',pu()]}else if(is('+')){i++;a=pu()}else a=prim();while(is('%')){i++;a=['p',a]}return a};const e2=p=>{let a=pu();while(t[i]?.[0]===3&&P[t[i][1]]>=p){const o=t[i++][1];a=['b',o,a,e2(P[o]+1)]}return a};return e2(1)}
const EP=25569;
function run(x){
const M={};
for(const l of x.split('\n')){if(!l)continue;const p=l.split('\t'),m=/^([A-Z])(\d+)$/.exec(p[0]);const c={ref:m[0],c:m[1].charCodeAt(0)-64,r:+m[2],content:p[1]};const f=c.content[0]==='=';let a=null,v;if(f){try{a=parse(c.content.slice(1))}catch{a=['l',V]}}else{const s=c.content;v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}M[c.r*32+c.c]={...c,f,a,v}}
const S=new Set();
const val=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.y)return['#CIRC!'];if(x.v!==undefined)return x.v;if(S.has(x)){x.y=1;return['#CIRC!']}S.add(x);const v=ev(x.a)??0;S.delete(x);x.v=v;return x.y?['#CIRC!']:v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(sN(v))return v;if(v===null)return 0;if(isE(v))return v;if(sB(v))return+v;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const toT=v=>{if(sS(v)||v===null)return v||'';if(isE(v))return v;if(sB(v))return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const toB=v=>{if(sB(v)||isE(v))return v;if(v===null||sN(v))return!!v;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>sN(v)?0:sS(v)?1:2;
const z=(x,y)=>x===null?(sN(y)?0:sS(y)?'':false):x;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const rect=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cls=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);for(const v of q?cls(q):[toN(ev(x))]){if(isE(v))return v;if(sN(v))o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const fin=x=>isFinite(x)?x:U;
const Wd=x=>{const v=toN(ev(x));return isE(v)?v:tr(v)};
const lk=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return Q;const q=rect(a[1]);if(!q)return V;return{q,v}};
const part=(a,k)=>{if(!cnt(a,1,1))return V;const v=toN(ev(a[0]));if(isE(v))return v;const n=fl(v);const d=new Date(864e5*(n-EP));return n>=61&&n<=2958465?[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]:U};
const side=(a,l)=>{if(!cnt(a,1,2))return V;const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?Wd(a[1]):1;if(isE(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''};
const ag=(a,f)=>{const x=nums(a);return isE(x)?x:f(x)};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):Z),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);for(const v of q?cls(q):[ev(x)])if(sN(v))n++;else if(!q&&sB(v)||!q&&sS(v)&&!isE(toN(v)))n++}return n},
IF:a=>{if(!cnt(a,2,3))return V;const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{if(!cnt(a,3,4))return V;const r=lk(a);if(isE(r))return r;const{q,v}=r;const c=Wd(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):!0;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return K;const k=look(v,cls(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return Q;return val(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let r=Wd(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=Wd(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}return r<1||c<1?V:r>q[4]-q[2]+1||c>q[3]-q[1]+1?K:val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return V;const r=lk(a);if(isE(r))return r;const{q,v}=r;let t=a.length===3?Wd(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[4]!==q[2]&&q[1]!==q[3])return Q;const k=look(v,cls(q),t);return k<0?Q:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cls(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return V;const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return V;const p=a.map(Wd);for(const v of p)if(isE(v))return v;const[y,m,d]=p;const mo=y*12+(m-1),yy=fl(mo/12),s=fl(new Date(0).setUTCFullYear(yy,mo-yy*12,d)/864e5)+EP;return y>=1900&&y<=9999&&s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
function ev(n){
switch(n[0]){
case 'l':return n[1];
case 'r':return val(n[1],n[2]);
case 'g':return V;
case 'n':return J;
case 'u':{const x=toN(ev(n[2]));return isE(x)?x:-x}
case 'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100}
case 'f':return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):J;
case 'b':{
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=toT(a),t=isE(s)?s:toT(b);return isE(t)?t:s+t}
if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const d=ord(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=toN(a),y=toN(b);if(isE(x))return x;if(isE(y))return y;
if(o==='/')return y===0?Z:fin(x/y);
if(o==='^'){if(x===0)return y===0?U:y<0?Z:0;const p=Math.pow(x,y);return isNaN(p)?U:fin(p)}
return fin(o==='+'?x+y:o==='-'?x-y:x*y);
}
}
}
const fmt=v=>isE(v)?v[0]:sB(v)?(v?'TRUE':'FALSE'):sS(v)?JSON.stringify(v):''+v;
let o='';
for(const c of Object.values(M))if(c.content[0]==='=')o+=c.ref+'\t'+fmt(val(c.c,c.r))+'\n';
return o;
}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
