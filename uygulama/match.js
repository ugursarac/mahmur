// imza: 48x48 gri. Karsilastirma: olcek+kaydirma aramasiyla NCC (parlaklik + kenar)
const S=48;
function edges(a){const e=new Float64Array(S*S);for(let y=1;y<S-1;y++)for(let x=1;x<S-1;x++){const i=y*S+x;e[i]=Math.hypot(a[i+1]-a[i-1],a[i+S]-a[i-S])}
 const b=new Float64Array(S*S);for(let y=1;y<S-1;y++)for(let x=1;x<S-1;x++){let s=0;for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)s+=e[(y+j)*S+x+k];b[y*S+x]=s/9}return b}
function ncc(a,b,sc,dx,dy){let n=0,sa=0,sb=0,aa=0,bb=0,ab=0;const c=(S-1)/2;for(let y=2;y<S-2;y+=2)for(let x=2;x<S-2;x+=2){const u=Math.round((x-c)*sc+c+dx),v=Math.round((y-c)*sc+c+dy);if(u<1||v<1||u>S-2||v>S-2)continue;const p=a[y*S+x],q=b[v*S+u];n++;sa+=p;sb+=q;aa+=p*p;bb+=q*q;ab+=p*q}
 if(n<220)return -1;const va=aa-sa*sa/n,vb=bb-sb*sb/n;return va<1e-6||vb<1e-6?-1:(ab-sa*sb/n)/Math.sqrt(va*vb)}
function similarity(a,b){const ea=edges(a),eb=edges(b);let best=-1;for(const sc of[.7,.8,.9,1,1.1,1.25,1.4])for(let dx=-12;dx<=12;dx+=2)for(let dy=-12;dy<=12;dy+=2){const s=.5*ncc(a,b,sc,dx,dy)+.5*ncc(ea,eb,sc,dx,dy);if(s>best)best=s}return best}
if(typeof module!=='undefined')module.exports={similarity};
