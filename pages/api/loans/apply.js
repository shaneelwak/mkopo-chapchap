import { supabase } from "../../../utils/supabase";
import dayjs from "dayjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { user_id, amount, fee_paid } = req.body;

  // 1. Validate fee
  if (!fee_paid || fee_paid !== true) {
    return res.status(400).json({ error: "Upfront non-refundable fee required" });
  }

  // 2. Check cooling-off period
  const { data: lastLoan, error: lastError } = await supabase
    .from("loans")
    .select("created_at, status")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false })
    .limit(1);

  if (lastError) {
    return res.status(500).json({ error: lastError.message });
  }

  if (lastLoan && lastLoan.length > 0) {
    const last = lastLoan[0];
    if (last.status === "rejected") {
      const hoursSince = dayjs().diff(dayjs(last.created_at), "hour");
      if (hoursSince < 24) {
        return res.status(400).json({
          error: "Cooling-off period: wait 24 hours before re-applying",
        });
      }
    }
  }

  // 3. Insert loan in 'verifying' state
  const { data, error } = await supabase
    .from("loans")
    .insert([{ user_id, amount, status: "verifying" }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json({
    ok: true,
    loan: data[0],
    message: "Application received. Verification will complete in 24 hours.",
  });
}
const { data: cooldowns, error } = await supabase
  .from("cooldowns")
  .select("end_time")
  .eq("user_id", userId)
  .order("end_time", { ascending: false })
  .limit(1);

if (error) throw error;

const active = cooldowns && cooldowns[0] && new Date(cooldowns[0].end_time) > new Date();
if (active) {
  return res.status(400).json({
    error: `You must wait until ${cooldowns[0].end_time} before reapplying.`
  });
}
