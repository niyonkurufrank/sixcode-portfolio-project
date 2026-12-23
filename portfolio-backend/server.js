const prisma = require("./portfolio-backend/src/config/prisma");
const app = require("./portfolio-backend/src/app");
const { PORT } = require("./portfolio-backend/src/config/env");

async function start() {
  try {
    await prisma.$connect();
    console.log("PostgreSQL connected (Prisma)");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

start();