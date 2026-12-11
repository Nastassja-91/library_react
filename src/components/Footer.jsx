
import React from 'react';
import Logo from "../assets/Library.svg";
import { Link } from 'react-router-dom';

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div>
            <footer>
                <div className="container">
                    <div className="row row__column">

                        <Link to="/" onClick={scrollToTop}>
                            <figure className="footer__logo">
                                <img 
                                    src={Logo} 
                                    className="footer__logo--img" 
                                    alt="Library logo" 
                                />
                            </figure>
                        </Link>

                        <div className="footer__list">

                            <Link 
                                to="/" 
                                className="footer__link"
                                onClick={scrollToTop}
                            >
                                Home
                            </Link>

                            <span className="footer__link no-cursor">
                                About
                            </span>

                            <Link 
                                to="/books" 
                                className="footer__link"
                                onClick={scrollToTop}
                            >
                                Books
                            </Link>

                            <Link 
                                to="/cart" 
                                className="footer__link"
                                onClick={scrollToTop}
                            >
                                Cart
                            </Link>

                        </div>

                        <div className="footer__copyright">
                            Copyright &copy; 2026 Library.
                        </div>

                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
