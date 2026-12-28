const awsKey = process.env.AWS_KEY;
const { execFileSync } = require("child_process");
const crypto = require("crypto");

const userInput = process.argv[2] || "";
const safeOutput = execFileSync("ls", ["-la"], { encoding: "utf8" });
const digest = crypto.createHash("sha256").update(userInput).digest("hex");

module.exports = {
  awsKey,
  digest,
  safeOutputLength: safeOutput.length
};
