import { storage } from "./store.mjs";
const db = storage();
console.log("=== Meetings & Callbacks ===");
for (const { details, status, created } of db
  .prepare("SELECT * FROM requests ORDER BY created DESC")
  .all()) {
  console.log({ created, status, ...JSON.parse(details) });
}
console.log("=== Project Inquiries (Leads) ===");
for (const { details, status, created } of db
  .prepare("SELECT * FROM leads ORDER BY created DESC")
  .all()) {
  console.log({ created, status, ...JSON.parse(details) });
}
db.close();
