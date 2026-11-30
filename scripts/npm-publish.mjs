import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const packageDirectories = ["packages/cli"];
const args = process.argv.slice(2);
const shouldPublish = args.includes("--publish");
const confirmed = args.includes("--confirm-npm-publish");
const skipGitChecks = args.includes("--no-git-checks");
const envPaths = [join(root, ".npm.env"), join(root, ".env")];

function loadEnv(path) {
  if (!existsSync(path)) return {};
  const values = {};
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
    if (!match) continue;
    values[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
  }
  return values;
}

const localEnv = envPaths.map(loadEnv).reduce((merged, values) => ({ ...merged, ...values }), {});
const registry = localEnv.NPM_REGISTRY || process.env.NPM_REGISTRY || "https://registry.npmjs.org/";
const token = localEnv.NPM_TOKEN || process.env.NPM_TOKEN;
const otp = localEnv.NPM_OTP || process.env.NPM_OTP;

if (shouldPublish && !confirmed) {
  console.error("Refusing to publish: pass --publish --confirm-npm-publish explicitly.");
  process.exit(1);
}
if (shouldPublish && !token) {
  console.error("NPM_TOKEN was not found in .npm.env, .env, or the environment.");
  process.exit(1);
}

const executable = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const publishArgs = [
  "publish",
  "--access",
  "public",
  ...(skipGitChecks ? ["--no-git-checks"] : []),
  ...(shouldPublish ? (otp ? [`--otp=${otp}`] : []) : ["--dry-run"])
];
let tempConfig;
try {
  const childEnv = { ...process.env, NPM_CONFIG_REGISTRY: registry };
  if (shouldPublish) {
    tempConfig = mkdtempSync(join(tmpdir(), "squidui-npm-"));
    const configPath = join(tempConfig, "npmrc");
    const host = new URL(registry).host;
    writeFileSync(configPath, `registry=${registry}\n//${host}/:_authToken=${token}\n`, { mode: 0o600 });
    childEnv.NPM_CONFIG_USERCONFIG = configPath;
  }

  for (const directory of packageDirectories) {
    const result = process.platform === "win32"
      ? spawnSync(process.env.ComSpec || "cmd.exe", ["/d", "/s", "/c", [executable, ...publishArgs].join(" ")], {
        cwd: join(root, directory),
        env: childEnv,
        stdio: "inherit",
        shell: false
      })
      : spawnSync(executable, publishArgs, {
      cwd: join(root, directory),
      env: childEnv,
      stdio: "inherit",
      shell: false
    });
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
  console.log(shouldPublish ? "npm publish completed for all packages" : "npm dry-run completed for all packages");
} finally {
  if (tempConfig) rmSync(tempConfig, { recursive: true, force: true });
}
