import app from "./app.js";
import { config } from "./src/config/index.js";
import { initializeModels } from "./src/controllers/faceController.js";
import { connectDB } from "./src/db/connectDb.js";

const startServer = async () => {
  try {

    await connectDB();

    await initializeModels();

    app.listen(config.PORT,"0.0.0.0" ,() => {
      console.log(`🚀 Server running on http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
