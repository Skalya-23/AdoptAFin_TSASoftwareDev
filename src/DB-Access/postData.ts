import { createClient } from "@supabase/supabase-js";
import { fishData } from "@/lib/fishData";
import { FishCustomization } from "@/lib/types";
import { findClosestWater, isWater } from "./userData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Function to generate random ocean coordinates
async function generateRandomOceanCoordinates(): Promise<{
  lng: number;
  lat: number;
}> {
  // Define common ocean areas around the world
  const oceanAreas = [
    // Pacific Ocean
    { minLng: -180, maxLng: -120, minLat: -40, maxLat: 40 },
    { minLng: 120, maxLng: 180, minLat: -40, maxLat: 40 },

    // Atlantic Ocean
    { minLng: -80, maxLng: -10, minLat: -40, maxLat: 60 },

    // Indian Ocean
    { minLng: 40, maxLng: 120, minLat: -40, maxLat: 30 },

    // Arctic Ocean
    { minLng: -180, maxLng: 180, minLat: 70, maxLat: 85 },

    // Southern Ocean
    { minLng: -180, maxLng: 180, minLat: -60, maxLat: -40 },
  ];

  // Try to find a valid ocean coordinate
  for (let attempts = 0; attempts < 50; attempts++) {
    // Pick a random ocean area
    const area = oceanAreas[Math.floor(Math.random() * oceanAreas.length)];

    // Generate random coordinates within that area
    const lng = Math.random() * (area.maxLng - area.minLng) + area.minLng;
    const lat = Math.random() * (area.maxLat - area.minLat) + area.minLat;

    // Check if it's actually in water
    if (await isWater(lng, lat)) {
      return { lng, lat };
    }
  }

  // Fallback to known ocean points if random generation fails
  const fallbackOceanPoints = [
    { lng: -74.006, lat: 40.7128 }, // Atlantic Ocean (near NYC)
    { lng: -118.2437, lat: 34.0522 }, // Pacific Ocean (near LA)
    { lng: -80.1918, lat: 25.7617 }, // Atlantic Ocean (near Miami)
    { lng: 139.6917, lat: 35.6895 }, // Pacific Ocean (near Tokyo)
    { lng: -9.1427, lat: 38.7223 }, // Atlantic Ocean (near Lisbon)
    { lng: 151.2093, lat: -33.8688 }, // Pacific Ocean (near Sydney)
  ];

  const randomPoint =
    fallbackOceanPoints[Math.floor(Math.random() * fallbackOceanPoints.length)];

  // Ensure this fallback point is in water, or find the closest water
  return await findClosestWater(randomPoint.lng, randomPoint.lat);
}

export async function registerDonation(
  amount_donated: number,
  user_email: string
): Promise<string> {
  try {
    const details = JSON.stringify([
      {
        name: "One-time Donation",
        quantity: 1,
        price: amount_donated,
      },
    ]);

    const { error } = await supabase.from("paymentHistory").insert([
      {
        userEmail: user_email,
        amountPaid: amount_donated,
        purchaseDate: new Date().toISOString(),
        type: "donated",
        details: details,
      },
    ]);

    if (error) {
      console.error("Error inserting donation record:", error);
      return "Error inserting donation record";
    }

    return "Donation record inserted successfully";
  } catch (error) {
    console.error("Error inserting donation record:", error);
    return "Error inserting donation record";
  }
}

export async function registerEggPurchase(
  user_email: string,
  image: string,
  price: number,
  quantity: number,
  type: string,
  item: string,
  rarity: string
): Promise<string> {
  try {
    for (let i = 0; i < quantity; i++) {
      const { error } = await supabase.from("eggs").insert([
        {
          userEmail: user_email,
          name: item,
          rarity: rarity,
          image: image,
          price: price,
          quantity: quantity,
          type: type,
          item: item,
          hatched: "false",
        },
      ]);

      if (error) {
        console.error("Error inserting egg purchase record:", error);
        return "Error inserting egg purchase record";
      }
    }

    return "Egg purchase record inserted successfully";
  } catch (error) {
    console.error("Error inserting egg purchase record:", error);
    return "Error inserting egg purchase record";
  }
}

export async function hatchEgg(
  user_email: string,
  name: string
): Promise<string> {
  try {
    // Step 1: Get ONE unhatched egg for that user with this name
    const { data: eggs, error: fetchError } = await supabase
      .from("eggs")
      .select("id")
      .eq("userEmail", user_email)
      .eq("name", name)
      .eq("hatched", "FALSE")
      .limit(1);

    if (fetchError) {
      console.error("Error fetching egg to hatch:", fetchError);
      return "Error finding egg to hatch";
    }

    if (!eggs || eggs.length === 0) {
      return "No matching unhatched egg found";
    }

    const eggId = eggs[0].id;

    // Step 2: Update that specific egg
    const { error: updateError } = await supabase
      .from("eggs")
      .update({ hatched: "TRUE" })
      .eq("id", eggId);

    if (updateError) {
      console.error("Error updating egg status:", updateError);
      return "Error marking egg as hatched";
    }

    return "Egg successfully marked as hatched";
  } catch (error) {
    console.error("Unexpected error hatching egg:", error);
    return "Unexpected error hatching egg";
  }
}

export async function registerAdoptedFish(
  userEmail: string,
  fishNameFromEgg: string
) {
  const cleanName = fishNameFromEgg.replace(/\s*Egg\s*/gi, "").trim();

  const fish = fishData.find((f) =>
    f.name.toLowerCase().includes(cleanName.toLowerCase())
  );

  if (!fish) {
    console.error("No matching fish found for:", cleanName);
    return { error: "Fish not found" };
  }

  // Generate random ocean coordinates for the fish
  const oceanCoordinates = await generateRandomOceanCoordinates();

  setTimeout(async () => {
    const { error } = await supabase.from("adoptedFish").insert({
      user_email: userEmail,
      fish_id: fish.id,
      name: fish.name,
      species: fish.species,
      rarity: fish.rarity,
      is_unlocked: fish.isUnlocked,
      price: fish.price,
      size: fish.size,
      size_details: fish.sizeDetails,
      description: fish.description,
      fun_fact: fish.fun_fact,
      habitat: fish.habitat,
      distribution: fish.distribution,
      temperature_range: fish.temperature_range,
      diet: fish.diet,
      max_length: fish.max_length,
      max_weight: fish.max_weight,
      lifespan: fish.lifespan,
      conservation_status: fish.conservation_status,
      conservation_details: fish.conservation_details,
      conservation_efforts: fish.conservationEfforts,
      how_to_help: fish.howToHelp,
      behavior_description: fish.behaviorDescription,
      social_behavior: fish.social_behavior,
      reproduction: fish.reproduction,
      threats: fish.threats,
      swim_pattern: fish.swim_pattern,
      depth_range: fish.depth_range,
      real_image: fish.realImage,
      colors: {
        primary: fish.colors.primary,
        secondary: fish.colors.secondary,
        accent: fish.colors.accent,
        glow: fish.colors.glow,
      },
      x: oceanCoordinates.lng,
      y: oceanCoordinates.lat,
    });

    if (error) {
      console.error("Failed to save fish adoption:", error.message);
      return { error };
    }
  }, 500);

  return { success: true };
}

export async function saveFishCustomization(
  fishId: string,
  userEmail: string,
  customization: FishCustomization
) {
  const { error } = await supabase
    .from("adoptedFish")
    .update({ customization })
    .eq("fish_id", fishId)
    .eq("user_email", userEmail); // use both to uniquely target the row

  console.log(
    "used fishId:",
    fishId,
    "userEmail:",
    userEmail,
    "customization:",
    customization
  );

  if (error) {
    console.error("Supabase update error:", error);
    return { error };
  }

  return { success: true };
}

export async function registerEggPurchaseHistory({
  userEmail,
  item,
}: {
  userEmail: string;
  item: {
    name: string;
    price: number;
    quantity: number;
  };
}): Promise<string> {
  try {
    const { error } = await supabase.from("paymentHistory").insert([
      {
        userEmail,
        fishAdopted: [
          {
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          },
        ],
        purchaseDate: new Date().toISOString(),
        amountPaid: item.price * item.quantity,
        adoptedOrDonated: "adopted",
      },
    ]);

    // if (error) {
    //   console.error("Error inserting egg purchase record:", error);
    //   return "Error inserting egg purchase record";
    // }

    return "Egg purchase recorded successfully";
  } catch (err) {
    console.error("Unexpected error inserting egg purchase:", err);
    return "Unexpected error inserting egg purchase";
  }
}
