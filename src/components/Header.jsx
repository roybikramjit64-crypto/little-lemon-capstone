import React from "react"
import { Link } from "react-router-dom"
import Nav from "./Navbar"
import logo from "../assets/logo.png"
import bagIcon from "../assets/bag-shopping.svg"

function Header() {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <Link to="/" className="logo-link" aria-label="Little Lemon Home">
                    <img src={logo} alt="Little Lemon Logo" className="brand-logo" />
                </Link>
                <Nav />

                <Link to="/order-online" className="cart-link" aria-label="Shopping bag">
                    <img src={bagIcon} alt="Shopping bag" className="cart-icon" />
                </Link>
            </div>
        </header>
    )
}

export default Header