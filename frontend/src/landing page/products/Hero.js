import React from "react";

function Hero(){
    return(
        <div className="container border-bottom mt-2">
            <div className="row p-5" style={{textAlign:"center"}}>
                <h3 className="mt-5" style={{color:"#424242"}}>Zerodha Products</h3>
                <p style={{fontSize:"20px"}}>Sleek, modern, and intuitive trading platforms</p>
                <p className="mb-5" style={{fontSize:"17px"}}>Check out our <a href="#" style={{textDecoration:"none"}}>investment offerings →</a></p>
            </div>
        </div>
    );
}

export default Hero;