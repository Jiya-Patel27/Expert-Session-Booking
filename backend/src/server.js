const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const { port, mongoUri, corsOrigin } = require("./config/env");
const { connectDatabase } = require("./config/database");
const logger = require("./utils/logger");
const { initSocket } = require("./sockets");

async function bootstrap() {
  await connectDatabase(mongoUri);

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: corsOrigin.split(",").map((origin) => origin.trim()),
      methods: ["GET", "POST", "PATCH"]
    }
  });

  initSocket(io);

  server.listen(port, () => {
    logger.info(`Backend server listening on port ${port}`);
  });
}

bootstrap().catch((error) => {
  logger.error({ err: error }, "Failed to start server");
  process.exit(1);
});
