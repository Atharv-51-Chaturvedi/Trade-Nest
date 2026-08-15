import React from "react";

function Hero(){
    return(
        <div className="container p-5 mb-5" >
            <div className="row text-center">
                <img src="media/image/homeHero.png" alt="Hero" className="mb-5"/>
                <h2 className="mt-5 text-muted">Invest in everything</h2>
                <p className="mb-5 fs-5 text-muted">Online platform to invest in stocks, derivatives, mutual funds, and more</p>
                <button className="p-2 btn btn-primary" style={{width:"18%", margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
    );
}

export default Hero;