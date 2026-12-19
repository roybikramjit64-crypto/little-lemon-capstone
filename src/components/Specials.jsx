import React from "react"
import { Link } from "react-router-dom"
import greekSalad from "../assets/greek-salad.jpg"
import brusch from "../assets/bruschetta.jpg"
import lemonDessert from "../assets/lemon-dessert.jpg"

const SPECIALS_DATA = [
    {
        id: 1,
        title: "Greek Salad",
        price: "$12.99",
        description: "The famous Greel salad of crispy lettuce, peppers, olives, and our Chicag-style feta cheese, garnished with crunchy garlic and rosemary croutons.",
        image: greekSalad,
    },
    {
        id: 2,
        title: "Bruschetta",
        price: "$5.89",
        description: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
        image: brusch,
    },
    {
        id: 3,
        title: "Lemon Dessert",
        price: "$5.00",
        description: "This comes straight from grandma's recipe book; every last ingredient has been sourced and is as authentic as can be imagined.",
        image: lemonDessert,
    },
]

function Specials() {
    return (
        <section className="specials-section container" aria-labelledby="specials-heading">
            <div className="section-header-row">
                <h2 id="specials-heading">This Weeks Specials!</h2>
                <Link to="/order" className="btn-primary" aria-label="On Click">Online Menu</Link>
            </div>

            <div className="specials-grid">
                {SPECIALS_DATA.map((dish) => (
                    <article key={dish.id} className="special-card">
                        <img src={dish.image} alt={dish.title} className="special-card-img" />
                        <div className="special-card-body">
                            <div className="special-card-header">
                                <h3>{dish.title}</h3>
                                <span className="special-price">{dish.price}</span>
                            </div>
                            <p>{dish.description}</p>
                            <Link to="/order" className="card-order-link">Order a delivery</Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Specials