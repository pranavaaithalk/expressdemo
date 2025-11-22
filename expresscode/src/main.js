const express = require("express");
const cache = require("./caching.js");
const axios = require("axios");
const app = express();
const PORT = 3000;

app.get("/empinfo", (req, res) => {
    const cachekey = "empdata";
    const cachedData = cache.get(cachekey);
    if (cachedData) {
        console.log("Serving from cache");
        return res.json(cachedData);
    }
    console.log("Fetching fresh data");
    const empdata = {
        name: "John Doe",
        age: 30,
        position: "Software Engineer"
    };
    cache.set(cachekey, empdata);
    res.json(empdata);
});

app.get("/comments", async (req, res) => {
    const cachekey = "commentsdata";
    const cachedData = cache.get(cachekey);
    if (cachedData) {
        console.log("Serving comments from cache");
        return res.json(cachedData);
    }
    console.log("Fetching fresh comments data");
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/comments");
        const commentsData = response.data;
        cache.set(cachekey, commentsData);
        res.json(commentsData);
    } catch (error) {
        res.status(500).json({ error: "Error fetching comments data" });
    }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});