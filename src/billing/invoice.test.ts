import { test, expect } from "vitest"
import { invoiceTotalCents } from "./invoice.js"
test("total", () => expect(invoiceTotalCents([{ qty: 2, unitCents: 150 }])).toBe(300))
