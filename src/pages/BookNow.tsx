import "./BookNow.css";

const BookNow = () => {
  return (
    <div className="booking-page">

      <div className="booking-card">
        <h1>Book a Service</h1>
        <p className="booking-sub">
          Schedule your trusted home service in just a few steps.
        </p>

        <form className="booking-form">

          {/* Service Selection */}
          <div className="form-group">
            <label>Select Service</label>
            <select required>
              <option value="">Choose Service</option>
              <option>AC Repair</option>
              <option>Electrical Work</option>
              <option>Plumbing</option>
              <option>Home Cleaning</option>
              <option>Appliance Repair</option>
            </select>
          </div>

          {/* Name */}
          <div className="form-group">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />
          </div>

          {/* Date & Time */}
          <div className="form-row">
            <div className="form-group">
              <label>Select Date</label>
              <input type="date" required />
            </div>

            <div className="form-group">
              <label>Select Time</label>
              <input type="time" required />
            </div>
          </div>

          {/* Address */}
          <div className="form-group">
            <label>Service Address</label>
            <textarea
              placeholder="Enter full address"
              rows={3}
              required
            ></textarea>
          </div>

          {/* Notes */}
          <div className="form-group">
            <label>Additional Notes</label>
            <textarea
              placeholder="Describe your issue (optional)"
              rows={3}
            ></textarea>
          </div>

          <button type="submit" className="booking-btn">
            Confirm Booking
          </button>

        </form>
      </div>

    </div>
  );
};

export default BookNow;
