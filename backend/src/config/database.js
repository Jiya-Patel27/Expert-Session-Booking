const mongoose = require("mongoose");
const logger = require("../utils/logger");

async function connectDatabase(mongoUri) {
  await mongoose.connect(mongoUri, {
    autoIndex: true
  });
  logger.info("MongoDB connected");
}

async function disconnectDatabase() {
  await mongoose.connection.close();
  logger.info("MongoDB disconnected");
}

module.exports = {
  connectDatabase,
  disconnectDatabase
};
