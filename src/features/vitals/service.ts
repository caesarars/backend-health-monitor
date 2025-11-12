import { updatesCounter } from "../../lib/metrics";
import { getVitals, mutateVitals, seedVitals } from "./generator";

seedVitals();
setInterval(mutateVitals, 2000); // update sumber setiap 2s

export function snapshot() {
  return getVitals();
}

export function getBatchedVitals() {
  updatesCounter.inc();
  return getVitals();
}

export function caesar() {
  return "CAESAR IS RICH MAN"
}