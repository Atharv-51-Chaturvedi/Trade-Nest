import React from "react";

function Pricing() {
  return (
    <div className="container p-5 mb-3">
      <div className="row">
        <div className="unbeat col-5 p-5">
          <h2 className="mb-3">Unbeatable pricing</h2>
          <p className="mb-3">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See Pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="price col-7 mt-5">
        <div className="price-image card col-4" >
          <img
            src="media/image/pricingEquity.svg"
            alt="eqi"
            className="card-img-top"
            style={{ width: "40%" }}
          />
          
          <p className="card-text">
            Free account
            <br></br> opening
          </p>
        
        </div>
        <div className="price-image  card  col-4">
          <img
            src="media/image/pricingEquity.svg"
            alt="eqi"
            className="card-img-top"
            style={{ width: "40%" }}
          />
          <p>
            Free equity delivery
            <br></br>and direct mutual funds
          </p>
        </div>
        <div className="price-image card col-4" >
          <img
            src="media/image/other-trades.svg"
            alt="trades"
            className="card-img-top"
            style={{ width: "40%" }}
          />
          <p>
            Intraday and
            <br></br>F&O
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
