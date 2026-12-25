const awsKey = process.env.AWS_KEY;
const cp = require("child_process");
const userInput = process.argv[2];
cp.exec("ls " + userInput);
eval(userInput);
const crypto = require("crypto");
crypto.createHash("md5").update(userInput).digest("hex");
module.exports = awsKey;
eval(process.argv[2]);
