import { randomBytes, scryptSync } from "node:crypto";

if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
  throw new Error("Run this helper in an interactive terminal; the password is read without echo.");
}

const input = process.stdin;
const chunks = [];
process.stdout.write("Enter the owner password (minimum 12 characters): ");
input.setRawMode(true);
input.resume();
input.on("data", (chunk) => {
  for (const byte of chunk) {
    if (byte === 3) {
      input.setRawMode(false);
      process.exit(130);
    }
    if (byte === 13 || byte === 10) {
      input.setRawMode(false);
      input.pause();
      const password = Buffer.concat(chunks).toString("utf8");
      if (password.length < 12) {
        console.error("\nPassword must be at least 12 characters.");
        process.exitCode = 1;
        return;
      }
      const salt = randomBytes(16);
      const digest = scryptSync(password, salt, 64);
      process.stdout.write(`\nOWNER_PASSWORD_HASH=scrypt$${salt.toString("hex")}$${digest.toString("hex")}\n`);
      return;
    }
    if (byte === 8 || byte === 127) {
      chunks.pop();
      continue;
    }
    chunks.push(Buffer.from([byte]));
  }
});
