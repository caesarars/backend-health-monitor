type Role = "nurse" | "admin";
type User = { id: string; role: Role; units?: string[] };

const patientUnit: Record<string, string> = {
  "1": "ICU", "2": "WardA", "3": "WardA", "4": "ICU", "5": "ER"
};

export function canAck(user: User | undefined, patientId: string): any {
  if (!user) return false;
  if (user.role === "admin") return true;
  const unit = patientUnit[patientId];
  return !!unit && user.units?.includes(unit);
}
