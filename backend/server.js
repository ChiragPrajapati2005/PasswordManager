const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require("express")
const { MongoClient } = require("mongodb")
const dotenv = require("dotenv")
const cors = require("cors")

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const client = new MongoClient(process.env.MONGO_URI);
const dbname = "passop";
const port = process.env.PORT;

// GET
console.log(process.env.MONGO_URI);
console.log(process.env.MONGO_URI.length);
app.get("/", async (req, res) => {
  try {
    const db = client.db(dbname);
    const collection = db.collection('passwords');
    const data = await collection.find({}).toArray();
    res.json(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST

app.post("/", async (req, res) => {
  try {
    const db = client.db(dbname);
    const collection = db.collection('passwords');
    const result = await collection.insertOne(req.body);
    res.send({ success: true, result });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// DELETE

app.delete("/", async (req, res) => {
  try {
    const { id } = req.body;
    const db = client.db(dbname);
    const collection = db.collection('passwords');

    const result = await collection.deleteOne({ id });

    res.send({ success: true, result });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// START SERVER

const startServer = async () => {
  try {
    await client.connect();
    console.log("MongoDB connected");

    app.listen(port, () => {
      console.log("Server running on http://localhost:" + port);
    });

  }  catch (err) {
  console.error("FULL ERROR:");
  console.error(err);
  console.error(err.stack);
}
};

startServer();
