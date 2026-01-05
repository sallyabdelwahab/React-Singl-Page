import React from "react";
import style2 from "../Contact/Contact.module.css";

export default function Contact() {
  return (
    <>
      <div className=" mt-5 pt-5  mb-5 ms-5">
        <h1 className={`${style2.dress3} fs-1 fw-bolder  text-center`}>
          CONTACT SECTION
        </h1>
        <div className="d-flex  justify-content-center align-items-center">
          <div className={style2.line4}> </div>
          <i className="fa-solid fa-star ps-3 pe-3 text-primary"></i>
          <div className={style2.line4}> </div>
        </div>

        <div className="pt-5   ps-5 ">
          <input
            type="text"
            name="UserName"
            placeholder="UserName"
            className="  d-block w-75 m-5    form-control"
            required
          />

          <input
            type="number"
            name="UserAge"
            placeholder="UserAge"
            className="  d-block w-75 m-5 form-control"
            required
          />

          <input
            type="email"
            name="UserEmail"
            placeholder="UserEmail"
            className="  d-block w-75 m-5 form-control"
            required
          />
          <input
            type="password"
            name="UserPssword"
            placeholder="UserPassword"
            className="  d-block w-75 m-5 form-control"
            required
          />

          <button
            type="submit"
            className="  d-block  ms-5 border-0 rounded-3 p-2  bg-primary  text-white"
          >
            {" "}
            send message
          </button>
        </div>
      </div>
    </>
  );
}
