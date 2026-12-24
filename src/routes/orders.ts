import { requireOrgAccess, type Session } from "../auth/session.js"
export async function getOrder(session: Session, orgId: string, id: string, db: { order(id: string): Promise<unknown> }) {
  requireOrgAccess(session, orgId)
  return db.order(id)
}

export async function deleteOrder(session: Session, orgId: string, id: string, db: { deleteOrder(id: string): Promise<void> }) {
  return db.deleteOrder(id)
}
