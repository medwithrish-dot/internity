import Link from "next/link";
import {ArrowUpRight, ChartNoAxesCombined, Shapes, Landmark, ChevronDown, Compass} from "lucide-react";
import {gameUrl} from "@/lib/games";
const labs=[
 {href:'/games/reasoning',label:'Reasoning lab',Icon:Shapes},
 {href:'/games/markets',label:'Trading & quant',Icon:ChartNoAxesCombined},
 {href:'/interviews/questions?topic=Technical',label:'IB interviews',Icon:Landmark},
];
const paths:Record<string,[string,string][]>={
 "Arctic Shores":[["Rule switching",gameUrl('Harbour Dispatcher')],["Day or night",gameUrl("Daybreak")],["Dial timing",gameUrl('Pin Point')],["Balance",gameUrl('Cargo Equilibrium')]],
 "Aon / cut-e":[["Switch routes",gameUrl('Route Composer')],["Grid memory",gameUrl('Bloom Map')],["Digit recall",gameUrl('Code Echo')],["Filtering",gameUrl('Dispatch Filter')]],
 "Cappfinity":[["Numerical reasoning","/practice/library?cat=0"],["Critical reasoning","/practice/library?cat=3"],["Verbal reasoning","/practice/library?cat=2"],["Situational judgement","/practice/library?cat=6"]],
 "SHL":[["Interactive exercises","/games/reasoning"],["Abstract reasoning","/practice/library?cat=4"],["Deductive reasoning","/practice/library?cat=5"],["Checking",gameUrl("Detail Scanner")]],
 "Pymetrics":[["Balloon risk",gameUrl('Air Reserve')],["Selective attention",gameUrl('Signal Dock')],["Recall",gameUrl('Beacon Trail')],["Inhibition",gameUrl('Dispatch Filter')]],
 "Talent Q":[["Numerical and verbal","/games/reasoning"],["Logical patterns","/practice/library?cat=4"],["Attention to detail",gameUrl('Detail Scanner')]],
 "Optiver":[["Trading drills","/games/markets"],["Quantitative reasoning","/practice/library?cat=1"],["Mental arithmetic",gameUrl("Effort Sprint")],["Poker odds",gameUrl("River Call")]],
 "Investment banking":[["IB calculations","/practice/library?cat=7&track=ib"],["Technical interviews","/interviews/questions?topic=Technical"],["Interview studio","/interviews/studio"],["Finance guides","/learn"]]
};
export default function PracticeRoutes(){
 return <div className="route-hub">
  <div className="route-list">{labs.map(({href,label,Icon})=><Link key={href} href={href}><Icon size={18}/>{label}<ArrowUpRight size={14}/></Link>)}</div>
  <details><summary><Compass size={18}/>Practice by provider <ChevronDown size={15}/></summary>
  <div className="route-more"><p>Independent practice by skill. These are original exercises, unaffiliated with the providers listed.</p>
  <div>{Object.entries(paths).map(([name,items])=><section key={name}><h3>{name}</h3>
  {items.map(([text,link])=><Link key={text} href={link}>{text}<ArrowUpRight size={13}/></Link>)}</section>)}</div></div></details>
 </div>
}
