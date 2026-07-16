const http = require('http');
const app = require('./src/app');
const { initSocket } = require('./src/sockets/socket.manager');
require('dotenv').config();
const connectDB = require('./src/database/mongoose');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Connect to MongoDB
connectDB();

// Run MySQL migrations for support ticketing system
const migrateSupportTables = require('./src/sql/tickets_migration');
migrateSupportTables().catch(err => {
  console.warn('[Migration Warning] Support ticket tables migration skipped or failed (is MySQL running?):', err.message);
});


// Initialize Socket.IO
initSocket(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
