import { test } from "node:test";
import assert from "node:assert/strict";
import { examples,makeCards,makeProduct,makeSignals,signalMark } from "../app/games/markets/trader/rounds.ts";

let seed=3897;
function draw(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  return seed/4294967296;
}
test("Both example products are underestimates when rounded and end in eight",()=>{
  assert.deepEqual(examples.map(factors=>{const {exact,estimate,last}=makeProduct(factors,draw);return [exact,estimate,last]}),[[402408,392000,8],[216648,210000,8]]);
});
test("Each shortcut eliminates a separate distractor over 5,000 products",()=>{
 let above=0;
 for(let run=0;run<500;run++){
  const set=makeCards("estimate",true,draw);
  assert.equal(new Set(set.map(q=>q.prompt)).size,10);
  for(const item of set){
    const [a,b,c]=item.prompt.split(" × ").map(Number);
    const product=a*b*c;
    const r=x=>Math.round(x/10)*10;
    const lower=Math.floor(a/10)*Math.floor(b/10)*Math.floor(c/10)*1000;
    const upper=Math.ceil(a/10)*Math.ceil(b/10)*Math.ceil(c/10)*1000;
    const est=r(a)*r(b)*r(c);
    assert.equal(item.answer,product.toLocaleString("en-GB"));
    const side=Math.sign(product-est);
    assert.equal(Math.sign(a*b-r(a)*r(b)),side);
    assert.equal(Math.sign(c-r(c)),side);
    if(side>0)above++;
    const options=item.choices.map(s=>Number(s.replaceAll(",","")));
    assert.equal(new Set(options).size,4);
    const checks=options.map(n=>[n>lower&&n<upper,Math.sign(n-est)===side,n%10===product%10].map(Number).join("")).sort();
    assert.deepEqual(checks,["011","101","110","111"],item.prompt);
  }
 }
 assert.ok(above>1500&&above<3500);
});
test("Only one code matches and all recall orders preserve zeros and repetitions",()=>{
 for(const q of makeCards("codes",true,draw)){
   assert.equal(new Set(q.choices).size,4);
   assert.equal(q.answer,q.code);
   assert.ok(q.choices.includes(q.code));
 }
 for(const [i,q] of makeCards("digits",true,draw).entries()){
   assert.equal(q.stream.length,4+i%4);
   assert.equal(q.answer,i<4?q.stream:i<8?[...q.stream].reverse().join(""):[...q.stream].sort().join(""));
 }
});
test("Timed jobs remain reachable and each track closes before its next job opens",()=>{
 for(const batch of [false,true])for(let i=0;i<500;i++){
  const previous=new Map();
  const jobs=makeSignals(batch,draw);
  for(const job of jobs){
   assert.ok(job.start>(previous.get(job.lane)??-1)&&job.lower>job.start);
   assert.ok(job.upper<=job.start+job.duration);
   assert.ok(job.upper-job.lower>=700);
   assert.equal(signalMark(job,job.lower-1),0);
   assert.equal(signalMark(job,job.upper+1),0);
   assert.equal(signalMark(job,job.lower),100);
   assert.equal(signalMark(job,job.upper),100);
   previous.set(job.lane,job.upper);
  }
 }
})
