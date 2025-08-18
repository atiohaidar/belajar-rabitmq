const amqp = require("amqplib");

const queue = "todos";

async function consume() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();
  await channel.assertQueue(queue);

  console.log("Worker ready, waiting for todos...");

  channel.consume(queue, (msg) => {
    const todo = msg.content.toString();
    console.log("📌 Todo received:", todo);

    // misalnya langsung tandai selesai
    console.log("✅ Todo selesai diproses:", todo);

    channel.ack(msg); // kasih tahu RabbitMQ kalau selesai
  });
}

consume();
