"use client";
import { useState } from "react";

export default function Page() {
  const [status, setStatus] = useState("");

  async function applyLoan() {
    setStatus("Sending STK Push…");

    try {
      const res = await fetch(
        https://jzitnoduemzzzbmbrqyu.supabase.co/functions/v1/loan-apply,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: "demo-user-001",       // replace with real user ID
            principal: 1000,               // example loan amount
            userPhone: "2547XXXXXXXX",     // replace with real Safaricom number
          }),
        }
      );

      const data = await res.json();
      if (data.mpesaResp?.ResponseCode === "0") {
        setStatus("STK Push sent. Check your phone.");
      } else {
        setStatus("Error sending STK Push.");
      }
    } catch (err: any) {
      setStatus("Request failed: " + err.message);
    }
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Mkopo ChapChap</h1>
      <button onClick={applyLoan}>Apply Loan</button>
      <p>{status}</p>
    </main>
  );
}
