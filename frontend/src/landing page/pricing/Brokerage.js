import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="p-4 text-muted ">
          <h3 className="mb-4" style={{ color: "#424242" }}>
            Charges for account opening
          </h3>
          <table
            className="table mt-4"
            style={{
              borderspacing: "0",
              width: "100%",
              borderradius: "3px",
              border: "1px solid #ddd",
            }}
          >
            <thead>
              <tr>
                <th
                  scope="col"
                  style={{ color: "#424242", paddingLeft: "15px" }}
                >
                  Type of account
                </th>
                <th scope="col" style={{ color: "#424242" }}>
                  Charges
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Individual account</td>
                <td>
                  <span
                    style={{
                      backgroundColor: "#4caf50",
                      padding: "4px 10px",
                      borderRadius: "3px",
                      color: "white",
                      fontsize: "11px",
                    }}
                  >
                    Free
                  </span>
                </td>
              </tr>
              <tr>
                <td>Minor account</td>

                <td>
                  <span
                    style={{
                      backgroundColor: "#4caf50",
                      padding: "4px 10px",
                      borderRadius: "3px",
                      color: "white",
                      fontsize: "11px",
                    }}
                  >
                    Free
                  </span>
                </td>
              </tr>
              <tr>
                <td scope="row">NRI account</td>
                <td>₹ 500</td>
              </tr>
              <tr>
                <td scope="row">HUF account</td>

                <td>
                  <span
                    style={{
                      backgroundColor: "#4caf50",
                      padding: "4px 10px",
                      borderRadius: "3px",
                      color: "white",
                      fontsize: "11px",
                    }}
                  >
                    Free
                  </span>
                  (online) / ₹ 500 (offline)
                </td>
              </tr>
              <tr>
                <td scope="row">
                  Partnership, LLP, and Corporate accounts (offline only)
                </td>

                <td>₹ 500</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-5 p-4">
          <h3 className="fs-4 mb-5" style={{ color: "#424242" }}>
            Demat AMC (Annual Maintenance Charge)
          </h3>
          <p
            style={{
              display: "inline-block",
              borderLeft: "4px solid #387ed1",
              backgroundColor: "#f6fafd",
              padding: "5px 20px 5px 15px",
              borderradius: "5px",
              fontSize: "18px",
            }}
          >
            Free for first year*
          </p>
          <p className="mt-1" style={{ fontSize: "12px" }}>
            From second year onwards, for BSDA accounts:
          </p>
          <table
            className="table"
            style={{
              borderspacing: "0",
              width: "100%",
              borderradius: "3px",
              border: "1px solid #ddd",
            }}
          >
            <thead>
              <tr>
                <th scope="col">Value of holdings</th>
                <th scope="col"> AMC</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td>
                  <span
                    style={{
                      backgroundColor: "#4caf50",
                      padding: "4px 10px",
                      borderRadius: "3px",
                      color: "white",
                      fontsize: "11px",
                    }}
                  >
                    Free
                  </span>
                </td>
              </tr>
              <tr>
                <td>₹4 lakh – ₹10 lakh</td>

                <td>₹100 per year + 18% GST, charged quarterly</td>
              </tr>
              <tr>
                <td scope="row">Above ₹10 lakh</td>
                <td>₹300 per year + 18% GST, charged quarterly</td>
              </tr>
            </tbody>
          </table>

          <p style={{ fontSize: "13px" }}>
            For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless
            of holdings value, charged quarterly.
          </p>
          <p style={{ fontSize: "13px" }}>
            To learn more about BSDA, click here. To learn more about AMC, click
            here.
          </p>
          <p style={{ fontSize: "13px" }}>
            *Resident individual accounts only.
          </p>
        </div>
        <div className="mt-5 p-4">
          <h4 className="mb-4" style={{ color: "#424242" }}>
            Charges for optional value added services
          </h4>
          <table
            className="table"
            style={{
              borderspacing: "0",
              width: "100%",
              borderradius: "3px",
              border: "1px solid #ddd",
            }}
          >
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col"> Billing Frequency</th>
                <th scope="col">Charges</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Tickertape</td>
                <td>Monthly / Quarterly / Annual</td>
                <td>Free: 0 | Pro: 249/699/2399</td>
              </tr>
              <tr>
                <td>Smallcase</td>
                <td>Per transaction</td>
                <td>Buy & Invest More: 100 | SIP: 10</td>
              </tr>
              <tr>
                <td scope="row">Kite Connect</td>
                <td>Monthly</td>
                <td>Connect: 500 | Personal: Free</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-2 p-4">
          <h3 style={{ color: "#424242" }}>Charges explained</h3>
        </div>
        <div className="col-6 p-4" style={{ color: "#424242" }}>
          <p style={{ fontSize: "1rem" }}>
            Securities/Commodities transaction tax
          </p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O.
          </p>
          <p style={{ fontSize: "12px" }}>
            When trading at Zerodha, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </p>
          <p style={{ fontSize: "1rem" }}>Transaction/Turnover Charges</p>
          <p style={{ fontSize: "12px" }}>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions.
          </p>
          <p style={{ fontSize: "12px" }}>
            BSE has revised transaction charges in XC, XD, XT, Z and ZP groups
            to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been
            merged into a new group X w.e.f 01.12.2017)
          </p>
          <p style={{ fontSize: "12px" }}>
            BSE has revised transaction charges in SS and ST groups to ₹1,00,000
            per crore of gross turnover.
          </p>
          <p style={{ fontSize: "12px" }}>
            BSE has revised transaction charges for group A, B and other non
            exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC,
            W, T) at ₹375 per crore of turnover on flat rate basis w.e.f.
            December 1, 2022.
          </p>
          <p style={{ fontSize: "12px" }}>
            BSE has revised transaction charges in M, MT, TS and MS groups to
            ₹275 per crore of gross turnover.
          </p>
          <p style={{ fontSize: "1rem" }}>Call & trade</p>
          <p style={{ fontSize: "12px" }}>
            Additional charges of ₹50 per order for orders placed through a
            dealer at Zerodha including auto square off orders.
          </p>
          <p style={{ fontSize: "12px" }}>Stamp charges</p>
          <p style={{ fontSize: "12px" }}>
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </p>
          <p style={{ fontSize: "1rem" }}>
            NRI brokerage charges
            <ul>
              <li>
                <p className="mt-4" style={{ fontSize: "12px" }}>
                  For a non-PIS account, 0.5% or ₹50 per executed order for
                  equity and F&O (whichever is lower).
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  For a PIS account, 0.5% or ₹200 per executed order for equity
                  (whichever is lower).
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  ₹500 + GST as yearly account maintenance charges (AMC)
                  charges.
                </p>
              </li>
            </ul>
          </p>
          <p style={{ fontSize: "1rem" }}>Account with debit balance</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            If the account is in debit balance, any order placed will be charged
            ₹40 per executed order instead of ₹20 per executed order.
          </p>
          <p style={{ fontSize: "1rem" }}>
            Charges for Investor's Protection Fund Trust (IPFT) by NSE
            <ul>
              <li>
                <p className="mt-4" style={{ fontSize: "12px" }}>
                  Equity and Futures - ₹0.01 per crore + GST of the traded
                  value.
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  Options - ₹0.01 per crore + GST traded value (premium value).
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2
                  per lakh + GST of premium for Options.
                </p>
              </li>
            </ul>
          </p>
          <p style={{ fontSize: "1rem" }}>
            Margin Trading Facility (MTF)
            <ul>
              <li>
                <p className="mt-4" style={{ fontSize: "12px" }}>
                  MTF Interest: 0.04% per day (₹40 per lakh) on the funded
                  amount. The interest is applied from T+1 day until the day MTF
                  stocks are sold.
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is
                  lower.
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  MTF pledge charge: ₹15 + GST per pledge and unpledge request
                  per ISIN.
                </p>
              </li>
            </ul>
          </p>
        </div>
        <div className="col-6 p-4" style={{ color: "#424242" }}>
          <p style={{ fontSize: "1rem" }}>GST</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            Tax levied by the government on the services rendered. 18% of (
            brokerage + SEBI charges + transaction charges)
          </p>
          <p style={{ fontSize: "1rem" }}>SEBI Charges</p>
          <p style={{ fontSize: "12px" }}>
            Charged at ₹10 per crore + GST by Securities and Exchange Board of
            India for regulating the markets.
          </p>
          <p style={{ fontSize: "1rem" }}>
            DP (Depository participant) charges
          </p>
          <p style={{ fontSize: "12px" }}>
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is
            charged on the trading account ledger when stocks are sold,
            irrespective of quantity.
          </p>
          <p style={{ fontSize: "12px" }}>
            Female demat account holders (as first holder) will enjoy a discount
            of ₹0.25 per transaction on the CDSL fee.
          </p>
          <p style={{ fontSize: "12px" }}>
            Debit transactions of mutual funds & bonds get an additional
            discount of ₹0.25 on the CDSL fee.
          </p>
          <p style={{ fontSize: "1rem" }}>Pledging charges</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            ₹30 + GST per pledge request per ISIN.
          </p>
          <p style={{ fontSize: "1rem" }}>AMC (Account maintenance charges)</p>
          <p style={{ fontSize: "12px" }}>
            Free for the first year on all new resident individual accounts.
          </p>
          <p style={{ fontSize: "12px" }}>
            For BSDA demat account: Zero charges if the holding value is less
            than ₹4,00,000. To learn more about BSDA,{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Click here
            </a>
          </p>
          <p style={{ fontSize: "12px" }}>
            For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
            (90 days). To learn more about AMC,{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Click here
            </a>
          </p>
          <p style={{ fontSize: "1rem" }}>Corporate action order charges</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            ₹20 plus GST will be charged for OFS / buyback / takeover /
            delisting orders placed through Console.
          </p>
          <p style={{ fontSize: "1rem" }}>Off-market transfer charges</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            ₹25 per transaction.
          </p>
          <p style={{ fontSize: "1rem" }}>Physical CMR request</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for
            subsequent requests.
          </p>
          <p style={{ fontSize: "1rem" }}>Payment gateway charges</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            ₹9 + GST (Not levied on transfers done via UPI)
          </p>
          <p style={{ fontSize: "1rem" }}>Delayed Payment Charges</p>
          <p className="mt-4" style={{ fontSize: "12px" }}>
            Interest is levied at 18% a year or 0.05% per day on the debit
            balance in your trading account.{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Learn more.
            </a>
          </p>

          <p style={{ fontSize: "1rem" }}>
            Trading using 3-in-1 account with block functionality
            <ul>
              <li>
                <p className="mt-4" style={{ fontSize: "12px" }}>
                  Delivery & MTF Brokerage: 0.5% per executed order.
                </p>
              </li>
              <li>
                <p style={{ fontSize: "12px" }}>
                  Intraday Brokerage: 0.05% per executed order.
                </p>
              </li>
            </ul>
          </p>
        </div>
        <div className="p-4" style={{ color: "#424242" }}>
          <p style={{ fontSize: "1rem" }}>Disclaimer</p>
          <p style={{ fontSize: "12px" }}>For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.</p>
        </div>
      </div>
    </div>
  );
}
export default Brokerage;
