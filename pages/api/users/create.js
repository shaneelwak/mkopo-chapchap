import { supabase } from "../../../utils/supabase";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { full_name, national_id, phone, consent_terms } = req.body;

  if (!full_name || !national_id || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const { data, error } = await supabase
    .from("users")
    .insert([{ full_name, national_id, phone, consent_terms }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json({ ok: true, user: data[0] });
}
