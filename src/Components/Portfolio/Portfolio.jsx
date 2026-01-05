import React from "react";
import photo1 from "../../assets/images/imgi_1_poert1.png";
import photo2 from "../../assets/images/imgi_2_port2.png";
import photo3 from "../../assets/images/imgi_3_port3.png";
import style1 from "../Portfolio/Portfolio.module.css";

export default function Portfolio() {
  return (
    <>
      <section className={`${style1.tall} mt-5 pt-2 `}>
        <h2 className={`${style1.dress2}  fs-1 fw-bolder mt-5 text-center `}>
          PORTFOLIO COMPONENT
        </h2>
        <div className="d-flex  justify-content-center align-items-center">
          <div className={style1.line3}> </div>
          <i className="fa-solid fa-star ps-3 pe-3 text-primary"></i>
          <div className={style1.line3}> </div>
        </div>

        <div className="container pt-5">
          <div className="row g-5 mb-4">
            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo1} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>

            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo2} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>

            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo3} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>
          </div>

          <div className="row  g-5 ">
            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo1} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>

            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo2} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>

            <div className=" col-md-4  ">
              <div className={`${style1.inner} position-relative`}>
                <img src={photo3} className=" w-100" alt="" />
                <div className={style1.icon}>
                  <i className="fa-solid fa-plus fs-1 "></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
