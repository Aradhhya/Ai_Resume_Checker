const mongoose = require("mongoose");
const env = require("./env");
const dns = require("dns");

mongoose.set("strictQuery", true);

async function connectDB() {
  console.log("Mongo URI:", env.mongoUri);

  let conn;
  try {
    conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10_000,
    });
  } catch (err) {
    if (
      err.message.includes("querySrv") ||
      err.message.includes("ECONNREFUSED") ||
      err.message.includes("ENOTFOUND")
    ) {
      console.warn(
        "DNS resolution failed for MongoDB SRV. Retrying with public DNS servers (8.8.8.8, 1.1.1.1)..."
      );
      try {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        conn = await mongoose.connect(env.mongoUri, {
          serverSelectionTimeoutMS: 10_000,
        });
      } catch (retryErr) {
        throw new Error(
          `Failed to connect to MongoDB even after DNS fallback: ${retryErr.message}`
        );
      }
    } else {
      throw err;
    }
  }

  console.log(
    `MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
  );

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });
}

module.exports = { connectDB };

