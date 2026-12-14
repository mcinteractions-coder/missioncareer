// Shared by administrative actions and Caller Rewards; never exposed to client code.
export function checkAdminPin(pin: string) {
  const expected = process.env["ADMIN_PIN"];
  if (!expected || !pin || pin !== expected) throw new Error("Unauthorized");
}
