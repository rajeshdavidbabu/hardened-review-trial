export type Session = { userId: string; orgId: string }
export function requireOrgAccess(session: Session, orgId: string): void {
  if (session.orgId !== orgId) throw new Error("forbidden")
}
