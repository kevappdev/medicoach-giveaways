import { createClient } from "@/lib/supabase/server";
import type { Giveaway } from "@/types/database";

export async function getActiveGiveaways(): Promise<Giveaway[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("giveaways")
    .select("*")
    .order("starts_at", { ascending: true });

  if (error) {
    console.error("Failed to load giveaways:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getGiveawayBySlug(
  slug: string,
): Promise<Giveaway | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("giveaways")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Failed to load giveaway:", error.message);
    return null;
  }

  return data;
}
