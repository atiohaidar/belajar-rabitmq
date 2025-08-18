# belajar-rabitmq
dari ChatGPT
Coba Jalankan

Kalau belum punya, bisa pakai Docker:

docker run -it --rm --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management



Jalankan worker:

node consumer.js


Jalankan API producer:

node producer.js


Kirim todo baru:

curl -X POST http://localhost:3000/todo -H "Content-Type: application/json" -d '{"todo":"Belajar RabbitMQ"}'


Di console consumer.js, akan muncul:

📌 Todo received: Belajar RabbitMQ
✅ Todo selesai diproses: Belajar RabbitMQ


kalo masih error: 
`npm install`
