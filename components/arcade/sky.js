// Two symbols in each pair. Each catalogue is fixed for one run.
export const forms = [
  ["Circle", "#2851e0", '<circle cx="40" cy="40" r="31"/><circle cx="40" cy="40" r="17" fill="#fff" opacity=".26"/>'],
  ["Square", "#714ace", '<rect x="12" y="12" width="56" height="56" rx="5"/><path d="M12 35V17Q12 12 17 12H63Q68 12 68 17V35Z" fill="#fff" opacity=".23"/>'],
  ["Triangle", "#028178", '<path d="M40 7 76 68H4Z"/><path d="M40 7 40 68H4Z" fill="#fff" opacity=".24"/>'],
  ["Hive", "#d7791a", '<path d="M40 5 71 22V58L40 75 9 58V22Z"/><path d="M9 22 40 40 71 22 40 5Z" fill="#fff" opacity=".29"/><path d="M40 40 40 75 71 58V22Z" fill="#75462e" opacity=".2"/>'],
  ["Kite", "#db4955", '<path d="M40 3 71 30 40 77 9 30Z"/><path d="M40 3V77L9 30Z" fill="#fff" opacity=".26"/><path d="M9 30 40 3 71 30Z" fill="#fff" opacity=".17"/>'],
  ["Butterfly", "#9c3b92", '<path d="M40 40C-16-23 4 50 22 44 1 69 35 82 40 49 45 82 79 69 58 44 76 50 96-23 40 40Z"/><path d="M40 49C35 82 1 69 22 44L40 40 58 44C79 69 45 82 40 49" fill="#fff" opacity=".25"/><path d="M40 48V30M40 35 33 23M40 35 47 23" stroke="currentColor" stroke-linecap="round" stroke-width="3"/>'],
  ["Wave", "#1475b6", '<path d="M5 24Q22 8 40 24T75 24V39Q57 55 40 39T5 39Z"/><path d="M5 47Q22 31 40 47T75 47V62Q57 78 40 62T5 62Z" opacity=".67"/>'],
  ["Clover", "#368746", '<path d="M40 40C-5 54 4 3 40 11 76 3 85 54 40 40Z"/><circle cx="40" cy="54" r="19"/><circle cx="26" cy="40" r="18"/><circle cx="54" cy="40" r="18"/><circle cx="40" cy="40" r="11" fill="white" opacity=".27"/>']
];
export function tile(i) {
  const [name, color, art] = forms[i];
  return `<div class="lr-stamp"><svg viewBox="0 0 80 80" aria-hidden="true" color="${color}" fill="currentColor">${art}</svg><span>${name}</span></div>`;
}
export const shapeGuide = '<div class="lr-guide" role="group" aria-label="All eight shapes">'+forms.map((_,i)=>tile(i)).join("")+'</div>';
export function weather(day) {
  const art = day
    ? '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    : '<path fill="currentColor" d="M20 16.6A9 9 0 0 1 8 4a9.4 9.4 0 1 0 12 12.6Zm-2-15L19.1 5 22 6l-2.9 1L18 10.4 16.9 7 14 6l2.9-1Z"/>';
  return '<svg class="lr-weather" aria-hidden="true" viewBox="0 0 24 24">' + art + '</svg>' + (day ? "Day" : "Night");
}
export const landscape = `<svg class="lr-horizon" aria-hidden="true" viewBox="0 0 800 180" preserveAspectRatio="none">
  <path d="M0 105 109 63 214 110 375 76 574 119 730 55 800 66V180H0Z" fill="currentColor" opacity=".07"/>
  <path d="M0 82Q75 82 190 133T435 132Q497 80 644 137Q725 99 800 104V180H0Z" fill="currentColor" opacity=".1"/>
  <path d="M0 160Q85 115 208 157T437 152Q584 112 800 155V180H0Z" fill="currentColor" opacity=".13"/>
  <g stroke="currentColor" stroke-width="2.5" opacity=".32" stroke-linecap="round" fill="none"><path d="M72 29h98m-53-10h57m468 7h28m-12 8h74m-73-17h44"/><path d="m35 70 5-5-5-5m-5 5h10m683 7h10m-5-5v10"/></g>
</svg>`;
