import type { Vital } from "../../types";

export type Status = "stable" | "warning" | "critical";

export function classify(v: Vital): Status {
    const critical = v.hr > 120 || v.temp >= 39 || v.spo2 < 92;
    const warning  = v.hr > 100 || (v.temp >= 38 && v.temp < 39) || (v.spo2 >= 92 && v.spo2 < 95);
    return critical ? "critical" : warning ? "warning" : "stable";
}  