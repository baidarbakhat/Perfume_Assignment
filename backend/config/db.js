const mongoose = require("mongoose");

const normalizeMongoUri = (uri) => {
  if (!uri) {
    return uri;
  }

  const match = uri.match(/^(mongodb(?:\+srv)?:\/\/)([^:]+):(.+)@(.+)$/);

  if (!match) {
    return uri;
  }

  const [, protocol, username, password, rest] = match;

  return `${protocol}${encodeURIComponent(decodeURIComponent(username))}:${encodeURIComponent(
    decodeURIComponent(password)
  )}@${rest}`;
};

const connectWithFallback = async (primaryUri) => {
  try {
    await mongoose.connect(primaryUri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB connected");
  } catch (error) {
    const fallbackUri = "mongodb://127.0.0.1:27017/perfume-mini-app";

    if (!primaryUri || primaryUri === fallbackUri) {
      throw error;
    }

    console.warn("Primary database connection failed, switching to local MongoDB.");
    await mongoose.connect(fallbackUri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("Local MongoDB connected");
  }
};

const connectDB = async () => {
  try {
    await connectWithFallback(normalizeMongoUri(process.env.MONGODB_URI));
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
