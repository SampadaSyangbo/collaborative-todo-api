require('dotenv').config({ quiet: true });
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;

// Connect to the database first, then start accepting requests
async function start() {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, (error) => {
      if (error) {
        console.error('Server could not start:', error.message);
        process.exit(1);
      }
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
}

start();
