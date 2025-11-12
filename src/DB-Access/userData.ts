"use server";

import { createClient } from "@/utils/supabase/server";
import { AdoptedFish, PaymentHistory } from "@/lib/types";
import * as turf from '@turf/turf';
import { readFile } from 'fs/promises';
import { join } from 'path';

// Cache for ocean geojson data
let oceanGeojson: any = null;

// Load ocean geojson data
async function loadOceanGeojson() {
  if (oceanGeojson) return oceanGeojson;
  
  try {
    const filePath = join(process.cwd(), 'public', 'ne_10m_ocean.geojson');
    const fileContent = await readFile(filePath, 'utf-8');
    oceanGeojson = JSON.parse(fileContent);
    return oceanGeojson;
  } catch (error) {
    console.error('Error loading ocean geojson:', error);
    return null;
  }
}

// Check if a point is in water
async function isWater(lng: number, lat: number): Promise<boolean> {
  const geojson = await loadOceanGeojson();
  if (!geojson) return true; // Default to water if no geojson data
  
  const pt = turf.point([lng, lat]);
  return geojson.features.some((feature: any) =>
    turf.booleanPointInPolygon(pt, feature)
  );
}

// Find the closest water point to a given coordinate
async function findClosestWater(lng: number, lat: number): Promise<{ lng: number, lat: number }> {
  const geojson = await loadOceanGeojson();
  if (!geojson) return { lng, lat }; // Return original if no geojson
  
  // If already in water, return original coordinates
  if (await isWater(lng, lat)) {
    return { lng, lat };
  }
  
  // Search in expanding circles to find water
  const searchRadiusKm = [1, 5, 10, 25, 50]; // Search radii in km
  
  for (const radius of searchRadiusKm) {
    const points = turf.circle([lng, lat], radius, { steps: 16 });
    
    for (const coord of points.geometry.coordinates[0]) {
      if (await isWater(coord[0], coord[1])) {
        return { lng: coord[0], lat: coord[1] };
      }
    }
  }
  
  // Fallback to nearest ocean if no water found nearby
  const oceanPoints = [
    { lng: -74.0060, lat: 40.7128 }, // Atlantic Ocean (near NYC)
    { lng: -118.2437, lat: 34.0522 }, // Pacific Ocean (near LA)
    { lng: -87.6298, lat: 41.8781 }, // Great Lakes (Chicago)
    { lng: -80.1918, lat: 25.7617 }, // Atlantic Ocean (near Miami)
  ];
  
  // Find the closest ocean point
  let closest = oceanPoints[0];
  let minDistance = turf.distance([lng, lat], [closest.lng, closest.lat]);
  
  for (const point of oceanPoints) {
    const distance = turf.distance([lng, lat], [point.lng, point.lat]);
    if (distance < minDistance) {
      minDistance = distance;
      closest = point;
    }
  }
  
  return closest;
}

// Update fish location with water validation
async function updateFishLocation(fishId: number, newLng: number, newLat: number): Promise<boolean> {
  try {
    // Ensure the new location is in water
    const waterLocation = await findClosestWater(newLng, newLat);
    
    const supabase = await createClient();
    const { error } = await supabase
      .from('adoptedFish')
      .update({ 
        x: waterLocation.lng, 
        y: waterLocation.lat 
      })
      .eq('id', fishId);
    
    if (error) {
      console.error('Error updating fish location:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in updateFishLocation:', error);
    return false;
  }
}

export const getUserFromSupabase = async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
};

export async function getCurrentUserEmail(): Promise<string | undefined> {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
        console.log('No user is currently signed in.');
        return undefined;
    }

    return data.user?.email;
}

export async function getPaymentHistory(email: string, limit: number | null): Promise<PaymentHistory[]> {
    const supabase = await createClient();
    let query = supabase
        .from('paymentHistory')
        .select()
        .eq('userEmail', email)
        .order('purchaseDate', { ascending: false });

    if (typeof limit === 'number') {
        query = query.limit(limit);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching payment history:', error);
        return [];
    }

    return data as PaymentHistory[];
}

export async function getAmountDonated(email: string) : Promise<number> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('paymentHistory')
        .select('amountPaid')
        .eq('userEmail', email)
        .eq('type', 'donated')

    if (error) {
        console.error('Error fetching amount donated:', error);
        return 0
    }

    const totalAmount = data.reduce((acc, donation) => acc + donation.amountPaid, 0);
    return totalAmount;
}

export async function getNumberFishAdopted(email: string) : Promise<number> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('adoptedFish')
        .select()
        .eq('user_email', email);

    if (error) {
    console.error('Error counting adopted fish rows:', error);
    return 0;
  }


    return data.length;
}

export async function getUserAdoptedFish(email: string): Promise<AdoptedFish[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('adoptedFish')
        .select()
        .eq('user_email', email);

    if (error) {
        console.error('Error fetching user adopted fish:', error);
        return [];
    }

    return data;
}

// Simulate fish movement (call this periodically)
export async function simulateFishMovement(email: string): Promise<void> {
  try {
    const fishList = await getUserAdoptedFish(email);
    
    for (const fish of fishList) {
      // Generate small random movement (within ~1km radius)
      const movementRadius = 0.01; // Degrees (roughly 1km)
      const randomLng = fish.x + (Math.random() - 0.5) * movementRadius;
      const randomLat = fish.y + (Math.random() - 0.5) * movementRadius;
      
      // Update location ensuring it stays in water
      await updateFishLocation(fish.id, randomLng, randomLat);
    }
  } catch (error) {
    console.error('Error simulating fish movement:', error);
  }
}

// Simulate small fish movement for frequent updates (call every second)
export async function simulateSmallFishMovement(email: string): Promise<void> {
  try {
    const fishList = await getUserAdoptedFish(email);
    
    for (const fish of fishList) {
      // Generate very small random movement (within ~50m radius)
      const movementRadius = 0.0005; // Degrees (roughly 50 meters)
      const randomLng = fish.x + (Math.random() - 0.5) * movementRadius;
      const randomLat = fish.y + (Math.random() - 0.5) * movementRadius;
      
      // Update location ensuring it stays in water
      await updateFishLocation(fish.id, randomLng, randomLat);
    }
  } catch (error) {
    console.error('Error simulating small fish movement:', error);
  }
}

// Validate and fix all fish locations (run this as a maintenance function)
export async function validateAllFishLocations(email: string): Promise<void> {
  try {
    const fishList = await getUserAdoptedFish(email);
    
    for (const fish of fishList) {
      const isInWater = await isWater(fish.x, fish.y);
      
      if (!isInWater) {
        console.log(`Fish ${fish.name} is on land, moving to water...`);
        await updateFishLocation(fish.id, fish.x, fish.y);
      }
    }
  } catch (error) {
    console.error('Error validating fish locations:', error);
  }
}

// Export the water validation functions for use in other parts of the app
export { isWater, findClosestWater, updateFishLocation };