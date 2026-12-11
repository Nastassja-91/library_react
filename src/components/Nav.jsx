
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import LibraryLogo from '../assets/Library.svg';
import { Link } from 'react-router-dom';

const Nav = ({ numberOfItems }) => {

    function openMenu() {
        document.body.classList.add("menu--open");
    }

    function closeMenu() {
        document.body.classList.remove("menu--open");
    }

    function handleNavigation() {
        closeMenu();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    return (
        <nav>
            <div className="nav__container">

                <Link to="/" onClick={handleNavigation}>
                    <img 
                        src={LibraryLogo} 
                        alt="Library logo" 
                        className="logo" 
                    />
                </Link>

                <ul className="nav__links">

                    <li className="nav__list">
                        <Link 
                            to="/" 
                            className="nav__link"
                            onClick={handleNavigation}
                        >
                            Home
                        </Link>
                    </li>

                    <li className="nav__list">
                        <Link 
                            to="/books" 
                            className="nav__link"
                            onClick={handleNavigation}
                        >
                            Books
                        </Link>
                    </li>

                    <li>
                        <button 
                            className="btn__menu" 
                            onClick={openMenu}
                            aria-label="Open navigation menu"
                        >
                            <FontAwesomeIcon icon="fa-solid fa-bars" />
                        </button>
                    </li>

                    <li className="nav__icon">
                        <Link 
                            to="/cart" 
                            className="nav__link"
                            onClick={handleNavigation}
                            aria-label="Shopping cart"
                        >
                            <FontAwesomeIcon icon="fa-solid fa-cart-shopping" />
                        </Link>

                        {numberOfItems > 0 && (
                            <span className="cart__length">
                                {numberOfItems}
                            </span>
                        )}
                    </li>

                </ul>

                <div className="menu__backdrop">

                    <button 
                        className="btn__menu btn__menu--close" 
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                    >
                        <FontAwesomeIcon icon="fa-solid fa-times" />
                    </button>

                    <ul className="menu__links">

                        <li className="menu__list">
                            <Link 
                                to="/" 
                                className="menu__link"
                                onClick={handleNavigation}
                            >
                                Home
                            </Link>
                        </li>

                        <li className="menu__list">
                            <Link 
                                to="/books" 
                                className="menu__link"
                                onClick={handleNavigation}
                            >
                                Books
                            </Link>
                        </li>

                        <li className="menu__list">
                            <Link 
                                to="/cart" 
                                className="menu__link"
                                onClick={handleNavigation}
                            >
                                Cart
                            </Link>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    );
};

export default Nav;
