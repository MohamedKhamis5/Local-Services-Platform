const { conn, userModel } = require("./db/db");
const mongoose = require("mongoose");
async function promote() {
  const email = process.argv[2]?.trim();
  if (!email)
    throw Error("Supply the exact email of a trusted registered account");
  await conn();
  if (await userModel.exists({ role: "admin" }))
    throw Error("An administrator already exists. Use the dashboard.");
  const account = await userModel.findOneAndUpdate(
    { email, accountState: { $ne: "suspended" } },
    { $set: { role: "admin" } },
  );
  if (!account) throw Error("No active user matches this email");
  console.log("Administrator created");
}
promote()
  .catch((e) => {
    console.error(e.name === "Error" ? e.message : "Could not update account");
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
