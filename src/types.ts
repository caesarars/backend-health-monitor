export type Vital = {
  id: string;
  name: string;
  hr: number;    // bpm
  temp: number;  // °C
  spo2: number;  // %
  ts: number;    // epoch ms
};
