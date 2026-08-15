import React from "react";

function Hero() {
  return (
    <section
      className="container-flex p-2"
      style={{ backgroundColor: "#f6f6f6", width: "100%" }}
    >
      <div className="row p-4" id="support">
        <p style={{ cursor: "pointer", fontSize: "40px", width: "80%" }}>
          <a href="#" style={{ textDecoration: "none", color: "#424242" }}>
            Support Page
          </a>
        </p>
        <a
          href="#"
          style={{
            textDecoration: "none",
            backgroundColor: "#397dd0",
            width: "8%",
            height: "35px",
            color: "white",
            borderRadius: "7px",
            textAlign: "center",
          }}
        >
          <span className="text-center">My Ticket</span>
        </a>
        <div class="input-group input-group-lg mt-2">
          <span class="input-group-text">
            <i class="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            class="form-control fs-6"
            aria-label="Sizing example input"
            aria-describedby="inputGroup-sizing-lg"
            placeholder="Eg. How do I open my account "
          ></input>
        </div>
      </div>
    </section>
  );
}
export default Hero;
