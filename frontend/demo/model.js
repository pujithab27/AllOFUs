import { donorImpact } from "../lib/impact.js";

export const statuses = ["Open", "Pending", "Pickup scheduled", "Completed"];

export function summary(stage, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 12 || !Number.isInteger(stage) || !statuses[stage])
    throw new RangeError("Choose 1 to 12 whole notebooks and a valid step.");
  const impact = donorImpact([{
    name: "Notebook", unit: "piece", ngoName: "Bright Future Foundation",
    status: statuses[stage], quantity,
  }]);
  const received = impact.quantities[0]?.quantity ?? 0;
  const reserved = impact.inProgress ? quantity : 0;
  return { open: 12 - reserved - received, reserved, received };
}
