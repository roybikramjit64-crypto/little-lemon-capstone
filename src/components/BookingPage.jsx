import React from "react"
import BookingForm from "./BookingForm"

function BookingPage({ availableTimes, dispatch, submitForm }) {
    return (
        <section className="booking-section container" aria-labelledby="booking-heading">
            <h1 className="booking-heading">Reserve a Table</h1>
            <p>
                Select your preferred date, time slot, number of guests, and occasion.
            </p>
            <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
        </section>
    )
}

export default BookingPage