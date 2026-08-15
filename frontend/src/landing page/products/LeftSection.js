import React from "react";

function LeftSection({
  imageURL,
  productTitle,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container p-2">
      <div className="row " style={{padding:"70px"}}>
        <div className="left col-5 mb-5 p-3">
          <img src={imageURL}/>
        </div>
        <div className="col-2">

        </div>
        <div className="tit col-5 mt-4 p-5">
          <h4 className="p-2 text-muted">{productTitle}</h4>
          <p className="p-2 text-muted" style={{fontSize:"17px"}}>{productDescription}</p>
          <div>
          <a href="tryDemo" className="p-2" style={{textDecoration:"none"}}>Try Demo <i class="fa-solid fa-arrow-right"></i></a>
          <a href="learnMore" className="p-3" style={{textDecoration:"none"}}>Learn More <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div className="mt-5">
          <a href="googlePlay" className="p-2"><img src="media\image\googlePlayBadge.svg"></img></a>
          <a href="appStore" className="p-2"><img src="media/image/appstoreBadge.svg"></img></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
