import React from "react";

function Hero (){
    return (
        <div className="container mt-5 p-5 text-center">
            <div className="row p-4">
                <h3 style={{color: "#424242"}}>Charges</h3>
                <p className="text-muted fs-5 mt-1">List of all charges and taxes</p>
            </div>
            <div className="row p-5">
                <div className="col-4" >
                    <img src="media/image/pricing0.svg" style={{width:"70%"}}></img>
                    <h2 className="p-2 fs-3" style={{color: "#424242"}}>Free equity delivery</h2>
                    <p className="p-2 text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                 <div className="col-4" >
                    <img src="media/image/other-trades.svg" style={{width:"70%"}}></img>
                    <h2 className="p-2 fs-3" style={{color: "#424242"}}>Intraday and F&O trades</h2>
                    <p className="p-2  text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                 <div className="col-4">
                    <img src="media/image/pricing0.svg" style={{width:"70%"}}></img>
                    <h2 className="p-2 fs-3" style={{color: "#424242"}}>Free direct MF</h2>
                    <p className="p-2  text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    )
}
export default Hero;