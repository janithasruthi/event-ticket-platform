
const pool = require("../config/mysql");

const Booking = {
  async create(bookingData) {
    const { user_id, event_id, quantity, total_amount } = bookingData;

    const [result] = await pool.execute(
      `INSERT INTO bookings
       (user_id, event_id, quantity, total_amount, status)
       VALUES (?, ?, ?, ?, 'confirmed')`,
      [user_id, event_id, quantity, total_amount]
    );

    return result.insertId;
  },

  async findByUserId(userId) {
    const [rows] = await pool.execute(
      "SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    return rows;
  }
};

module.exports = Booking;
