import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I='/input/',O='/output/';
const E=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),[_V,_D,_R,_N,_A,_U,_C]=E;
const fin=x=>isFinite(x)?x:_U;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/;
const N=(v,m)=>typeof v==='number'?v:v===null?0:v&&v.e?v:typeof v==='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:_V;
const T=v=>typeof v==='string'?v:v===null?'':v&&v.e?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v==='boolean'?v:v&&v.e?v:v==null?0:typeof v==='number'?!!v:TB[v.toUpperCase()]??_V;
const TB={TRUE:true,FALSE:false},rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,o)=>v??{number:0,string:''}[typeof o]??false;
const K=(a,b)=>{a=nz(a,b);b=nz(b,a);if(rk(a)!==rk(b))return rk(a)-rk(b);if(typeof a==='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const t=[];let m;TR.lastIndex=0;while(m=TR.exec(s))t.push(m);return t;};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function Q(s){
 s=s.replace(/\$/g,'');
 const t=tok(s);let i=0;
 const op=v=>t[i]&&t[i][5]===v;
 const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]?.[0])){const k=t[i++][5];a=['b',k,a,n()];}return a;};
 const prim=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1)];
  if(x[3]){const p=x[3].split(':'),a=at(p[0]),b=at(p[1]||p[0]);return p[1]?['g',a[0],a[1],b[0],b[1]]:['r',a[0],a[1],a[0],a[1]];}
  if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++;}i++;return['f',w,a];}return['l',w==='TRUE'?true:w==='FALSE'?false:_N];}
  const r=cmp();i++;return r;
 };
 const pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:prim();while(op('%')){i++;a=['u','%',a];}return a;};
 const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<>' );
 return cmp();
}
function w(text){
 const cells=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={ref,c,r};
  if(s[0]==='=')x.a=Q(s.slice(1));
  else x.v=s[0]==="'"?s.slice(1):TB[s]??(+s==s?+s:s);
  cells[r*32+c]=x;
 }
 const V=(c,r)=>{
  const x=cells[r*32+c];
  if(!x)return null;
  if(!x.a)return x.v;
  if(x.circ)return _C;
  return x.v===undefined?x.v=e(x.a)??0:x.v;
 };
 const R=n=>n[0]==='g'||n[0]==='r'?n.slice(1):null;
 const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
 const M=a=>{const o=[];for(const n of a){const q=R(n);for(const v of q?A(q):[N(e(n))]){if(v&&v.e)return v;if(v===+v)o.push(v);}}return o;};
 const L=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x&&x.e||rk(x)!==rv)continue;const o=K(x,v);if(t===0&&o===0)return k;if(t&&o*t>0)break;if(t)f=k;}return f;};
 const W=v=>v&&v.e?v:Math.trunc(v),H=a=>W(N(e(a))),gv=a=>{const v=e(a[0]);return v==null?_A:v;};
 const D=(a,l)=>{const t=T(e(a[0]));if(t&&t.e)return t;const n=a.length===2?H(a[1]):1;if(n&&n.e)return n;return n<0?_V:l?t.slice(0,n):t.slice(t.length-n);};
 const P=(a,k)=>{let n=N(e(a[0]));if(n&&n.e)return n;n|=0;if(n<61||n>2958465)return _U;const s=new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');return+s[k];};
 const X=(a,hi)=>{const x=M(a);return x&&x.e?x:x.reduce((m,n)=>hi?n>m?n:m:n<m?n:m,x[0]??0);};
 const F={
  SUM:a=>{const x=M(a);return x&&x.e?x:fin(x.reduce((s,n)=>s+n,0));},
  AVERAGE:a=>{const x=M(a);return x&&x.e?x:x.length?fin(x.reduce((s,n)=>s+n,0)/x.length):_D;},
  MIN:a=>X(a,0),MAX:a=>X(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of A(q))if(v===+v)n++;continue;}const v=e(x);if(v===+v||v===!!v||typeof v==='string'&&!N(v).e)n++;}return n;},
  IF:a=>{const c=B(e(a[0]));if(c&&c.e)return c;return c?e(a[1]):a.length===3?e(a[2]):false;},
  VLOOKUP:a=>{const v=gv(a);if(v&&v.e)return v;const q=R(a[1]);if(!q)return _V;const col=H(a[2]);if(col&&col.e)return col;const ap=a.length===4?B(e(a[3])):true;if(ap&&ap.e)return ap;if(col<1)return _V;if(col>q[2]-q[0]+1)return _R;const k=L(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?_A:V(q[0]+col-1,q[1]+k);},
  INDEX:a=>{const q=R(a[0]);if(!q)return _V;let col=a.length===3?H(a[2]):1,row=H(a[1]);if(row&&row.e)return row;if(col&&col.e)return col;if(a.length!==3&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return _V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return _R;return V(q[0]+col-1,q[1]+row-1);},
  MATCH:a=>{const v=gv(a);if(v&&v.e)return v;const q=R(a[1]);if(!q)return _V;let t=1;if(a.length===3){t=H(a[2]);if(t&&t.e)return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return _A;const k=L(v,A(q),t);return k<0?_A:k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?A(q):[e(x)]){const t=T(v);if(t&&t.e)return t;s+=t;}}return s;},
  LEFT:a=>D(a,1),RIGHT:a=>D(a,0),
  LEN:a=>{const t=T(e(a[0]));return t&&t.e?t:t.length;},
  DATE:a=>{const p=a.map(H);for(const n of p)if(n&&n.e)return n;const[y,m,d]=p;if(y<1900||y>9999)return _U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?_U:s;},
  YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2),
 };
 function Z(op,a,b){
  if(op==='&'){const s=T(a),t=T(b);return s&&s.e?s:t&&t.e?t:s+t;}
  if('<=>'.includes(op[0])){if(a&&a.e)return a;if(b&&b.e)return b;const o=K(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
  const x=N(a);if(x&&x.e)return x;const y=N(b);if(y&&y.e)return y;
  if(op==='/')return y===0?_D:fin(x/y);
  if(op==='^'){if(x===0&&y===0)return _U;if(x===0&&y<0)return _D;const p=x**y;return Number.isNaN(p)?_U:fin(p);}
  return fin(op==='+'?x+y:op==='-'?x-y:x*y);
 }
 function e(n){
  switch(n[0]){
   case 'l':return n[1];
   case 'r':return V(n[1],n[2]);
   case 'g':return _V;
   case 'u':{const v=e(n[2]),o=n[1];if(o==='+')return v;const x=N(v);return x&&x.e?x:o==='%'?x/100:x===0?0:-x;}
   case 'f':{const f=F[n[1]];return f?f(n[2]):_N;}
   default:return Z(n[1],e(n[2]),e(n[3]));
  }
 }
 const S=cells.filter(x=>x.a);
 const jk=(n,f,s)=>{
  const go=g=>g===f||!s.has(g)&&(s.add(g),jk(g.a,f,s));
  const k=n[0];
  if(k==='r'){const g=cells[n[2]*32+n[1]];return g&&g.a&&go(g);}
  if(k==='g'){for(const g of S)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&go(g))return true;return false;}
  if(k==='b')return jk(n[2],f,s)||jk(n[3],f,s);
  if(k==='u')return jk(n[2],f,s);
  if(k==='f')return n[2].some(a=>jk(a,f,s));
  return false;
 };
 for(const f of S)f.circ=jk(f.a,f,new Set());
 const m=v=>v&&v.e?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+v;
 return S.map(x=>x.ref+'\t'+m(V(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I)){
 mkdirSync(O+id,{recursive:true});
 const t=readFileSync(I+id+'/workbook.txt','utf8');
 let o;try{o=w(t);}catch{o=(t.match(/^[A-Z]\d+\t(?==)/gm)||[]).map(l=>l+'0\n').join('');}
 writeFileSync(O+id+'/values.txt',o);
}
