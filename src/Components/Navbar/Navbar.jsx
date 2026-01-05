import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="navbar px-3 navbar-expand-lg  navbar-dark fixed-top">
        <div className="container brand">
          <Link className="navbar-brand fs-1 text-white fw-bold" to={"/"}>
            START FRAMEWORK{" "}
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav ms-auto navbar-ul">
              <li className="nav-item">
                <NavLink
                  className="text-white nav-link fs-5 fw-bolder "
                  to={"/ABOUT"}
                >
                  ABOUT
                </NavLink>
              </li>
              <li className="nav-item ps-3">
                <NavLink
                  className="nav-link text-white fs-5 fw-bolder"
                  to={"/PORTFOLIO"}
                >
                  PORTFOLIO
                </NavLink>
              </li>
              <li className="nav-item ps-3">
                <NavLink
                  className="nav-link text-white fs-5 fw-bolder"
                  to={"/CONTACT"}
                >
                  CONTACT
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
