import { spawn } from "node:child_process";
import path from "node:path";

function withConnectTimeout(connectionString) {
  const url = new URL(connectionString);
  if (!url.searchParams.has("connect_timeout")) {
    url.searchParams.set("connect_timeout", "60");
  }
  return url.toString();
}

if (process.env.DATABASE_URL) {
  process.env.DATABASE_URL = withConnectTimeout(process.env.DATABASE_URL);
}

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      stdio: "inherit",
      env: process.env,
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${args.join(" ")} exited with ${code}`));
    });
  });
}

const prismaCli = path.join("node_modules", "prisma", "build", "index.js");

await run([
  prismaCli,
  "migrate",
  "deploy",
  "--config",
  "prisma7.config.ts",
]);
await run(["dist/prisma/seed.js"]);
await run(["dist/main.js"]);
