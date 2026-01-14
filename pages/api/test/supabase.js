import { supabase } from "../../../utils/supabase";

export default async function handler(req, res) {
  const { data, error } = await supabase
    .from("users")   // make sure this matches your table name
    .select("*")     // select all columns for now
    

  if (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }

  return res.status(200).json({
    ok: true,
    connected: true,
    sample: data || []
  });
}
