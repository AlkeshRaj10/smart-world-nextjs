const next = require("next");
const http = require("http");
const app = require("./app");
const { PORT } = require("./configs/config");
const connectDB = require("./configs/db.config");
const connectSocket = require("./Socket");

const dev = process.env.NODE_ENV !== "production";
const nextApp = next({ dev });
const handle = nextApp.getRequestHandler();

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Prepare Next.js
    console.log("⏳ Preparing Next.js app...");
    await nextApp.prepare();
    console.log("✅ Next.js app prepared.");

    // Bind catch-all Next.js handler to serve React pages (after API routes)
    app.all("*", (req, res) => {
      return handle(req, res);
    });

    const server = http.createServer(app);

    // Bind Socket.io
    connectSocket(server);

    const port = PORT || 3000;
    server.listen(port, () => {
      console.log(`🚀 Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ Error starting server:", error);
    process.exit(1);
  }
};

startServer();
