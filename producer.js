const express = require("express");
const amqp = require("amqplib");

const app = express();
app.use(express.json());

let channel, connection;
const queue = "todos";

// connect RabbitMQ
async function connectRabbitMQ() {
  connection = await amqp.connect("amqp://localhost");
  channel = await connection.createChannel();
  await channel.assertQueue(queue);
}
connectRabbitMQ();

// endpoint tambah todo
app.post("/todo", async (req, res) => {
  const todo = req.body.todo;
  if (!todo) return res.status(400).send("Todo is required");

  // kirim ke queue
  await channel.sendToQueue(queue, Buffer.from(todo));
  res.send(`Todo "${todo}" dikirim ke queue!`);
});

app.listen(3000, () => {
  console.log("Producer API running on http://localhost:3000");
});
