import { randomUUID } from 'node:crypto';

// Valida y guarda un mensaje antes de retransmitirlo
export const createRelayService = ({ repository, now = () => new Date() }) => ({
  publish: ({ room, author, body }) => {
    if (!room || !author || !body?.trim()) {
      throw new Error('room, author and body are required');
    }

    return repository.save({
      id: randomUUID(),
      room,
      author,
      body: body.trim(),
      sentAt: now().toISOString(),
    });
  },
  history: (room) => repository.findAll().filter((message) => message.room === room),
});
