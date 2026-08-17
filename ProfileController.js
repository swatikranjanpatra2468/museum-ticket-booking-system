const getProfileData = (db) => async (req, res) => {
    try {
      const userId = req.query.userId; // get userId from frontend or session
  
      // Fetch User Name
      const [user] = await db.query('SELECT name FROM users WHERE id = ?', [userId]);
  
      // Fetch Previous Bookings (past dates)
      const [previousBookings] = await db.query(
        'SELECT * FROM bookings WHERE user_id = ? AND date < CURDATE()', [userId]
      );
  
      // Fetch Upcoming Bookings (future dates)
      const [upcomingBookings] = await db.query(
        'SELECT * FROM bookings WHERE user_id = ? AND date >= CURDATE()', [userId]
      );
  
      res.json({
        name: user?.name || "User",
        previousBookings: previousBookings.length ? previousBookings : "No previous bookings",
        upcomingBookings: upcomingBookings.length ? upcomingBookings[0] : "No upcoming bookings",
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server Error' });
    }
  };
  
  // Cancel Booking API
  const cancelBooking = (db) => async (req, res) => {
    try {
      const bookingId = req.body.bookingId;
  
      await db.query('DELETE FROM bookings WHERE id = ?', [bookingId]);
  
      res.json({ message: 'Booking Cancelled Successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error Cancelling Booking' });
    }
  };
  
  module.exports = { getProfileData, cancelBooking };
  