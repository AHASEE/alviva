"use client";

import { useState } from "react";

const currencies = ["USD", "GBP", "EUR"] as const;
type Currency = (typeof currencies)[number];

export default function EarningsCalculator() {
  const [customers, setCustomers] = useState(100);
  const [revenue, setRevenue] = useState(5);
  const [currency, setCurrency] = useState<Currency>("USD");
  const monthly = customers * revenue * 0.3;
  const money = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);

  return (
    <div className="partner-calculator">
      <div className="partner-calc-inputs">
        <div className="partner-calc-heading">
          <h3>Commission estimator</h3>
          <label htmlFor="partner-currency" className="partner-currency-label">Currency
            <select id="partner-currency" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
              {currencies.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="partner-range">
          <label htmlFor="partner-customers">Active eligible referrals <strong>{customers.toLocaleString("en-US")}</strong></label>
          <input id="partner-customers" type="range" min={0} max={1000} step={10} value={customers} onChange={(e) => setCustomers(Number(e.target.value))} />
          <div className="partner-range-ends"><span>0</span><span>1,000</span></div>
        </div>
        <div className="partner-range">
          <label htmlFor="partner-revenue">Monthly eligible revenue per referral <strong>{money(revenue)}</strong></label>
          <input id="partner-revenue" type="range" min={1} max={30} step={0.5} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))}/>
          <div className="partner-range-ends"><span>{money(1)}</span><span>{money(30)}</span></div>
        </div>
        <p className="partner-calculator-note">Eligible revenue means money actually received by Alviva after applicable deductions. Currency selection is illustrative, not an exchange-rate conversion or payout promise.</p>
      </div>
      <div className="partner-calc-results" aria-live="polite" aria-atomic="true">
        <span className="partner-result-label">Estimated monthly commission</span>
        <output htmlFor="partner-customers partner-revenue partner-currency" className="partner-result-large">{money(monthly)}</output>
        <div className="partner-result-year"><span>Illustrative 12-month total</span><strong>{money(monthly * 12)}</strong></div>
        <p>Based on the proposed 30% rate and the same active, eligible referrals and net revenue for all 12 months. Not a subscription price or guaranteed earnings.</p>
      </div>
    </div>
  );
}
