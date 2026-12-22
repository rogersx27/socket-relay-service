import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { loadConfig } from './config/env.js';
import { createRelayService } from './relay/relayService.js';
import { createRepository } from './shared/createRepository.js';

const config = loadConfig();
const httpServer = createServer((request, response) => response.writeHead(200).end('ok'));
const io = new Server(httpServer);
const relay = createRelayService({ repository: createRepository() });

io.on('connection', (socket) => {
  // Une al cliente a una sala y le entrega el historial
  socket.on('join', (room) => {
    socket.join(room);
    socket.emit('history', relay.history(room));
  });

  // Publica el mensaje y lo retransmite a la sala
  socket.on('message', (payload, reply) => {
    try {
      const message = relay.publish(payload ?? {});
      io.to(message.room).emit('message', message);
      reply?.({ ok: true });
    } catch (error) {
      reply?.({ ok: false, error: error.message });
    }
  });
});

httpServer.listen(config.port);
