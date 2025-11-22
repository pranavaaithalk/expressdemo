const nodecache = require("node-cache");

//stdTTL: time to live in seconds
//checkperiod: time in seconds for automatic delete check interval
const cache = new nodecache({ stdTTL: 100, checkperiod: 120 });

module.exports = cache;
