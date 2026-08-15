import React from "react";

function Team() {
  return (
    <div className="container p-5">
      <div className="row p-5">
        <h1
          className="mb-3"
          style={{ textAlign: "center", fontSize: "27px", color: "grey" }}
        >
          People
        </h1>
        <div className="row p-3 text-muted">
          <div className="founder col-6 p-4 text-center">
            <img
              src="media/image/nithinKamath.jpg"
              alt="nithin"
              style={{ borderRadius: "100%", height: "292px", width: "295px" }}
            />
            <h1
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Nithin Kamath
            </h1>
            <p>Founder, CEO</p>
          </div>
          <div className="about col-6 p-5">
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>
              Connect on{" "}
              <a href="HomePage" style={{ textDecoration: "none" }}>
                Homepage{" "}
              </a>
              /{" "}
              <a href="#" style={{ textDecoration: "none" }}>
                TradingQnA{" "}
              </a>
              /{" "}
              <a href="#" style={{ textDecoration: "none" }}>
                Twitter
              </a>
            </p>
          </div>
        </div>
        <div className="row p-5 text-center">
          <div className="team1 col-4 mt-5">
            <img
              src="media/image/Nikhil.jpg"
              alt="Nikhil"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Nikhil Kamath
            </h5>
            <p>Co-founder & CFO</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{
                  color: "grey",
                  textDecoration: "none",
                }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection">
              <p className="description p-5">
                Nikhil is an astute and experienced investor, and he heads
                financial planning at Zerodha. An avid reader, he always
                appreciates a good game of chess.
              </p>
            </div>
          </div>
          <div className="team2 col-4 mt-5">
            <img
              src="media/image/Kailash.jpg"
              alt="Kailash"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Dr. Kailash Nadh
            </h5>
            <p>CTO</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection1"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{
                  color: "grey",
                  textDecoration: "none",
                }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection1">
              <p className="description p-5">
                Kailash has a PhD in Artificial Intelligence & Computational
                Linguistics, and is the brain behind all our technology and
                products. He has been a developer from his adolescence and
                continues to write code every day.
              </p>
            </div>
          </div>
          <div className="team3 col-4 mt-5">
            <img
              src="media/image/Venu.jpg"
              alt="venu"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Venu Madhav
            </h5>
            <p>COO</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection2"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{ color: "grey", textDecoration: "none" }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection2">
              <p className="description p-5">
                Venu is the backbone of Zerodha taking care of operations and
                ensuring that we are compliant to rules and regulations. He has
                over a dozen certifications in financial markets and is also
                proficient in technical analysis. Workouts, cycling, and
                adventuring is what he does outside of Zerodha.
              </p>
            </div>
          </div>
          <div className="team4 col-4 mt-5">
            <img
              src="media/image/Seema.jpg"
              alt="seema"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Seema Patil
            </h5>
            <p>Director</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection3"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{
                  color: "grey",
                  textDecoration: "none",
                }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection3">
              <p className="description p-1">
                Seema who has lead the quality team since the beginning of
                Zerodha, is now a director. She is an extremely disciplined
                fitness enthusiast.
              </p>
            </div>
          </div>
          <div className="team5 col-4 mt-5">
            <img
              src="media/image/karthik.jpg"
              alt="seema"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Karthik Rangappa
            </h5>
            <p>Chief of Education</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection4"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{
                  color: "grey",
                  textDecoration: "none",
                }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection4">
              <p className="description p-1">
                Karthik "Guru" Rangappa single handledly wrote Varsity,
                Zerodha's massive educational program. He heads investor
                education initiatives at Zerodha and loves stock markets,
                classic rock, single malts, and photography.
              </p>
            </div>
          </div>
          <div className="team6 col-4 mt-5">
            <img
              src="media/image/Austin.jpg"
              alt="karthik"
              style={{ borderRadius: "100%", height: "250px" }}
            ></img>
            <h5
              className="mt-5"
              style={{
                fontSize: "20px",
              }}
            >
              Austin Prakesh
            </h5>
            <p>Director Strategy</p>
            <p>
              <a
                href="#"
                data-bs-toggle="collapse"
                data-bs-target="#bioSection5"
                aria-expanded="false"
                aria-controls="bioSection"
                style={{
                  color: "grey",
                  textDecoration: "none",
                }}
              >
                Bio <i className="arrow fa-solid fa-angle-down"></i>
              </a>
            </p>
            <div className="collapse" id="bioSection5">
              <p className="description p-1">
                Austin is a successful self-made entrepreneur from Singapore.
                His area of specialty revolves around helping organisations
                including grow by optimizing revenue streams and creating growth
                strategies. He is a boxing enthusiast and loves collecting
                exquisite watches.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
