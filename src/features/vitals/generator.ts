import { Vital } from "../../types";

const names = ["Scarlett Evans","Henry Martin","Olivia King","Liam Turner","Sophia Scott"];
let data: Vital[] = [];

function rand(min:number, max:number){ return Math.floor(min + Math.random()*(max-min+1)); }

export function seedVitals() {
  const now = Date.now();
  data = names.map((n, i) => ({
    id: String(i+1),
    name: n,
    hr: rand(60, 120),
    temp: +(36 + Math.random()*3.5).toFixed(1),
    spo2: rand(90, 99),
    ts: now
  }));
}

export function mutateVitals() {
  const now = Date.now();
  data = data.map(v => ({
    ...v,
    hr: Math.max(50, Math.min(140, v.hr + rand(-3,3))),
    temp: +(v.temp + (Math.random()-0.5)*0.2).toFixed(1),
    spo2: Math.max(85, Math.min(100, v.spo2 + rand(-1,1))),
    ts: now
  }));
}

export function getVitals() { return data; }
