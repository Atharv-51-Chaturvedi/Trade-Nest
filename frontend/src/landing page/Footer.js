import React from "react";

function Footer() {
  return (
    <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col-3">
          <img
            src="media\image\logo.svg"
            alt="logo"
            style={{ width: "40%" }}
          ></img>
          <p className="copyright text-grey">
            &copy; 2010 - 2026, Zerodha Broking Ltd.
          </p>
          <p className="copyright text-grey">All rights reserved.</p>
          <a target="blank" href="" className="mt-4 text-muted p-2">
            <img
              src="media/image/x-twitter.svg"
              alt="twitter"
              style={{ width: "5%" }}
            ></img>
          </a>
          <a target="blank" href="" className="text-muted p-2">
            <i class="fa-brands fa-square-facebook"></i>
          </a>
          <a target="blank" href="" className="text-muted p-2">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a target="blank" href="" className="text-muted p-2">
            <i style={{ width: "13%" }} class="fa-brands fa-linkedin-in"></i>
          </a>
          <hr></hr>
          <div>
            <a target="blank" href="" className="text-muted">
              <img
                src="media/image/youtube.svg"
                alt="youtube"
                className="p-2"
                style={{ width: "13%" }}
              ></img>
            </a>
            <a target="blank" href="" className="text-muted">
              <img
                src="media/image/whatsapp-logo.svg"
                alt="whatsapp"
                className="p-2"
                style={{ width: "13%" }}
              ></img>
            </a>
            <a target="blank" href="" className="text-muted p-2" style={{ width: "13%" }}>
              <i class="fa-brands fa-telegram"></i>
            </a>
          </div>
          <br></br>
          <img src="media/image/googlePlayBadge.svg" alt="playStore"></img>
          <img
            src="media\image\appstoreBadge.svg"
            alt="appStore"
            className="p-2"
          ></img>
        </div>
        <div className="col-2">
          <h5>Account</h5>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">Open demat account</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">Minor demat accountt</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">NRI demat accountt</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">HUF demat account</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">Commodity</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">Dematerialisation</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">Fund transfer</p>
          </a>
          <a href="" style={{ textDecoration: "None" }}>
            <p className="text-muted">MTF</p>
          </a>
        </div>
        <div className="col-2">
          <h5>Support</h5>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Contact us</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Support portal</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">How to file a complaint?</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Status of your complaints</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Bulletin</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Circular</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Z-Connect blog</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Downloads</p>
          </a>
        </div>
        <div className="col-2">
          <h5>Company</h5>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">About</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Philosophy</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Press & media</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Careers</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Zerodha Cares (CSR)</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Zerodha.tech</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Open source</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Referral program</p>
          </a>
        </div>
        <div className="col-3">
          <h5>Quick Links</h5>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Upcoming IPOs</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Brokerage charges</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Market holidays</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Economic calendar</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Calculators</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Markets</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Sectors</p>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            <p className="text-muted">Gift Nifty</p>
          </a>
        </div>
        <div className="mt-5">
            <small className="text-muted" style={{fontSize: "0.65em"}}>
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019
            Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross,
            Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase,
            Bengaluru - 560078, Karnataka, India. For any complaints pertaining
            to securities broking please write to{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              complaints@zerodha.com
            </a>
            , for DP related to{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              dp@zerodha.com
            </a>
            . Please ensure you carefully read the Risk Disclosure Document as
            prescribed by SEBI | ICF
          </p>
          <p>
            Procedure to file a complaint on{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              SEBI SCORES
            </a>
            : Register on SCORES portal. Mandatory details for filing complaints
            on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of the grievances
          </p>
          <p>
            <a href="" style={{ textDecoration: "none" }}>
              Smart Online Dispute Resolution |{" "}
            </a>
            <a href="" style={{ textDecoration: "none" }}>
              Grievances Redressal Mechanism
            </a>
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by NSDL/CDSL every month.
          </p>
          <p>
            India's largest broker based on networth as per NSE.{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              NSE broker factsheet
            </a>
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary." Dear Investor, if you are subscribing to an IPO,
            there is no need to issue a cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to
            make payment in case of allotment. In case of non allotment the
            funds will remain in your bank account. As a business we don't give
            stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              create a ticket here.
            </a>
          </p>
          <p>
            *Customers availing insurance advisory services offered by Ditto
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>
          <p>
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as a
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the Reserve Bank of India
            (RBI).
          </p>
          </small>
        </div>
        <div >
            <ul>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">NSE&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">BSE&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">MCX&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">MESI&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Terms & conditions&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Policies & procedures&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Policies & procedures&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Disclosure&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">For investor's attention&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Investor charter&nbsp;&nbsp;&nbsp;&nbsp;</a>
            <a href="#" style={{textDecoration:"none"}} className="text-muted">Sitemap&nbsp;&nbsp;&nbsp;&nbsp;</a>
            </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer;
