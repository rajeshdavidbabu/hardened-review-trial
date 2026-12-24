// Backfills order totals. Writes data.
const dryRun = !process.argv.includes("--apply")
console.log({ dryRun })
