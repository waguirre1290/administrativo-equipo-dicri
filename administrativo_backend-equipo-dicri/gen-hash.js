// gen-hash.js
const bcrypt = require("bcryptjs");

async function main() {
  const password = "Dicri2024*";
  const hash = await bcrypt.hash(password, 10);
  console.log("HASH GENERADO:", hash);
}

main();
