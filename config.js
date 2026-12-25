const awsKey = process.env.AWS_KEY;
module.exports = awsKey;
const exec = require("child_process").exec; exec("ls " + process.argv[2]);
