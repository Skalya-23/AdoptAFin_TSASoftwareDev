import { Fish } from "@/lib/types";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function fetchUnhatchedEggs(email: string) {
  try {
    const { data, error } = await supabase
      .from("eggs")
      .select("*")
      .eq("userEmail", email)
      .eq("hatched", "FALSE");

    if (error) {
      throw error;
    }
    console.log("Fetched unhatched eggs:", data);
    return data || [];
  } catch (error) {
    console.error("Error fetching unhatched eggs:", error);
    return [];
  }
}

export async function fetchHatchedEggs(email: string) {
  try {
    const { data, error } = await supabase
      .from("eggs")
      .select("*")
      .eq("userEmail", email)
      .eq("hatched", "TRUE");

    if (error) {
      throw error;
    }
    console.log("Fetched hatched eggs:", data);
    return data || [];
  } catch (error) {
    console.error("Error fetching hatched eggs:", error);
    return [];
  }
}

export async function fetchAdoptedFish(userEmail: string): Promise<Fish[]> {
  const { data, error } = await supabase
    .from('adoptedFish')
    .select('*')
    .eq('user_email', userEmail);

  if (error) {
    console.error('Error fetching adopted fish:', error);
    return [];
  }

  return data as Fish[];
}

export async function fetchOwnedAccessories() {
  const { data: userData, error: userError } = await supabase.auth.getUser()

  if (userError || !userData?.user) {
    console.error('Error fetching user:', userError?.message || 'User not logged in')
    return []
  }

  const userId = userData.user.id

  const { data, error } = await supabase
    .from('owned_accessories')
    .select('*')
    .eq('user_id', userId)

  if (error) {
    console.error('Error fetching owned accessories:', error.message)
    return []
  }

  return data
}