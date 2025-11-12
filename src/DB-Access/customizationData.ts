import { createClient } from '@/utils/supabase/client';
import { FishCustomization, CustomizationStore, Hat, Accessory } from '@/lib/types';

export interface CustomizationRecord {
  id: string;
  user_email: string;
  fish_id: string;
  customizations: FishCustomization;
}

export interface OwnedItemRecord {
  id: string;
  user_email: string;
  type: string; // 'hat' | 'accessory' | 'pattern' | 'trail'
  accessory_id: string;
  fish_id: string;
}

/**
 * Get a user's fish customization from the adoptedFish table
 */
export async function getFishCustomization(userEmail: string, fishId: string): Promise<FishCustomization | null> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('adoptedFish')
    .select('customizations')
    .eq('user_email', userEmail)
    .eq('id', fishId)
    .single();

  if (error) {
    console.error('Error fetching fish customization:', error);
    return null;
  }

  return data?.customizations || null;
}

/**
 * Save a fish's customization to the adoptedFish table
 */
export async function saveFishCustomization(
  userEmail: string, 
  fishId: string, 
  customization: FishCustomization
): Promise<boolean> {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('adoptedFish')
    .update({
      customizations: customization
    })
    .eq('user_email', userEmail)
    .eq('id', fishId);

  if (error) {
    console.error('Error saving fish customization:', error);
    return false;
  }

  return true;
}

/**
 * Get all customizations for a user's fish from adoptedFish table
 */
export async function getAllUserCustomizations(userEmail: string): Promise<CustomizationRecord[]> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('adoptedFish')
    .select('id, user_email, customizations')
    .eq('user_email', userEmail);

  if (error) {
    console.error('Error fetching user customizations:', error);
    return [];
  }

  return data?.map(item => ({
    id: item.id,
    user_email: item.user_email,
    fish_id: item.id,
    customizations: item.customizations
  })) || [];
}

/**
 * Get a user's owned customization items from ownedAccessories table
 */
export async function getUserCustomizationStore(userEmail: string): Promise<CustomizationStore> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('ownedAccessories')
    .select('*')
    .eq('user_email', userEmail);

  if (error) {
    console.error('Error fetching user customization store:', error);
    return {
      ownedHats: [],
      ownedAccessories: [],
      ownedPatterns: [],
      ownedTrails: []
    };
  }

  // Import the static data
  const { availableHats, availableAccessories, availablePatterns, availableTrails } = require('@/lib/customizationData');

  // Group items by type and merge with static data
  const ownedHats: Hat[] = [];
  const ownedAccessories: Accessory[] = [];
  const ownedPatterns: any[] = [];
  const ownedTrails: any[] = [];

  data?.forEach(item => {
    switch (item.type) {
      case 'hat':
        const hatData = availableHats.find((h: Hat) => h.id === item.accessory_id);
        if (hatData) {
          ownedHats.push({ ...hatData, isUnlocked: true });
        }
        break;
      case 'accessory':
        const accessoryData = availableAccessories.find((a: Accessory) => a.id === item.accessory_id);
        if (accessoryData) {
          ownedAccessories.push({ ...accessoryData, isUnlocked: true });
        }
        break;
      case 'pattern':
        const patternData = availablePatterns.find((p: any) => p.id === item.accessory_id);
        if (patternData) {
          ownedPatterns.push({ ...patternData, isUnlocked: true });
        }
        break;
      case 'trail':
        const trailData = availableTrails.find((t: any) => t.id === item.accessory_id);
        if (trailData) {
          ownedTrails.push({ ...trailData, isUnlocked: true });
        }
        break;
    }
  });

  return {
    ownedHats,
    ownedAccessories,
    ownedPatterns,
    ownedTrails
  };
}

/**
 * Add an owned item to user's customization store in ownedAccessories table
 */
export async function addOwnedCustomizationItem(
  userEmail: string,
  itemType: 'hat' | 'accessory' | 'pattern' | 'trail',
  itemId: string,
  purchasePrice: number
): Promise<boolean> {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('ownedAccessories')
    .insert({
      user_email: userEmail,
      type: itemType,
      accessory_id: itemId,
      fish_id: null // Since this is a general owned item, not specific to a fish
    });

  if (error) {
    console.error('Error adding owned customization item:', error);
    return false;
  }

  return true;
}

/**
 * Check if user owns a specific customization item
 */
export async function userOwnsCustomizationItem(
  userEmail: string,
  itemType: 'hat' | 'accessory' | 'pattern' | 'trail',
  itemId: string
): Promise<boolean> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('ownedAccessories')
    .select('id')
    .eq('user_email', userEmail)
    .eq('type', itemType)
    .eq('accessory_id', itemId)
    .single();

  if (error) {
    return false;
  }

  return !!data;
}

/**
 * Get user's customization store with full item details merged from static data
 */
export async function getFullCustomizationStore(userEmail: string): Promise<CustomizationStore> {
  // Import static data
  const { availableHats, availableAccessories } = await import('@/lib/customizationData');
  
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('ownedAccessories')
    .select('*')
    .eq('user_email', userEmail);

  if (error) {
    console.error('Error fetching user customization store:', error);
    return {
      ownedHats: [],
      ownedAccessories: [],
      ownedPatterns: [],
      ownedTrails: []
    };
  }

  const ownedItemIds = {
    hat: data?.filter(item => item.type === 'hat').map(item => item.accessory_id) || [],
    accessory: data?.filter(item => item.type === 'accessory').map(item => item.accessory_id) || [],
    pattern: data?.filter(item => item.type === 'pattern').map(item => item.accessory_id) || [],
    trail: data?.filter(item => item.type === 'trail').map(item => item.accessory_id) || [],
  };

  // Merge static data with ownership status
  const ownedHats = availableHats.filter(hat => 
    ownedItemIds.hat.includes(hat.id)
  ).map(hat => ({ ...hat, isUnlocked: true }));

  const ownedAccessories = availableAccessories.filter(accessory => 
    ownedItemIds.accessory.includes(accessory.id)
  ).map(accessory => ({ ...accessory, isUnlocked: true }));

  return {
    ownedHats,
    ownedAccessories,
    ownedPatterns: [], // TODO: implement when patterns are added
    ownedTrails: [] // TODO: implement when trails are added
  };
}

/**
 * Remove an owned item from user's customization store
 */
export async function removeOwnedCustomizationItem(
  userEmail: string,
  itemType: 'hat' | 'accessory' | 'pattern' | 'trail',
  itemId: string
): Promise<boolean> {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('ownedAccessories')
    .delete()
    .eq('user_email', userEmail)
    .eq('type', itemType)
    .eq('accessory_id', itemId);

  if (error) {
    console.error('Error removing owned customization item:', error);
    return false;
  }

  return true;
}

/**
 * Get user's customization purchase history
 */
export async function getCustomizationPurchaseHistory(userEmail: string): Promise<OwnedItemRecord[]> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('ownedAccessories')
    .select('*')
    .eq('user_email', userEmail)
    .order('id', { ascending: false });

  if (error) {
    console.error('Error fetching customization purchase history:', error);
    return [];
  }

  return data || [];
}
