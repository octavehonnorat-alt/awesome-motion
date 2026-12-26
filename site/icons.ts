// Small line drawings on a shared 24px grid.
const paths: Record<string,string> = {
  save:'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z',
  external:'M5 19 19 5M6 5h13v13',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
  shuffle:'M3 6h2q3 0 6 5l2 3q2 4 5 4h3m-3-3 3 3-3 3M3 18h2q1 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',
  right:'M9 5l7 7-7 7', left:'M15 5l-7 7 7 7', close:'M5 5l14 14m0-14L5 19',
  all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  button:'M8 8l13 5-6 2-2 6zM4 4l1 1M9 2v2M2 9h2M14 4l-1 1M4 14l1-1',
  loader:'M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3',
  type:'M4 8V5h16v3M12 5v15M9 20h6',
  object:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  surface:'M2 12l10 5 10-5M2 16.5l10 5 10-5M2 7.5l10-5 10 5-10 5z',
  toggle:'M8 5.5h8a6.5 6.5 0 1 1 0 13H8a6.5 6.5 0 1 1 0-13M11 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  slider:'M2 8h4m6 0h10M2 16h10m6 0h4M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M18 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  card:'M3 5h18v14H3zM3 10h18',
  cursor:'M4 3l16 9-7 1-4 7z',
  reveal:'M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2Z',
  number:'M9 2 6 22M18 2l-3 20M3 8h19M2 16h19',
  feedback:'M3 4h18v13H9l-6 4zM7 9h10M7 12h6',
  field:'M9 3h6m-3 0v18m-3 0h6M8 7H2v10h6M16 7h6v10h-6',
  menu:'M3 6h18M3 12h18M3 18h18',
  github:'M12 2a10 10 0 0 0-3.1 19.5v-2.8c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1.3-1.5-1.3-1.5 1.6-.4 2.2 1.3 2.2 1.3.8 1 2.4.4 2.4.4.2-.8.5-1.1.9-1.3-3-.3-5.3-1.4-5.3-5.2 0-1.2.5-2.1 1.2-2.9-.3-.8-.3-1.9.1-2.9 1.2-.1 2.4.6 3.2 1a11 11 0 0 1 5.8 0c.8-.4 2-1.1 3.2-1 .4 1 .4 2.1.1 2.9.7.8 1.2 1.7 1.2 2.9 0 3.8-2.3 4.9-5.3 5.2.6.4 1 1.2 1 2.1v2.9A10 10 0 0 0 12 2Z',
};
export const icon = (id: string) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="${id==='github' ? 'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='github' ? .6:1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
for (const el of document.querySelectorAll<HTMLElement>('[data-icon]')) el.innerHTML = icon(el.dataset.icon!);
