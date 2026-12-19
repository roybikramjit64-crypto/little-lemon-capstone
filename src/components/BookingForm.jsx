import React, { useState } from "react"

const TODAY_ISO =  new Date().toISOString().split("T")[0]

export function isBookingFormValid({ date, time, guests, occasion }) {
    const guestCount = Number(guests)

    return (
        Boolean(date) &&
        date >= TODAY_ISO &&
        Boolean(time) &&
        Number.isInteger(guestCount) &&
        guestCount >= 1 &&
        guestCount <= 10 &&
        Boolean(occasion)
    )
}

function BookingForm({
    availableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
    dispatch = () => {},
    submitForm = () => {},
}) {
    const [date, setDate] = useState(TODAY_ISO)
    const [time, setTime] = useState(availableTimes[0] || "17:00")
    const [guests, setGuests] = useState(2)
    const [occasion, setOccasion] = useState("Birthday")

    const formIsValid = isBookingFormValid({ date, time, guests, occasion })

    function handleDateChange(e) {
        const newDate = e.target.value
        setDate(newDate)
        dispatch({ type: "UPDATE_TIMES", date: newDate })
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formIsValid) return

        submitForm({
            date,
            time,
            guests: Number(guests),
            occasion,
        })
    }

    return (
        <form onSubmit={handleSubmit} className="booking-form" style={{
            display: "grid", maxWidth: "400px", gap: "20px"
        }} noValidate={false}>
            <label htmlFor="res-date">Choose date</label>
            <input type="date" id="res-date" name="res-date" min={TODAY_ISO} value={date} onChange={handleDateChange} required />

            <label htmlFor="res-time">Choose time</label>
            <select id="res-time" name="res-time" value={time} onChange={(e) => setTime(e.target.value)} required>
                {availableTimes.map((slot) => (
                    <option key={slot} value={slot}>
                        {slot}
                    </option>
                ))}
            </select>

            <label htmlFor="guests">Number of guests</label>
            <input type="number" id="guests" name="guests" placeholder="1" min="1" max="10" value={guests} onChange={(e) => setGuests(e.target.value)} required />

            <label htmlFor="occasion">Occasion</label>
            <select id="occasion" name="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} required>
                <option value="Birthday">Birthday</option>
                <option value="Engagement">Engagement</option>
                <option value="Anniversary">Anniversary</option>
            </select>

            <button type="submit" className="btn-primary" disabled={!formIsValid} aria-label="On Click">Make Your reservation</button>
        </form>
    )
}

export default BookingForm