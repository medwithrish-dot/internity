import assert from "node:assert/strict";
import test from "node:test";
import { careers } from "../lib/careerPaths.ts";
import { engineeringFinals } from "../lib/engineeringFinals.ts";
import { calc, fmt, randomFor } from "../lib/mockItemsCore.ts";

const roles = careers.filter(c=>c.role==="engineering").map(c=>c.id);
test("each engineering route has four specialist finals and at least twelve distinct problems",()=>{
  const specialists = new Set();
  for(const id of roles){
    const items = engineeringFinals(id, randomFor(id,1));
    assert.ok(items.length >= 12,id);
    assert.equal(new Set(items.map(x=>x[0])).size,items.length);
    for(const [skill] of items.slice(0,4)) {
      assert.ok(!specialists.has(skill),skill);
      specialists.add(skill);
    }
    assert.deepEqual(items,engineeringFinals(id, randomFor(id,1)));
  }
  assert.equal(specialists.size,64);
  assert.deepEqual(engineeringFinals("law", randomFor("law",1)),[]);
});

test("each parameter gives a new question and answer, with three distinct usable distractors",()=>{
  const prompts = new Set(), seen = new Set();
  for(let k=5;k<=20;k++){
    for(const id of roles) {
      const items=engineeringFinals(id,()=>k).slice(0,4);
      for(const item of items){
        const [skill,prompt,value,working,others]=item;
        assert.ok(!prompts.has(prompt),prompt);
        prompts.add(prompt);
        assert.ok(!seen.has(skill+fmt(value)),skill);
        seen.add(skill+fmt(value));
        assert.match(prompt,/\?/);
        assert.ok(working.length>70,working);
        assert.doesNotMatch(prompt+working,/NaN|undefined|Infinity|\d+\.\d{8}|[;:]/);
        assert.ok([value,...others].every(x=>Number.isFinite(x)&&x>=0));
        const q=calc(randomFor(skill,k),item);
        assert.equal(new Set(q.choices).size,4,skill);
        assert.deepEqual(q.choices,[value,...others].map(fmt),skill);
        assert.ok(q.explanation.endsWith(" = "+q.choices[q.answer]+"."));
      }
    }
  }
});

// Check the answers against conservation laws, constraints and independent
// simulations. Do this at every supported value, including transitions in
// the bottleneck and rounding problems.
test("engineering finals satisfy their physical models for every parameter",()=>{
  for(let k=5;k<=20;k++){
    const values=new Map(roles.flatMap(id=>engineeringFinals(id,()=>k).slice(0,4).map(([skill,,v])=>[skill,v])));
    const check = (skill,fn)=>{
      const v=values.get(skill);
      const difference=fn(v);
      assert.ok(Math.abs(difference)<1e-7,skill+" at "+k+" differs by "+difference);
      values.delete(skill);
    };
    check("Flywheel coupling",v=>v+1.5*k*20**2-k*30**2);
    check("Two-stage suspension",v=>v*1000-(4*k*2+8*(4*k+28*k)/2));
    check("Brake duty cycle",v=>v/(1/4-1/40)-.35*k*(50**2-10**2));
    check("Pump operating point",v=>v*.8/(10*k)-(3*k*k+8-k*k));
    check("Braking with a delay",v=>v-k-3*k-2*3*k/3);
    check("Axle load transfer",v=>1.5*v-(5*k-v)-k);
    check("Differential cornering",v=>(v-k)*Math.PI*.5-Math.PI/2);
    check("Regenerative power limit",v=>{
      for(let t=.5;t<2*k;t++) v-=Math.min(30,.75*80*(1-t/(2*k)));
      return v;
    });
    check("Storm storage",v=>{
      for(let t=.5;t<180;t++) v-=Math.max(0,4*k*Math.min(t/60,(180-t)/120)-k);
      return v;
    });
    check("Earthworks balance",v=>(v+125*k*.88)*.8-120*k);
    check("Gate hinge moment",v=>v*2.5-10*k*3**3/3);
    check("Layer settlement",v=>10+(v-2*k)*3.5/k-17);
    check("Moving axle pair",v=>{
      let max=0;
      for(let x=3;x<=12;x+=.25){
        const left=k*(12-(x-3)+2*(12-x))/12;
        max=Math.max(max,left*x-3*k);
      }
      return v-max;
    });
    check("Restrained expansion",v=>.4+2000*v/200000-2000*12e-6*10*k);
    check("Composite neutral axis",v=>3*k*(v-2)-36*(8-v));
    check("Asymmetric tie rods",v=>v*.8+.75*v*.6-7*k);
    check("Loaded bridge",v=> (6*k-(4*k-4*v/3))/2-(4*k-4*v/3)/4-v);
    check("Feeder voltage drop",v=>Math.sqrt(v/2)*10*k-v-8*k*k);
    check("Reactive compensation",v=>4*k/Math.hypot(4*k,4*k-v)-.8);
    check("Current ripple",v=>6*v*v-2*(9*k*k+3*k*k)/4);
    check("Sampling a pulse train",v=>(v/4+3*k)/2-v);
    check("Charge sharing",v=>v+.5*3*k*6**2-.5*k*(144+18));
    check("Quantiser boundaries",v=>Math.floor((3*v+2)/8)===3*k+1&&Math.floor((3*v+5)/8)===3*k+2?0:1);
    check("Amplifier clipping",v=>v*3-(1.5*k+4.5*k+6*k));
    check("Voter diagnosis",v=>v*(3*(100-k)+k)-100*k);
    check("Pipeline stalls",v=>v-(2+5*4*k+6*(k-1)+3));
    check("Bounded retransmission",v=>v-(.8*k+.16*(2*k+5)+.04*(3*k+10)));
    check("Parallel test completion",v=>v-(.36+.24*4+.24*4+.16*3)*k);
    check("Differential drive",v=>v**2-2*(2.5*k*4)**2);
    check("Two-link reach",v=>v-Math.hypot(3*k-2.5*k,Math.sqrt(3)*2.5*k));
    check("Motion profile",v=>.5*k+(v-3)*k+k-(3*k+10));
    check("Feedback with bias",v=>{
      let x=0;
      for(let i=0;i<4;i++) x+=(8*k-(x+k))/2;
      return 8*k-x-v;
    });
    check("Recycle and purge",v=>v+.25*.6*(v/.4)-7*k);
    check("Crystal yield",v=>v+.2*(80*k-v)-30*k);
    check("Two mixing tanks",v=>{
      let a=120*k,b=0;
      for(let i=0;i<2;i++){
        b+=a/2;
        a=a/2+b/4;
        b*=.75;
      }
      return v-a;
    });
    check("Heat exchanger bypass",v=>(5*k-v)*4*60-120*k-5*k*4*30);
    check("Stream mixing",v=>(12*k+18*v)*.75/(4*k+v)-6);
    check("Transport break-even",v=>Math.floor((8*k*k+3*k)/(5*4*k-11*k-k))+1-v);
    check("Settling tank split",v=>v/1000*(10*k-18*k/(30+k))+18*k-20*k);
    check("Rooftop water storage",v=>v+(3000*k-2000*k+1200*k)+2000*k-(1000*k+3600*k));
    check("Storage dispatch",v=>2*k+1+5*k*.8-k*v/(60*.9)-k);
    check("Heat pump sizing",v=>k*v-3*k-2-14*k*1.5);
    check("Wind speed distribution",v=>v-(6+8*1.5**3+10*Math.min(8,4))*k);
    check("Variable hydraulic head",v=>{
      for(let h=10.5;h<30;h++) v-=50*k*1e4*h*(h>20?.9:.6)/1e6;
      return v;
    });
    check("Background correction",v=>v-k-16*k*(1/4)**1.5);
    check("Overlapping decay curves",v=>v-4*k*2**-4-8*k*2**-2);
    check("Counting uncertainty",v=>v-Math.hypot(3*k,2*k/2));
    check("Residual heating",v=>v-20-[8,4,2,1].reduce((sum,p)=>sum+(p-1)*k/2,0));
    check("Porous composite",v=>.6*v/2+.4*v-.9*100*k);
    check("Bonded load sharing",v=>60*2*v+90*v-7000*k);
    check("Mixed fatigue cycles",v=>(3000*k+60*v)/(12000*k)+20*v/(2000*k)-1);
    check("Two-phase balance",v=>v+.2*(100*k-v/.8)-35*k);
    check("Rework bottleneck",v=>v+.2*v-11*k);
    check("Cutting allowance",v=>Math.ceil((k*k+1)/Math.floor((103*k+9-8)/103))-v);
    check("Inspection escapes",v=>v*(k+(100-k)*9.5**2)-100*k);
    check("Batch handover",v=>{
      let finish=0;
      for(let i=1;i<=5;i++) finish=Math.max(4*k*i,finish+10)+3*k;
      return finish-v;
    });
    check("Minimum drag speed",v=>4*(v/k)**2-64*(k/v)**2);
    check("Centre of mass shift",v=>(20*k-5*k+3*v)/(9*k)-2.2);
    check("Crosswind survey",v=>v/60-12*k/(40+10)-12*k/(40-10));
    check("Tunnel similarity",v=>v*(2*2**2/16)-k);
    check("Freshwater draft",v=>v+10*k*1.8-10*k*2*1.025);
    check("Propeller slip",v=>v+600-(300*k/3)*10*1.5*.8);
    check("Free surface correction",v=>v/1000-(6*64-2*6*8)/(12*100*k));
    check("Ballast transfer",v=>k/10-.02*v/6-.02*v/10);
    assert.equal(values.size,0);
  }
});
