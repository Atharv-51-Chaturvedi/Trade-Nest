import React from "react";

function Universe() {
  return (
    <div className="container">
      <div className="row p-5 text-center">
        <div className="mb-5">
          <p className="text-muted" style={{ fontSize: "21px" }}>
            Want to know more about our technology stack? Check out the{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Zerodha.tech
            </a>{" "}
            blog.
          </p>
        </div>
        <div className="mt-4 text-muted">
          <h4 className="mb-4">The Zerodha Universe</h4>
          <p className="mt-4">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block", paddingLeft: "20px" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img
              src="media\image\zerodhaFundhouse.png"
              style={{ width: "63%" }}
            ></img>
            <p className="mt-4">
              Our asset management venture that is creating simple and
              transparent index funds to help you save for your goals.
            </p>
          </a>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img
              src="media/image/sensibullLogo.svg"
              style={{ width: "63%" }}
            ></img>
            <p className="mt-4">
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </a>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img src="media/image/tijori.svg" style={{ width: "53%" }}></img>
            <p className="mt-2">
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </a>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block", paddingLeft: "20px" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img
              src="media\image\streakLogo.png"
              style={{ width: "63%" }}
            ></img>
            <p className="mt-4">
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </a>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img
              src="media/image/smallcaseLogo.png"
              style={{ width: "63%" }}
            ></img>
            <p className="mt-4">
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </a>
        </div>
        <div
          className="one col-4 mt-2 p-5 text-center"
          style={{ display: "block" }}
        >
          <a
          className="uni"
            href="#"
            style={{
              textDecoration: "none",
              color: "#424242",
              fontSize: "14px",
              fontWeight: "500px",
            }}
          >
            <img src="media/image/dittoLogo.png" style={{ width: "53%" }}></img>
            <p className="mt-4">
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </a>
        </div>
        <div className="text-center">
        <button type="button" className="btn btn-primary" style={{width:"200px", height:"45px", fontSize:"20px"}}>Sign up for Free</button>
      </div>
      </div>
    </div>
  );
}

export default Universe;
