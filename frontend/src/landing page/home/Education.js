import React from "react";

function Education(){
    return (
        <div className="container p-5 mt-3">
            <div className="row">
                <div className="varsity col-6 p-5">
                    <img src="media/image/education.svg" alt="education" style={{width:"80%"}}/>
                </div>
                <div className="desc col-6 p-5">
                    <h2 className="mb-4">Free and open market education</h2>
                    <p className="text-muted mt-4">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a className="mt-5" href="" style={{textDecoration:"none"}}>Varsity <i class="fa-solid fa-arrow-right"></i></a>
                    <p className="text-muted mt-5">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a className="mt-5" href="" style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;