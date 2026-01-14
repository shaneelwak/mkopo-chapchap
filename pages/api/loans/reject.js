import { supabase } from "../../../utils/supabase";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { loan_id } = req.body;

  if (!loan_id) {
    return res.status(400).json({ error: "Missing loan_id" });
  }

  const { data, error } = await supabase
    .from("loans")
    .update({ status: "rejected" })
    .eq("id", loan_id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (!data || data.length === 0) {
    return res.status(404).json({ error: "Loan not found" });
  }

  return res.status(200).json({
    ok: true,
    loan: data[0],
  });
}
