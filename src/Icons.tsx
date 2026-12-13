const paths = {
  mail: "M2 5h20v14H2z M2 6l10 7 10-7",
  download: "M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  work: "M2 7h20v14H2z M8 7V3h8v4M2 12q10 4 20 0M12 13v3",
  users: "M15 21v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 7M18 15q4 1 4 6",
  trend: "M2 18l7-7 4 4 9-10M15 5h7v7",
  code: "M7 7l-5 5 5 5M17 7l5 5-5 5M15 3 9 21",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  study: "M1 9l11-6 11 6-11 6zM5 12v6q7 5 14 0v-6M23 9v8",
  menu: "M2 5h20M2 12h20M2 19h20",
  down: "M6 9l6 6 6-6",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  db: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0",
  person: "M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 22a9 8 0 0 1 18 0",
};
export type SymbolName = keyof typeof paths;
export function Icon({name}: {name: SymbolName}) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
