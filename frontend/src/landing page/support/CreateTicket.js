import React from "react";

function CreateTicket() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="support col-7">
          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i
                class="fa-solid fa-circle-plus p-4"
                style={{ color: "#397dd0" }}
              ></i>
              <h2 className="mt-2 p-2 fs-5" style={{ color: "#424242" }}>
                {" "}
                Account Opening{" "}
                <i
                  className="aw1 fa-solid fa-angle-down"
                  style={{ paddingLeft: "475px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="add">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Resident individual
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Minor
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Non Resident Indian (NRI)
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Company, Partnership, HUF and LLP
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Glossary
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample1"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i
                class="fa-regular fa-circle-user p-4"
                style={{ color: "#397dd0" }}
              ></i>
              <h2
                className="fs-5"
                style={{ color: "#424242", padding: "15px" }}
              >
                {" "}
                Your Zerodha Account{" "}
                <i
                  className="aw2 fa-solid fa-angle-down"
                  style={{ paddingLeft: "420px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample1">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="acc">
                  <a className="acc" href="" style={{ textDecoration: "none" }}>
                    Your Profile
                  </a>
                </li>
                <li className="acc mt-2">
                  <a className="acc" href="" style={{ textDecoration: "none" }}>
                    Account modification
                  </a>
                </li>
                <li className="acc mt-2">
                  <a className="acc" href="" style={{ textDecoration: "none" }}>
                    Client Master Report (CMR) and Depository Participant (DP)
                  </a>
                </li>
                <li className="acc mt-2">
                  <a className="acc" href="" style={{ textDecoration: "none" }}>
                    Nomination
                  </a>
                </li>
                <li className="acc mt-2">
                  <a className="acc" href="" style={{ textDecoration: "none" }}>
                    Transfer and conversion of securities
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample2"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i
                class="fa-solid fa-circle-plus p-4"
                style={{ color: "#397dd0" }}
              ></i>
              <h2 className="mt-2 p-3 fs-5" style={{ color: "#424242" }}>
                {" "}
                Kite{" "}
                <i
                  className="aw3 fa-solid fa-angle-down"
                  style={{ paddingLeft: "587px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample2">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="add">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    IPO
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Trading FAQs
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Margin Trading Facility (MTF) and Margins
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Charts and orders
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Alerts and Nudges
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    General
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample3"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i
                class="fa-solid fa-indian-rupee-sign p-4"
                style={{ color: "#397dd0" }}
              ></i>
              <h2 className="mt-2 p-2 fs-5" style={{ color: "#424242" }}>
                {" "}
                Funds{" "}
                <i
                  className="aw4 fa-solid fa-angle-down"
                  style={{ paddingLeft: "576px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample3">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="add">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Add money
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Withdraw money
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Add bank accounts
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    eMandates
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample4"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i class="fa-solid fa-user p-4" style={{ color: "#397dd0" }}></i>
              <h2 className="mt-2 p-2 fs-5" style={{ color: "#424242" }}>
                {" "}
                Console{" "}
                <i
                  className="aw5 fa-solid fa-angle-down"
                  style={{ paddingLeft: "559px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample4">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="add">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Portfolio
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Corporate actions
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Funds statement
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Reports
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Profile
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Segments
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p
            class="d-block-flex"
            style={{ border: "1px solid #eee", alignItems: "center" }}
          >
            <a
              style={{
                textDecoration: "none",
                color: "black",
                display: "flex",
              }}
              data-bs-toggle="collapse"
              href="#collapseExample5"
              role="button"
              aria-expanded="false"
              aria-controls="collapseExample"
            >
              <i class="fa-solid fa-coins p-4" style={{ color: "#397dd0" }}></i>
              <h2 className="mt-2 p-2 fs-5" style={{ color: "#424242" }}>
                {" "}
                Coin{" "}
                <i
                  className="aw6 fa-solid fa-angle-down"
                  style={{ paddingLeft: "591px" }}
                ></i>
              </h2>
            </a>
          </p>
          <div class="collapse" id="collapseExample5">
            <div class="card card-body">
              <ul
                className="fs-6"
                style={{ textDecoration: "none", color: "#397dd0" }}
              >
                <li className="add">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Mutual funds
                  </a>
                  
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    National Pension Scheme (NPS)
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Fixed Deposit (FD)
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Features on Coin
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    Payments and Orders
                  </a>
                </li>
                <li className="add mt-2">
                  <a className="add" href="" style={{ textDecoration: "none" }}>
                    General
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="latest col-4" style={{paddingLeft:"30px"}}>
              <div style={{borderLeft:"8px solid #ff9100", backgroundColor:"#ffd1df"}}>
                <ul className="p-5 fs-6">
                    <li className="mb-2"><a href="">Latest Intraday leverages and Square-off timings</a></li>
                    <li className="mt-2"><a href="">Surveillance measure on scrips - July 2026</a></li>
                </ul>
              </div>
              <div className=" mt-5 border border-top-0">
                <h6 className="p-3 mt-2 " style={{backgroundColor:"#f6f6f6", height:"50px"}}>Quick Links</h6>
                <p className="p-3 fs-6 border-bottom" style={{cursor:"pointer"}}><a className="qui" href="" style={{textDecoration:"none"}}>1. Track account opening</a></p>
                <p className="p-3 fs-6 border-bottom" style={{cursor:"pointer"}}><a className="qui" href="" style={{textDecoration:"none"}}>2. Track segment activation</a></p>
                <p className="p-3 fs-6 border-bottom" style={{cursor:"pointer"}}><a className="qui" href="" style={{textDecoration:"none"}}>3. Intraday margins</a></p>
                <p className="p-3 fs-6 border-bottom" style={{cursor:"pointer"}}><a className="qui" href="" style={{textDecoration:"none"}}>4. Kite user manual</a></p>
                <p className="p-3 fs-6 mb-1"style={{cursor:"pointer"}} ><a href="" className="qui" style={{textDecoration:"none"}}>5. Learn how to create a ticket</a></p>
              </div>
        </div>
      </div>
    </div>
  );
}
export default CreateTicket;
