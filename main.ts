import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Z=c=>({e:c}),E=v=>v&&v.e,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let V=0;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|((?:\$?[A-Z]\$?\d+:)?\$?[A-Z]\$?\d+)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s,X,Y){const t=[];let m,i=0;R.lastIndex=0;V=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const b=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);if((X-p[0])*(X-q[0])<=0&&(Y-p[1])*(Y-q[1])<=0)V=1;return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];
if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:Z(4)];
for(i++;!op(')');op(',')&&i++)a.push(k());i++;return['f',w,a]}
const e=k();i++;return e};
const u=()=>(op('-')||op('+')?['n',t[i++][5],u()]:r());
const c=()=>{let a=u();while(op('%'))a=['p',a],i++;return a};
const k=b(b(b(b(b(c,'^'),'*/'),'+-'),'&'),'<>=<=');
return k()}
const K=x=>Number.isFinite(x)?x:Z(6);
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v=='boolean')return+v;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:Z(2)};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(E(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:Z(2)};
const j=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const q=(a,b)=>{if(a===null)a=[0,'',false][j(b)];if(b===null)b=[0,'',false][j(a)];const x=j(a),y=j(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return-(a<b)+(a>b)}const p=+a,s=+b;return p<s?-1:p>s?1:0};
const S=(x,v)=>x!==null&&v!==null&&!E(x)&&!E(v)&&j(x)===j(v);
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!S(x,v))continue;const o=q(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W=v=>E(v)?v:Math.trunc(v);
function w(text){
const M=new Map(),Y=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={ref,c,r};
if(s[0]==='='){x.ast=P(s.slice(1),c,r);x.s=V;Y.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(x.u||x.s)return Z(7);if(!x.ast)return x.v;if(x.v===undefined){x.u=1;x.v=e(x.ast)??0;x.u=0}return x.v};
const r=n=>n[0]==='g'?n[1]:null;
const Q=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const n=a=>{const o=[];for(const y of a){const q=r(y);if(q){for(const v of Q(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(e(y));if(E(v))return v;o.push(v)}}return o};
const s=(a,l)=>{const t=T(e(a[0]));if(E(t))return t;const n=a.length===2?W(N(e(a[1]))):1;if(E(n))return n;if(n<0)return Z(2);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const p=(a,k)=>{let n=N(e(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Z(6);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:[a=>{const x=n(a);if(E(x))return x;return K(x.reduce((s,v)=>s+v,0))}],
AVERAGE:[a=>{const x=n(a);if(E(x))return x;return x.length?K(x.reduce((s,v)=>s+v,0)/x.length):Z(1)}],
MIN:[a=>{const x=n(a);if(E(x))return x;return x.reduce((m,v)=>v<m?v:m,x[0]??0)}],
MAX:[a=>{const x=n(a);if(E(x))return x;return x.reduce((m,v)=>v>m?v:m,x[0]??0)}],
COUNT:[a=>{let n=0;for(const x of a){const q=r(x);if(q){for(const v of Q(q))if(typeof v=='number')n++;continue}const v=e(x);if(typeof v=='string'?!E(N(v)):typeof v!='object')n++}return n}],
IF:[a=>{const c=B(e(a[0]));if(E(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},2,3],
VLOOKUP:[a=>{const v=e(a[0]);if(E(v))return v;if(v===null)return Z(5);const q=r(a[1]);if(!q)return Z(2);const col=W(N(e(a[2])));if(E(col))return col;const ap=a.length===4?B(e(a[3])):true;if(E(ap))return ap;if(col<1)return Z(2);if(col>q.c2-q.c1+1)return Z(3);const k=L(v,Q({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);if(k<0)return Z(5);return g(q.c1+col-1,q.r1+k)},3,4],
INDEX:[a=>{const q=r(a[0]);if(!q)return Z(2);let row=W(N(e(a[1])));if(E(row))return row;let col=1;if(a.length===3){col=W(N(e(a[2])));if(E(col))return col}else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)return Z(2);if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return Z(3);return g(q.c1+col-1,q.r1+row-1)},2,3],
MATCH:[a=>{const v=e(a[0]);if(E(v))return v;if(v===null)return Z(5);const q=r(a[1]);if(!q)return Z(2);let t=1;if(a.length===3){t=W(N(e(a[2])));if(E(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return Z(5);const k=L(v,Q(q),t);return k<0?Z(5):k+1},2,3],
CONCAT:[a=>{let s='';for(const x of a){const q=r(x);for(const v of q?Q(q):[e(x)]){const t=T(v);if(E(t))return t;s+=t}}return s}],
LEFT:[a=>s(a,1),1,2],RIGHT:[a=>s(a,0),1,2],
LEN:[a=>{const t=T(e(a[0]));return E(t)?t:t.length},1,1],
DATE:[a=>{const p=[];for(const x of a){const v=W(N(e(x)));if(E(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return Z(6);const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?Z(6):s},3,3],
YEAR:[a=>p(a,0),1,1],MONTH:[a=>p(a,1),1,1],DAY:[a=>p(a,2),1,1]};
function e(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?g(n[1].c1,n[1].r1):Z(2);
if(k==='n'){const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:-x||0}
if(k==='p'){const x=N(e(n[1]));return E(x)?x:x/100}
if(k==='f'){const f=F[n[1]];return!f?Z(4):f[1]!==undefined&&(n[2].length<f[1]||n[2].length>f[2])?Z(2):f[0](n[2])}
return h(n[1],e(n[2]),e(n[3]))}
function h(o,a,b){
if(o==='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}
if('<>=<='.includes(o)){if(E(a))return a;if(E(b))return b;const r=q(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(o==='+')return K(x+y);if(o==='-')return K(x-y);if(o==='*')return K(x*y);if(o==='/')return y===0?Z(1):K(x/y);
if(x===0&&y===0)return Z(6);if(x===0&&y<0)return Z(1);const p=x**y;return Number.isNaN(p)?Z(6):K(p)}
const m=v=>E(v)?'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[v.e-1]:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v||0);
return Y.map(x=>x.ref+'\t'+m(g(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort())mkdirSync(O+'/'+id,{recursive:true}),writeFileSync(O+'/'+id+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
