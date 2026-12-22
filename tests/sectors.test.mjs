import {test} from "node:test";
import assert from "node:assert/strict";
import {sectors} from "../lib/sectors.ts";
import {preview} from "../lib/expansion.ts";
test("case evidence, answer precision, dates and denominators",()=>{
 const cases=Object.groupBy(sectors,q=>q.collection);
 for(const [name,items] of Object.entries(cases)){
  const exhibits=items[0].exhibits;
  assert.ok(exhibits.length>=6&&exhibits.length<=12,name);
  for(const q of items){
   assert.ok(q.cells.length,q.text);
   assert.equal(q.exhibits,exhibits);
   for(const cell of q.cells){
    const rows=exhibits[cell.charCodeAt(0)-65].rows;
    assert.ok(rows[+cell[1]||0][+cell[3]||0],cell);
   }
   if(!q.choices)assert.match(q.key,/^-?\d+(\.\d{1,2})?$/);
  }
 }
 const check=(slug,n,key)=>assert.equal(sectors.find(q=>q.id==="brief-"+slug+"-"+n).key,String(key));
 check("larch",2,8400);check("larch",3,259.2);check("larch",4,67.5);
 check("moorlight",6,50+9+75);
 check("ivory-dock",7,700);
 check("baytree",1,300);check("baytree",3,39);
 check("firth-freight",1,432*3);
 check("silver-may",3,148);
 check("copper-film",2,179);
 check("quarry",2,9*4.5+13.8*5);
 check("bramble",3,3);
 check("prism-field",3,9.84);
 check("arc-light",2,1.55);
 check("reed-road",2,125);
 check("oakstead",3,11.5);
 check("rockpool",2,18*20);
 check("oriel",3,96*23-720-320);
 check("central-loom",5,240*855*0.04);
 check("ash-row",5,880-660-13.2);
 check("holme-cross",7,110*0.0075*500);
 check("fox-path",6,10);
 check("red-acre",3,7.36);
 const data=preview.filter(q=>q.exhibits);
 const normalised=data.map(q=>q.text.toLowerCase().replace(/[0-9.,]+/g,"#"));
 assert.equal(new Set(normalised).size,data.length);
});
