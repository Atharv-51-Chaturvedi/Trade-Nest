import React from "react";

function Awards(){
    return (
    <div className="container mt-5">
        <div className="row">
            <div className="broker col-lg-6">
                <img src="media/image/largestBroker.svg" alt="brokerage"/>
            </div>
            <div className="col-lg-6 p-5 mt-3">
                <h1>Largest stock broker in India</h1>
                <p className="mb-5">2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily bt trading and ivesting in:</p>
                <div className="row mb-3">
                    <div className="col-lg-6">
                        <ul>
                            <li>
                                <p>Futures and Options</p>
                            </li>
                            <li>
                                <p>Commodity derivatives</p>
                            </li>
                            <li>
                                <p>Currency derivatives</p>
                            </li>
                        </ul>
                    </div>
                    <div className="col-lg-6">
                        <ul>
                            <li>
                                <p>Stocks & IPOs</p>
                            </li>
                            <li>
                                <p>Direct mutual funds</p>
                            </li>
                            <li>
                                <p>Bonds and Govt. Securities</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <img src="media/image/pressLogos.png" alt="press" style={{width:"78%"}}/>
            </div>
        </div>
    </div>  
    );
}

export default Awards;