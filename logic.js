function toPaisa(s){s=String(s).trim().replace(/,/g,'').replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
  return /^\d{1,10}(\.\d{0,2})?$/.test(s)?Math.round(Number(s)*100):0}
function totals(items){let got=0,spent=0;for(const x of items)x.type==='in'?got+=x.p:spent+=x.p;
  return{got,spent,left:Math.max(0,got-spent),extra:Math.max(0,spent-got)}}
const money=p=>'৳'+(p/100).toLocaleString('en-IN',{maximumFractionDigits:2});
function clean(d){return Array.isArray(d)?d.filter(x=>x&&Number.isInteger(x.id)&&Number.isInteger(x.p)&&x.p>0&&(x.type==='in'||x.type==='out')).map(x=>({id:x.id,type:x.type,p:x.p,note:String(x.note||'')})).sort((a,b)=>a.id-b.id):[]}
function report(items){const t=totals(items);return[`Boss gave: ${money(t.got)}`,`Spent: ${money(t.spent)}`,`Left: ${money(t.left)}`,`Extra spent: ${money(t.extra)}`,'',...items.map(x=>`${new Date(x.id).toLocaleDateString('en-GB')}  ${x.type==='in'?'+':'-'}${money(x.p)}  ${x.note}`)].join('\n')}
if(typeof module!=='undefined')module.exports={toPaisa,totals,money,clean,report};
