import React from "react";

function RightSection({
  imageURL,
  productTitle,
  productDescription,
  kiteDemo,
  learnMore,
}) {
  return (
    <div className="container mt-2">
      <div className="row ">
        <div className="tit col-5 mt-4 p-5">
          <h4 className="p-2 text-muted">{productTitle}</h4>
          <p className="p-2 text-muted" style={{ fontSize: "17px" }}>
            {productDescription}
          </p>
          <div>
            <a
              href="learnMore"
              className="p-3"
              style={{ textDecoration: "none" }}
            >
              Learn More <i class="fa-solid fa-arrow-right"></i>
            </a>
            <div>
                <a
              href="kiteDemo"
              className="p-3"
              style={{ textDecoration: "none" }}
            >
              Kite Demo <i class="fa-solid fa-arrow-right"></i>
            </a>
            </div>
          </div>
        </div>
        <div className="right col-6 mb-5 p-4">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
