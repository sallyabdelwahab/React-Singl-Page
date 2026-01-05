import React from "react";
import stye2 from "../About/About.module.css";
export default function About() {
  return (
    <>
      <section className={stye2.ground2}>
        <div>
          <div className={stye2.dress}>
            <h2 className=" fs-1 text-white text-center ">ABOUT COMPONT</h2>
          </div>
          <div className="d-flex  justify-content-center align-items-center">
            <div className={stye2.line2}> </div>
            <i className="fa-solid fa-star ps-3 pe-3 text-white"></i>
            <div className={stye2.line2}> </div>
          </div>
          <div className="container">
            <div className="row justify-content-between">
              <div className=" w-50 pt-5">
                <p className=" fs-5  text-white">
                  Freelancer is a free bootstrap theme created by Route.
                  <br /> The download includes the complete source files
                  including HTML, CSS, and JavaScript as well as optional SASS
                  stylesheets for easy customization.
                </p>
              </div>
              <div className="w-50 pt-5 ">
                <p className=" fs-5 text-white">
                  Freelancer is a free bootstrap theme created by Route. <br />
                  The download includes the complete source files including
                  HTML, CSS, and JavaScript as well as optional SASS stylesheets
                  for easy customization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
