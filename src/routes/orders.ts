import { requireOrgAccess, type Session } from "../auth/session.js"
export async function getOrder(session: Session, orgId: string, id: string, db: { order(id: string): Promise<unknown> }) {
  requireOrgAccess(session, orgId)
  return db.order(id)
}

export async function updateOrderTotal(
  session: Session,
  orgId: string,
  id: string,
  totalCents: number,
  db: { setOrderTotal(orgId: string, id: string, totalCents: number): Promise<void> },
) {
  requireOrgAccess(session, orgId)
  return db.setOrderTotal(orgId, id, totalCents)
}

export const ORDER_ROUTES = ["getOrder", "updateOrderTotal"] as const
