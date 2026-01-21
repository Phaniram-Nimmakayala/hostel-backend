const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "bookings.db");

// -------------------------
// Middleware Setup
// -------------------------
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// -------------------------
// Initialize SQLite Database
// -------------------------
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error("❌ Error opening database:", err.message);
    process.exit(1);
  } else {
    console.log("✅ Connected to SQLite database.");
    
    // Create bookings table
    db.run(
      `CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        room_id TEXT NOT NULL,
        name TEXT NOT NULL,
        mobile TEXT NOT NULL,
        email TEXT NOT NULL,
        cost INTEGER NOT NULL,
        booked_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      (err) => {
        if (err) {
          console.error("❌ Error creating table:", err.message);
        } else {
          console.log("✅ 'bookings' table is ready.");
        }
      }
    );
  }
});

// -------------------------
// API Routes
// -------------------------

// POST /book - Save booking
app.post("/book", (req, res) => {
  console.log("📨 Received booking request:", req.body);
  
  const { roomId, name, mobile, email, cost } = req.body;

  // Validation
  if (!roomId || !name || !mobile || !email || !cost) {
    console.log("❌ Missing fields");
    return res.status(400).json({ 
      ok: false, 
      error: "Missing required booking fields." 
    });
  }

  const insertQuery = `
    INSERT INTO bookings (room_id, name, mobile, email, cost)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(insertQuery, [roomId, name, mobile, email, cost], function (err) {
    if (err) {
      console.error("❌ Database Insert Error:", err.message);
      return res.status(500).json({ 
        ok: false, 
        error: "Database error while saving booking." 
      });
    }

    console.log(`✅ Booking saved: Room ${roomId} by ${name} (ID: ${this.lastID})`);
    return res.status(200).json({ 
      ok: true, 
      bookingId: this.lastID,
      message: "Booking successful"
    });
  });
});

// GET /bookings - Fetch all bookings
app.get("/bookings", (req, res) => {
  console.log("📋 Fetching all bookings...");
  
  db.all("SELECT * FROM bookings ORDER BY booked_at DESC", [], (err, rows) => {
    if (err) {
      console.error("❌ Database Read Error:", err.message);
      return res.status(500).json({ 
        ok: false, 
        error: "Error reading bookings from database." 
      });
    }
    
    console.log(`✅ Found ${rows.length} bookings`);
    return res.status(200).json({ 
      ok: true, 
      bookings: rows 
    });
  });
});

// DELETE /bookings/:id - Delete a specific booking
app.delete("/bookings/:id", (req, res) => {
  const bookingId = req.params.id;
  console.log(`🗑️  Deleting booking with ID: ${bookingId}`);

  const deleteQuery = `DELETE FROM bookings WHERE id = ?`;

  db.run(deleteQuery, [bookingId], function(err) {
    if (err) {
      console.error("❌ Database Delete Error:", err.message);
      return res.status(500).json({ 
        ok: false, 
        error: "Error deleting booking from database." 
      });
    }

    if (this.changes === 0) {
      console.log(`⚠️  No booking found with ID: ${bookingId}`);
      return res.status(404).json({ 
        ok: false, 
        error: "Booking not found." 
      });
    }

    console.log(`✅ Booking ${bookingId} deleted successfully (${this.changes} row(s) affected)`);
    return res.status(200).json({ 
      ok: true, 
      message: "Booking deleted successfully",
      deletedId: bookingId
    });
  });
});

// GET / - Serve index.html
app.get("/", (req, res) => {
  res.send("Hostel Backend API is running 🚀");
});

// -------------------------
// Error Handling
// -------------------------
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ 
    ok: false, 
    error: "Internal server error" 
  });
});

// -------------------------
// Start Server
// -------------------------
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📦 Database file: ${DB_PATH}\n`);
});

// -------------------------
// Graceful Shutdown
// -------------------------
process.on('SIGINT', () => {
  console.log('\n👋 Closing database connection...');
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('✅ Database connection closed.');
    process.exit(0);
  });
});
