import { render, screen } from "@testing-library/react"
import { describe, test, expect, beforeEach, afterEach, vi } from "vitest"
import BookingForm, {isBookingFormValid} from "./components/BookingForm"
import { initializeTimes, updateTimes } from "./components/Main"

describe("BookingForm static text and HTML5 validation attributes", () => {
    test("Renders static text labels in BookingForm", () => {
        render(<BookingForm />);
        expect(screen.getByText("Choose date")).toBeInTheDocument();
        expect(screen.getByText("Choose time")).toBeInTheDocument();
        expect(screen.getByText("Number of guests")).toBeInTheDocument();
        expect(screen.getByText("Occasion")).toBeInTheDocument();
    });

    test("Applies required HTML5 validation attributes to form inputs", () => {
        render(<BookingForm />);
        const dateInput = screen.getByLabelText(/choose date/i);
        const timeSelect = screen.getByLabelText(/choose time/i);
        const guestsInput = screen.getByLabelText(/number of guests/i);
        const occasionSelect = screen.getByLabelText(/occasion/i);

        expect(dateInput).toBeRequired();
        expect(timeSelect).toBeRequired();
        expect(guestsInput).toBeRequired();
        expect(guestsInput).toHaveAttribute("min", "1");
        expect(guestsInput).toHaveAttribute("max", "10");
        expect(occasionSelect).toBeRequired();
    });
});

describe("initializeTimes and updateTimes reducer functions", () => {
    beforeEach(() => {
        window.fetchAPI = vi.fn(() => ["17:00", "18:00", "20:00"]);
    });

    afterEach(() => {
        delete window.fetchAPI;
    });

    test("initializeTimes returns a non-empty array of available booking times", () => {
        const times = initializeTimes();
        expect(Array,isArray(times)).toBe(true);
        expect(times.length).toBeGreaterThan(0);
        expect(window.fetchAPI).toHaveBeenCalledTimes(1);
    });

    test("updateTimes returns updated times when dispatched with a pre-selected date", () => {
        const initialState = ["17:00", "18:00"];
        const selectedDate = "2026-12-20";
        const updatedTimes = updateTimes(initialState, {
            type: "UPDATE_TIMES",
            date: selectedDate,
        });

        expect(Array.isArray(updatedTimes)).toBe(true);
        expect(updatedTimes.length).toBeGreaterThan(0);
        expect(window.fetchAPI).toHaveBeenCalledWith(new Date(selectedDate));
    });
});

describe("isBookingFormValid client-side validation", () => {
    test("Returns true when all fields are valid", () => {
        const futureDate = "2099-12-25";
        expect(
            isBookingFormValid({
                date: futureDate,
                time: "18:00",
                guests: 4,
                occasion: "Anniversary",
            })
        ).toBe(true);
    });

    test("Returns false when guests count is less than 1 or greater than 10", () => {
        const futureDate = "2099-12-25";
        expect(
            isBookingFormValid({
                date: futureDate,
                time: "18:00",
                guests: 0,
                occasion: "Birthday",
            })
        ).toBe(false);

        expect(
            isBookingFormValid({
                date: futureDate,
                time: "18:00",
                guests: 12,
                occasion: "Birthday",
            })
        ).toBe(false);
    });

    test("Returns false when required fields are missing", () => {
        expect(
            isBookingFormValid({
                date: "",
                time: "",
                guests: 2,
                occasion: "",
            })
        ).toBe(false);
    });
});