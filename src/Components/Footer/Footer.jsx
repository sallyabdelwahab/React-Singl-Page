import React from "react";
import style4 from "../Footer/Footer.module.css";
export default function Footer() {
  return (
    <>
      <div className={`${style4.ground1}  `}>
        <div className="container  pt-5 pb-5">
          <div className="row">
            <div className="col-md-4">
              <div>
                <h2 className=" fs-3 text-white">LOCATION</h2>
                <p className="text-white">2215 John Daniel Drive</p>
                <h5 className="  fw-lighter text-white">Clark, MO 65243</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div>
                <h2 className=" fs-3 text-white mb-4">AROUND THE WEB</h2>
                <i class="fa-brands fa-facebook fs-2 text-white ms-4"></i>
                <i class="fa-brands fa-twitter fs-2 text-white ms-4"></i>
                <i class="fa-brands fa-linkedin-in fs-2 text-white ms-4"></i>
                <i class="fa-solid fa-globe fs-2 text-white ms-4"></i>
              </div>
            </div>

            <div className="col-md-4 ps-3">
              <div>
                <h2 className=" fs-3 text-white">ABOUT FREELANCER</h2>
                <p className="text-white">
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${style4.ground3} p-3`}>
        <p className=" text-white text-center ">
          {" "}
          Copyright © Your Website 2021
        </p>
      </div>
    </>
  );
}
