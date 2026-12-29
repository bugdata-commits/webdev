import { supabase } from "@/lib/supabase";

const TABLE = "bugdata_website_leads";

export async function createLead(values) {
  const payload = {
    full_name: String(values.full_name || "").trim(),
    business_name: String(values.business_name || "").trim(),
    email: String(values.email || "").trim().toLowerCase(),
    phone: String(values.phone || "").trim(),
    service_interest: String(values.service_interest || "").trim(),
    message: String(values.message || "").trim(),
    bottleneck: String(values.bottleneck || "").trim(),
    team_size: String(values.team_size || "").trim(),
    source: values.source === "diagnosis" ? "diagnosis" : "contact",
    status: "new",
    admin_notes: "",
  };
  const { data, error } = await supabase.from(TABLE).insert(payload).select("id").single();
  if (error) throw error;
  return data;
}

export async function listLeads() {
  const { data, error } = await supabase.from(TABLE).select("*").order("created_at", { ascending: false }).limit(200);
  if (error) throw error;
  return data ?? [];
}

export async function updateLead(id, changes) {
  const { data, error } = await supabase.from(TABLE).update({
    status: changes.status,
    admin_notes: changes.admin_notes,
  }).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteLead(id) {
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw error;
}
