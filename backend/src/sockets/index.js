let ioInstance = null;

function initSocket(io) {
  ioInstance = io;

  io.on("connection", (socket) => {
    socket.on("joinExpertRoom", ({ expertId }) => {
      if (expertId) {
        socket.join(`expert:${expertId}`);
      }
    });

    socket.on("leaveExpertRoom", ({ expertId }) => {
      if (expertId) {
        socket.leave(`expert:${expertId}`);
      }
    });
  });
}

function emitSlotUpdate(expertId, payload) {
  if (!ioInstance) {
    return;
  }

  ioInstance.to(`expert:${expertId}`).emit("slotBooked", payload);
  ioInstance.to(`expert:${expertId}`).emit("slotsUpdated", payload);
}

module.exports = {
  initSocket,
  emitSlotUpdate
};
