"use server";
import { createClient } from "@/utils/supabase/server";
import { AdoptedFish } from "@/lib/types";
import { PostgrestSingleResponse } from "@supabase/supabase-js";

export async function getFishByName(fish: AdoptedFish) : Promise<AdoptedFish | null> {
    const name = fish.name;

    const supabase = await createClient();

    const { data: newFish }: PostgrestSingleResponse<AdoptedFish> = await supabase
        .from("fish")
        .select()
        .eq("name", name)
        .single();

  console.log(`Fetching fish by name: ${name}`);

    return newFish;
}

export async function importFish(): Promise<{ data: AdoptedFish[] | null, error: string | null }> {
  const supabase = await createClient();
  const user = await supabase.auth.getUser();
  const userEmail = user.data.user?.email;

  const { data: fish, error } = await supabase
      .from("adoptedfish")
      .select()
      .eq("user_email", userEmail);

  if (error || !fish) {
    return { data: null, error: error?.message || "No fish found." };
  }

  const myFish: AdoptedFish[] = [];
  for (const f of fish) {
    const newFish = await getFishByName(f); // this might not return anything
    if (newFish) {
      myFish.push({
        ...newFish,
        x: f.x,
        y: f.y
      });
    }
  }

  return { data: myFish, error: null };
}

// export async function fetchFeaturedFish() : Promise<(FishProps | null)[] | null> {
//     const supabase = await createClient();

//     const { data: fish }: PostgrestSingleResponse<FeaturedFishProps[]> = await supabase
//         .from("featuredFish")
//         .select()

//     if (!fish) {
//         return null;
//     }

//     const featuredFish: (FishProps | null)[] = []

//     for (const f of fish) {
//         const newFish = await getFishById(f);
//         featuredFish.push(newFish);
//     }

//     return featuredFish;
// }

// export const importFish = async () => {
//   const supabase = await createClient();
//   const user = supabase.auth.getUser();

//   if (!(await user).data.user) {
//     console.log('No user is currently signed in.');
//     return { data: null, error: 'No user is currently signed in.' };
//   }

//   const userEmail = (await user).data.user?.email;

//   const { data, error } = await supabase
//     .from('UsersAdoptedFish')
//     .select('*')
//     .eq('user_email', userEmail);

//   if (error) {
//     console.error('Error fetching fish:', error);
//     return { data: null, error: error.message };
//   }

//   return { data, error: null };
// };

export const importAllFish = async () => {
  const supabase = await createClient();
  const user = supabase.auth.getUser();

  if (!(await user).data.user) {
    console.log('No user is currently signed in.');
    return { data: null, error: 'No user is currently signed in.' };
  }

  const { data, error } = await supabase
    .from('fish')
    .select('*')

  if (error) {
    console.error('Error fetching fish:', error);
    return { data: null, error: error.message };
  }

  return { data, error: null };
};

export const importDonations = async () => {
  const supabase = await createClient();
  const user = supabase.auth.getUser();

  if (!(await user).data.user) {
    console.log('No user is currently signed in.');
    return { data: null, error: 'No user is currently signed in.' };
  }

  const userEmail = (await user).data.user?.email;

  const { data, error } = await supabase
    .from('donations')
    .select('*')
    .eq('user_email', userEmail);

  if (error) {
    console.error('Error fetching donations:', error);
    return { data: null, error: error.message };
  }

  return { data, error: null };
};