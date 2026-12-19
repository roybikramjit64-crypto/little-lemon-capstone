import React from "react"
import tilly from "../assets/tilly.png"
import daniel from "../assets/john.jpg"
import lee from "../assets/lee.jpg"

const REVIEWS = [
    {
        id: 1,
        name: "Tilly",
        rating: "5 / 5",
        comment: "Booked a table for our anniversary and the staff made the evening unforgettable.",
        avatar: tilly,
    },
    {
        id: 2,
        name: "Daniel",
        rating: "5 / 5",
        comment: "Fresh ingredients, warm hospitality, and the lemon dessert is a must-try.",
        avatar: daniel,
    },
    {
        id: 3,
        name: "Lee",
        rating: "4.8 / 5",
        comment: "Easy online reservations and flavorful Mediterranean plates every single visit.",
        avatar: lee,
    },
]

function CustomerSay() {
    return (
        <section className="testimonials-section" aria-labelledby="testimonials-heading">
            <div className="container">
                <h2 id="testimonials-heading">Testimonials</h2>
                <div className="testimonials-grid">
                    {REVIEWS.map((review) => (
                        <article key={review.id} className="testimonial-card">
                            <p className="testimonial-rating">Rating: {review.rating}</p>
                            <div className="testimonial-user">
                                <img src={review.avatar} alt={`${review.name} profile`} />
                                <h3>{review.name}</h3>
                            </div>
                            <p>{review.comment}</p>
                        </article>
                    ))}
                </div>
            </div>

        </section>
    )
}

export default CustomerSay