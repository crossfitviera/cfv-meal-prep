// node check.js : makes sure recipes.js is safe to publish.
const t=require('fs').readFileSync(__dirname+'/recipes.js','utf8'),bad=[];
const R=new Function(t+';return R')();
const MARK="// NEW WEEKLY RECIPES: add above this line, each with added:'YYYY-MM-DD'\n];";
if(t.split(MARK).length!==2)bad.push('the NEW WEEKLY RECIPES marker must appear once, right before ];');
const seen=new Set(),names=new Set(),TAGS=['Quick','No-cook','Freezer-friendly','Budget','Meatless','Crockpot'];
for(const r of R){const e=m=>bad.push(`${r.id||r.n}: ${m}`);
  if(!/^[a-z0-9-]+$/.test(r.id||''))e('bad id');if(seen.has(r.id))e('repeated id');seen.add(r.id);
  const n=(r.n||'').toLowerCase();if(!n)e('no name');if(names.has(n))e('repeated name');names.add(n);
  if(!['b','l','d'].includes(r.m))e('m must be b, l or d');
  if(!(r.t>0))e('t must be minutes');if(!(r.k>=3&&r.k<=5))e('k must be 3 to 5');
  if(!r.why)e('no why');if(!Array.isArray(r.tags)||r.tags.some(x=>!TAGS.includes(x)))e('unknown tag');
  if(!(r.ing||'').split(';').every(x=>/^[PVDGF]\|[^|]+$/.test(x)))e('bad ingredient list');
  const s=(r.s||'').split('|');if(s.length<3||s.some(x=>!x.trim()))e('needs 3 or more steps');
  if(r.added!==undefined&&!/^\d{4}-\d{2}-\d{2}$/.test(r.added))e('added must be YYYY-MM-DD');
}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
console.log(`${R.length} recipes OK`);
