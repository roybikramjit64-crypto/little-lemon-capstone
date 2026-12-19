import React from "react"
import { Link } from "react-router-dom"
import logoFooter from "../assets/footer_logo.png"

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div>
                    <img src={logoFooter} alt="Little Lemon Footer Logo" className="brand-logo footer-logo" />
                </div>

                <nav aria-label="Footer Navigation">
                    <h4>Doormat Navigation</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/menu">Menu</Link></li>
                        <li><Link to="/booking">Reservations</Link></li>
                        <li><Link to="/order">Order online</Link></li>
                        <li><Link to="/login">Login</Link></li>
                    </ul>
                </nav>

                <section aria-label="Contact Information">
                    <h4>Contact</h4>
                    <p>234 N Wabash Ave, Chicago, IL 60601</p>
                    <p>(312) 555-0194</p>
                    <p>hello@littlelemon.com</p>
                </section>

                <section aria-label="Social Media Links">
                    <h4>Social Media</h4>
                    <ul className="footer-links">
                        <li><a href="#" traget="_blank" rel="noreferrer">Facebook</a></li>
                        <li><a href="#" traget="_blank" rel="noreferrer">Instagram</a></li>
                        <li><a href="#" traget="_blank" rel="noreferrer">X / Twitter</a></li>
                    </ul>
                </section>
            </div>
        </footer>
    )
}

export default Footer