import client from "prom-client";
export const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });

export const updatesCounter = new client.Counter({
  name: "vitals_updates_total",
  help: "Total batched vitals pushed to clients"
});
registry.registerMetric(updatesCounter);
