"use client";

import { useEffect, useRef, useState } from "react";
import { ChartPie, Shapes, FileText, ArrowRight, RotateCcw } from "lucide-react";
import { budgets, matrices, matrixOptions, reports, verdicts, type Tile } from "./rounds";

const subjects = [
  { label: "Budget split", type: "Numerical", icon: ChartPie },
  { label: "Missing tile", type: "Abstract", icon: Shapes },
  { label: "Evidence desk", type: "Verbal", icon: FileText },
];
const letters = "ABCD";
const fresh = () => ({ shares: [33, 33], choice: -1, evidence: -1 });
type Draft = ReturnType<typeof fresh>;
type Task = {
  index: number;
  draft: Draft;
  change: (draft: Draft) => void;
  locked: boolean;
};
const gbp = (n: number) => "£" + n.toLocaleString("en-GB");

function Budget({ index, draft, change, locked }: Task) {
  const { categories, budget, brief } = budgets[index];
  const [a, b] = draft.shares;
  const parts = [a, b, 100 - a - b];
  const gradient = `conic-gradient(#3056e9 ${a}%, #158573 ${a}% ${a+b}%, #fda654 ${a+b}% 100%)`;
  function move(i: number, value: number) {
    const shares = [...draft.shares];
    shares[i] = Math.min(100 - shares[1 - i], Math.max(0, value));
    change({ ...draft, shares });
  }
  return <>
    <p className="rs-brief">{brief}</p>
    <div className="rs-budget">
      <div className="rs-pie" style={{background: gradient}}>
        <div><small>Total budget</small><strong>{gbp(budget)}</strong></div>
      </div>
      <div className="rs-fields">
        {categories.map((name, i) => <div key={name} className="rs-field">
          <div className="rs-readout">
            <strong>{name}</strong>
            <span>{gbp(Math.round(budget * parts[i] / 100))}</span>
            <b>{parts[i]}%</b>
          </div>
          {i < 2 && <div className="rs-adjust">
            <button disabled={locked || parts[i] === 0} aria-label={"Decrease " + name} onClick={()=>move(i, parts[i]-1)}>−</button>
            <input type="range" aria-label={name + " percentage"} aria-valuetext={parts[i]+"%"} disabled={locked}
              min={0} max={100} step={1} value={parts[i]} onChange={e=>move(i, +e.target.value)} />
            <button disabled={locked || parts[2]===0} aria-label={"Increase " + name} onClick={()=>move(i, parts[i]+1)}>+</button>
          </div>}
        </div>)}
      </div>
    </div>
    <p className="rs-hint">Adjust the first two shares for 10 points each. The third takes the balance.</p>
  </>;
}

function Glyph({ tile }: { tile: Tile }) {
  const { shape, dots, side } = tile;
  const label = ["Circle","Diamond","Square"][shape]+", "+dots+(dots===1?" dot":" dots")+", marker at "+["top","right","bottom","left"][side];
  return <svg viewBox="0 0 80 80" role="img" aria-label={label}>
    <g fill="#3459de">
      {shape === 0 ? <circle cx="40" cy="40" r="23" /> :
        shape === 1 ? <path d="M40 12 68 40 40 68 12 40Z"/> :
        <rect x="18" y="18" width="44" height="44" rx="4"/>}
    </g>
    {Array.from({length:dots}, (_,i)=><circle key={i} cx={40 + (i - (dots-1)/2)*10} cy="40" r="3.5" fill="white"/>)}
    <rect x="31" y="3" width="18" height="6" rx="3" fill="#c95018" transform={`rotate(${side*90} 40 40)`}/>
  </svg>;
}

function Matrix({ index, draft, locked, change }: Task) {
  const options = matrixOptions(index);
  return <>
    <p className="rs-brief">Choose the missing tile. Track the outline, the white dots and the orange marker.</p>
    <div className="rs-matrix">
      <div className="rs-grid" role="group" aria-label="Pattern in three rows, read left to right">
        {Array.from({length:8}, (_,n)=>
          <div key={n}><Glyph tile={matrices[index].make(Math.floor(n/3),n%3)}/></div>)}
        <div className="rs-hole">{draft.choice<0 ? "?" : <Glyph tile={options[draft.choice]}/>}</div>
      </div>
      <div className="rs-tiles" role="group" aria-label="Possible tiles">
        {options.map((tile,i)=>
          <button key={i} disabled={locked} aria-pressed={draft.choice===i} onClick={()=>change({...draft,choice:i})}>
            <span>{letters[i]}</span><Glyph tile={tile}/>
          </button>)}
      </div>
    </div>
  </>;
}

function Evidence({ index, draft, locked, change }: Task) {
  const story = reports[index];
  return <>
    <p className="rs-brief">Judge the claim and select the line that best supports your answer. Each is worth 10 points.</p>
    <div className="rs-evidence">
      <div className="rs-lines" role="group" aria-label="Select one evidence line">
        {story.lines.map((line,i)=>
          <button key={i} disabled={locked} aria-pressed={draft.evidence===i} onClick={()=>change({...draft,evidence:i})}>
            <span>{letters[i]}</span>{line}
          </button>)}
      </div>
      <div className="rs-claim">
        <strong>Claim</strong><p>{story.claim}</p>
        <div role="group" aria-label="Your judgement">
          {verdicts.map((name,i)=>
            <button key={name} disabled={locked} aria-pressed={draft.choice===i} onClick={()=>change({...draft,choice:i})}>
              <kbd>{["1","0","C"][i]}</kbd>{name}
            </button>)}
        </div>
      </div>
    </div>
    <p className="rs-hint">If the evidence falls short, choose “Cannot tell” and the line closest to the claim.</p>
  </>;
}

function Game({ id, active }: { id: number; active: boolean }) {
  const [marks, setMarks] = useState<number[]>([]);
  const [draft, change] = useState(fresh);
  const [locked, setLocked] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const index = marks.length - Number(locked);
  const points = marks.reduce((sum,n)=>sum+n,0);

  useEffect(()=>{
    if (id!==2 || !active || locked || index>=5) return;
    function choose(event: KeyboardEvent) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const choice = ["1","0","c"].indexOf(event.key.toLowerCase());
      if (choice >= 0) change(d=>({...d,choice}));
    }
    window.addEventListener("keydown", choose);
    return ()=>window.removeEventListener("keydown", choose);
  }, [active,id,index,locked]);

  function advance(replay = false) {
    if (replay) setMarks([]);
    change(fresh());
    setLocked(false);
    requestAnimationFrame(()=>titleRef.current?.focus());
  }

  if (index===5) return <section hidden={!active} className="rs-panel rs-result">
    <span>{subjects[id].label} · Complete</span>
    <h2 ref={titleRef} tabIndex={-1}>{points} / 100</h2>
    <p>{marks.filter(n=>n===20).length} of 5 fully correct</p>
    <ol>{marks.map((mark,i)=><li key={i}>Round {i+1}<b>{mark}/20</b></li>)}</ol>
    <button className="btn" onClick={()=>advance(true)}><RotateCcw size={17} aria-hidden/> Replay game</button>
  </section>;

  const [a,b]=budgets[index].parts;
  const matrix=matrices[index], report=reports[index];
  const task={index,draft,change,locked};
  const title=[budgets[index].title,"Complete the pattern",report.title][id];
  const ready=[draft.shares[0]!==33||draft.shares[1]!==33,draft.choice>=0,draft.choice>=0&&draft.evidence>=0][id];
  const value=[
    10*Number(draft.shares[0]===a)+10*Number(draft.shares[1]===b),
    20*Number(draft.choice===matrix.answer),
    10*Number(draft.choice===report.verdict)+10*Number(draft.evidence===report.evidence),
  ][id];
  const answer=[
    a+"% / "+b+"% / "+(100-a-b)+"%",
    "Tile "+letters[matrix.answer],
    verdicts[report.verdict]+" · Line "+letters[report.evidence],
  ][id];
  const explanation=[budgets[index].why,matrix.why,report.why][id];

  function check() {
    if (!ready || locked) return;
    setMarks([...marks,value]);
    setLocked(true);
    requestAnimationFrame(()=>nextRef.current?.focus());
  }

  return <section hidden={!active} className="rs-panel">
    <div className="rs-status">
      <span>Round {index+1} of 5</span>
      <progress value={marks.length} max="5" aria-label="Completed rounds"/>
      <strong>{points} / 100</strong>
    </div>
    <h2 ref={titleRef} tabIndex={-1}>{title}</h2>
    {id===0?<Budget {...task}/>:id===1?<Matrix {...task}/>:<Evidence {...task}/>}
    <div className="rs-footer">
      <div role="status" aria-live="polite">
        {locked && <>
          <strong>{value}/20 · {answer}</strong>
          <p>{explanation}</p>
        </>}
      </div>
      {locked?
        <button className="btn" ref={nextRef} onClick={()=>advance()}>{index===4?"See score":"Next round"} <ArrowRight size={17} aria-hidden/></button>:
        <button className="btn" disabled={!ready} onClick={check}>Check answer</button>}
    </div>
  </section>;
}

export default function Lab({ drill }: { drill?: string }) {
  const [current,setCurrent] = useState(() =>
    Math.max(0, subjects.findIndex(subject => subject.type.toLowerCase() === drill)),
  );
  return <>
    <div role="group" aria-label="Reasoning games" className="rs-tabs">
      {subjects.map(({label,type,icon:Icon},i)=>
        <button key={label} onClick={()=>setCurrent(i)} aria-pressed={current===i}>
          <Icon size={23} aria-hidden/><span><small>{type}</small>{label}</span>
        </button>)}
    </div>
    {subjects.map(({label},i)=><Game key={label} id={i} active={i===current}/>)}
  </>;
}
