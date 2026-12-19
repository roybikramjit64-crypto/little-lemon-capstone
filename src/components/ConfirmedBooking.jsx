import React from "react"
import { Link, useLocation } from "react-router-dom"

function ConfirmedBooking() {
    const location = useLocation()
    const booking = location.state?.booking

    return (
        <section>
            <h1>Booking Confirmed!</h1>
            <p>Your table reservation at Little Lemon has been confirmed.</p>

            {booking && (
                <div>
                    <p><strong>Date:</strong> {booking.date}</p>
                    <p><strong>Time:</strong> {booking.time}</p>
                    <p><strong>Guests:</strong> {booking.guests}</p>
                    <p><strong>Occasion:</strong> {booking.occasion}</p>
                </div>
            )}

            <Link to="/" className="btn-primary">Back to Home</Link>
        </section>
    )
}

export default ConfirmedBooking