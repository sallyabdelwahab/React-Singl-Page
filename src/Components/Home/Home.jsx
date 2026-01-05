import React from "react";
import photo from "../../assets/images/imgi_1_avataaars.svg";
import style from "../Home/Home.module.css";
export default function Home() {
  return (
    <>
      <section className={style.ground}>
        <div className="container  pb-5 ps-5 pe-5 ">
          <div className="photo1 mt-5">
            <img src={photo} className="w-25 mt-5" alt="avataar" />
          </div>

          <h2 className="fs-1 fw-bolder text-white pt-5">START FRAMEWORK</h2>
          <div className="d-flex  justify-content-center align-items-center">
            <div className={style.line}> </div>
            <i className="fa-solid fa-star ps-3 pe-3 text-white"></i>
            <div className={style.line}> </div>
          </div>
          <p className=" pt-4 text-white">
            Graphic Artist - Web Designer - Illustrator
          </p>
        </div>
      </section>
    </>
  );
}
