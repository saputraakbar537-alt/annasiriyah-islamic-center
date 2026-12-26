import { supabase } from "./supabase.js";


export async function loadUnits() {
  const { data, error } = await supabase
    .from("organization_units")
    .select("id, code, name, unit_type, description, is_active, logo_url, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}
// =====================================
// PENGATURAN LATAR BELAKANG BERANDA
// =====================================

export async function loadHomepageSettings() {
  const { data, error } = await supabase
    .from("website_settings")
    .select("setting_key, setting_value")
    .in("setting_key", [
      "homepage_hero_background",
      "homepage_hero_overlay"
    ]);

  if (error) throw error;

  return Object.fromEntries(
    (data || []).map(item => [
      item.setting_key,
      item.setting_value
    ])
  );
}

export async function loadStaff() {
  const { data, error } = await supabase
    .from("staff_directory")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function loadAnnouncements() {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function submitInformationRequest(payload) {
  // Tanpa .select(): pengunjung publik boleh mengirim, tetapi tidak boleh membaca
  const { error } = await supabase
    .from("information_requests")
    .insert([{
      requester_name: payload.requester_name,
      contact_info: payload.contact_info,
      unit_target: payload.unit_target,
      subject: payload.subject,
      message: payload.message
    }]);

  if (error) throw error;
}

// Mengambil data struktur kepemimpinan yang aktif
export async function loadLeadership() {
  const { data, error } = await supabase
    .from("leadership_profiles")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function loadPrograms() {
  const { data, error } = await supabase
    .from("programs")
    .select(`
      id,
      title,
      summary,
      program_type,
      sort_order
    `)
    .eq("is_published", true)
    .or("is_archived.is.null,is_archived.eq.false")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}
// =====================================
// MEMUAT KONTAK DAN LOKASI
// =====================================

export async function loadContactItems() {
  const { data, error } = await supabase
    .from("contact_items")
    .select("id, category, label, value, url, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Gagal memuat kontak:", error);
    throw error;
  }

  return data || [];
}
// =====================================
// MEMUAT FOTO SELAMAT DATANG
// =====================================

export async function loadHomepageSlides() {
  const { data, error } = await supabase
    .from("homepage_slides")
    .select("id, title, caption, image_url, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Gagal memuat foto Selamat Datang:", error);
    throw error;
  }

  return data || [];
}
