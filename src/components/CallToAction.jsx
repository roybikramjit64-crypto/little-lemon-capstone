import React from "react"
import { Link } from "react-router-dom"
import hero from "../assets/hero.jpg"

function CallToAction() {
    return (
        <section className="hero-section" aria-labelledby="hero-heading">
            <div className="container hero-grid"> 
                <div className="hero-copy">
                    <h1 id="hero-heading">Little Lemon</h1>
                    <h2 className="hero-subtitle">Chicago</h2>
                    <p className="lead-text">We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                    <Link to="/booking" className="btn-primary" aria-label="On Click">Reserve a Table</Link>
                </div>
                <div className="hero-media">
                    <img src={hero} alt="Mediterranean appetizers served at Little Lemon" />
                </div>
            </div>
        </section>
    )
}

export default CallToAction