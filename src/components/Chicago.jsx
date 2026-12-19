import React from "react"
import chef from "../assets/chef.jpg"

function Chicago() {
    return (
        <section className="about-section container" aria-labelledby="chicago-heading">
            <div className="about-copy">
                <h2 id="chicago-heading">Little Lemon</h2>
                <h3>Chicago</h3>
                <p>
                    Little Lemon opened in Chicago with a simple goal: bring warm Mediterranean flavors and welcoming neighborhood dining together. Our chefs blend time-honored family recipes with seasonal ingredients to create dishes meant to be shared.
                </p>
            </div>

            <div className="about-images">
                <img src={chef} alt="Little Lemon Chef" />
            </div>
        </section>
    )
}

export default Chicago