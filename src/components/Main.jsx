import React, { useReducer } from "react"
import { Routes, Route, useNavigate } from "react-router-dom"
import Homepage from "./Homepage"
import BookingPage from "./BookingPage"
import ConfirmedBooking from "./ConfirmedBooking"

const DEFAULT_TIMES =["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

export function initializeTimes() {
    if (typeof window !== "undefined" && typeof window.fetchAPI === "function") {
        return window.fetchAPI(new Date());
    }
    return DEFAULT_TIMES
}

export function updateTimes(state, action) {
    switch (action.type) {
        case "UPDATE_TIMES": {
            const selectDate = action.date instanceof Date ? action.date : new Date(action.date)
            if (typeof window !== "undefined" && typeof window.fetchAPI === "function" && !Number.isNaN(selectDate.getTime())) {
                return window.fetchAPI(selectDate)
            }
            return state
        }
        default:
            return state
    }
}

function Main() {
    const [availableTimes, dispatch] = useReducer(
        updateTimes, [], initializeTimes
    )

    const navigate = useNavigate();

    function submitForm(formData) {
        const isSubmitted = typeof window !== "undefined" && typeof window.submitAPI === "function" ? window.submitAPI(formData) : true;

        if (isSubmitted) {
            navigate("/confirmed", { state: { booking: formData } })
        }
    }

    return (
        <main>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/booking" element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />} />
                <Route path="/confirmed" element={<ConfirmedBooking />} />
                <Route path="*" element={<Homepage />} />
            </Routes>
        </main>
    )
}

export default Main