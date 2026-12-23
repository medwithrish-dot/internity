// All illustrations are drawn from the same pieces used on the boards.
export function polygon(sides, irregular=false) {
  const points = Array.from({length:sides},(_,i)=>{
    const a=2*Math.PI*i/sides-Math.PI/2+(sides===4?Math.PI/4:0);
    const r=irregular && i===0 ? 23 : 43;
    return [50+Math.cos(a)*r*(irregular?1.1:1),50+Math.sin(a)*r*(irregular?.78:1)+(sides===3?9:0)].join(',');
  });
  return '<polygon fill="currentColor" points="'+points.join(' ')+'"/>';
}
const arrowPath='<path fill="currentColor" d="M-30-9h26v-16q0-8 7-4l31 24q5 5 0 10L3 29q-7 4-7-4V9h-26q-4 0-4-4V-5q0-4 4-4"/>';
export function signalIcon(direction) {
 return '<svg aria-hidden="true" viewBox="0 0 80 80"><g transform="translate(40 40) scale('+(direction===0?-1:1)+' 1)">'+arrowPath+'</g></svg>';
}
export function parcel(shape,fill) {
 return '<i class="sample-shape '+shape+' '+fill+'"></i>';
}
export function picture(id) {
 const tile=(x,y,s,a,content,main=false)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
 <rect x="-37" y="-31" width="74" height="74" rx="17" fill="currentColor" opacity=".35"/>
 <rect x="-37" y="-37" width="74" height="74" rx="17" fill="${main?'currentColor':'white'}"/>
 <g ${main?'color="white"':''}>${content}</g></g>`;
 const disc='<circle r="21" fill="currentColor"/>';
 const bloom=Array.from({length:5},(_,i)=>`<ellipse transform="rotate(${i*72})" cy="-12" rx="11" ry="14" fill="currentColor"/>`).join('')+'<circle r="8" fill="#ffbd3c"/>';
 const torch='<path d="M-6-10L-21-29H21L6-10Z" fill="#ffd255"/><rect x="-7" y="-10" width="14" height="36" rx="4" fill="currentColor"/><path d="M-13-13H13L8 0H-8Z" fill="currentColor"/><path stroke="white" opacity=".6" d="M-4 2v17"/>';
 const token=(side)=>`<g transform="scale(${side*.78} .78)">${arrowPath}</g>`;
 const grid=(mode)=>Array.from({length:12},(_,i)=>{
   let j=[8,5,6,2,11].indexOf(i);
   return tile(100+i%4*40,39+Math.floor(i/4)*40,.47,0,j<0?'':mode==='trail'?`<text y="16" text-anchor="middle" font-size="43" font-weight="800" fill="currentColor">${j+1}</text>`:bloom,mode==='trail'&&j>=0);
 }).join('');
 const drawings={
  signal:()=>[-1,1,-1,-1,1].map((n,i)=>tile(38+61*i,i===2?65:83,i===2?.94:.72,[ -8,-5,0,5,8][i],token(n),i===2)).join(''),
  filter:()=>tile(85,86,.8,-13,disc)+tile(235,86,.8,13,'<rect x="-19" y="-19" width="38" height="38" rx="6" fill="currentColor"/>')+tile(160,70,1.21,0,'<path fill="currentColor" d="M0-25L26 21H-26Z"/><path stroke="white" stroke-width="5" d="M-27 15l14 13M-22-1l26 26M-15-14l39 39M-6-25L27 8"/>'),
  switch:()=>tile(117,66,1.1,-9,'<g transform="translate(-30 -30) scale(.6)">'+polygon(5)+'</g>')+tile(204,91,1.08,9,'<g transform="translate(-32 -32) scale(.64)">'+polygon(6,true)+'</g>',true),
  trail:()=>grid('trail'),positions:()=>grid('positions'),
  rotation:()=>tile(88,84,.9,-12,torch)+tile(232,84,.9,78,torch)+tile(160,71,1.13,45,torch),
  forecast:()=>tile(116,69,1.18,-9,'<circle r="16" fill="#ffb235"/>'+Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" stroke="#ffb235" stroke-width="4" stroke-linecap="round" d="M0-22v-5"/>`).join(''))+tile(205,83,1.18,9,'<path fill="#29366b" d="M0-24A24 24 0 1 0 24 0A23 23 0 0 1 0-24"/>'),
  balloon:()=>[-1,1,0].map((n,i)=>`<g transform="translate(${160+n*59} ${n?74:55}) rotate(${n*21}) scale(${n?.85:1.13})"><path fill="none" stroke="currentColor" stroke-width="2" d="M0 39C24 66-20 60 0 98"/><path d="M0 39C-39 29-46-36 0-36S39 29 0 39L6 45H-6Z" fill="${['#ff905f','#375aea','#088275'][i]}"/><path d="M-20-9q2-11 12-14" fill="none" stroke="white" stroke-width="7" stroke-linecap="round" opacity=".75"/></g>`).join(''),
  poker:()=>['♠','♥'].map((s,i)=>`<g transform="translate(${130+i*60} 80) rotate(${i?13:-13})"><rect x="-36" y="-51" width="76" height="106" rx="8" fill="currentColor" opacity=".24"/><rect x="-38" y="-54" width="76" height="106" rx="8" fill="white"/><g fill="${i?'#e44155':'#19274d'}"><text x="-30" y="-30" font-weight="800" font-size="22">A</text><text text-anchor="middle" y="22" font-family="Georgia" font-size="62">${s}</text></g></g>`).join(''),
  safe:()=>`<g transform="translate(160 78)"><circle cy="6" r="60" fill="currentColor" opacity=".4"/><circle r="60" fill="white"/><circle r="51" fill="#192958"/>${Array.from({length:32},(_,i)=>`<path d="M0 -42v7" stroke="${i>=3&&i<9?'#6bf5c7':'#c6d0ff'}" stroke-width="${i>=3&&i<9?5:2}" transform="rotate(${i*11.25})"/>`).join('')}<circle r="26" fill="currentColor"/><path stroke="white" stroke-width="6" stroke-linecap="round" d="M0 0L25-18"/><circle r="9" fill="white"/></g>`
 };
 return `<svg class="game-picture" aria-hidden="true" viewBox="0 0 320 160" width="320" height="160"><g fill="currentColor" opacity=".6"><path d="M55 26l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm206 84 3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><circle cx="266" cy="34" r="3"/><circle cx="49" cy="121" r="3"/></g>${drawings[id]()}</svg>`;
}
