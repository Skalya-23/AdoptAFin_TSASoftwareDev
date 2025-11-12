-- Database schema for customization system (Updated to match actual structure)
-- This assumes you already have the adoptedFish and ownedAccessories tables

-- Ensure the adoptedFish table has a customizations column (JSONB)
-- If it doesn't exist, add it:
-- ALTER TABLE "adoptedFish" ADD COLUMN IF NOT EXISTS "customizations" JSONB;

-- Ensure the ownedAccessories table has the correct structure
-- Your existing table should have these columns:
-- - type (TEXT)
-- - accessory_id (TEXT) 
-- - fish_id (TEXT, can be NULL for general ownership)
-- - user_email (TEXT)

-- Create indexes for better performance if they don't exist
CREATE INDEX IF NOT EXISTS idx_adopted_fish_user_email 
ON "adoptedFish"(user_email);

CREATE INDEX IF NOT EXISTS idx_adopted_fish_customizations 
ON "adoptedFish" USING gin(customizations);

CREATE INDEX IF NOT EXISTS idx_owned_accessories_user_email 
ON "ownedAccessories"(user_email);

CREATE INDEX IF NOT EXISTS idx_owned_accessories_type 
ON "ownedAccessories"(type);

CREATE INDEX IF NOT EXISTS idx_owned_accessories_accessory_id 
ON "ownedAccessories"(accessory_id);

-- Enable Row Level Security (RLS) if not already enabled
ALTER TABLE "adoptedFish" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ownedAccessories" ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for adoptedFish (if not already existing)
-- Users can only see/modify their own fish

CREATE POLICY IF NOT EXISTS "Users can view their own adopted fish" 
ON "adoptedFish" FOR SELECT 
USING (auth.jwt() ->> 'email' = user_email);

CREATE POLICY IF NOT EXISTS "Users can update their own adopted fish" 
ON "adoptedFish" FOR UPDATE 
USING (auth.jwt() ->> 'email' = user_email)
WITH CHECK (auth.jwt() ->> 'email' = user_email);

-- Create RLS policies for ownedAccessories (if not already existing)
-- Users can only see/modify their own accessories

CREATE POLICY IF NOT EXISTS "Users can view their own accessories" 
ON "ownedAccessories" FOR SELECT 
USING (auth.jwt() ->> 'email' = user_email);

CREATE POLICY IF NOT EXISTS "Users can insert their own accessories" 
ON "ownedAccessories" FOR INSERT 
WITH CHECK (auth.jwt() ->> 'email' = user_email);

CREATE POLICY IF NOT EXISTS "Users can update their own accessories" 
ON "ownedAccessories" FOR UPDATE 
USING (auth.jwt() ->> 'email' = user_email)
WITH CHECK (auth.jwt() ->> 'email' = user_email);

CREATE POLICY IF NOT EXISTS "Users can delete their own accessories" 
ON "ownedAccessories" FOR DELETE 
USING (auth.jwt() ->> 'email' = user_email);

-- Sample data structure for testing
-- This shows how the customizations column should be structured in adoptedFish

/*
Example customizations JSONB structure for adoptedFish table:
{
  "hat": {
    "id": "ocean-cap",
    "icon": "cap", 
    "name": "Ocean Explorer Cap",
    "type": "cap",
    "color": "#3B82F6",
    "price": 8,
    "rarity": "common",
    "isUnlocked": false,
    "description": "Classic cap for underwater adventures and exploration",
    "unlockMethod": "purchase",
    "secondaryColor": "#1E40AF"
  },
  "accessory": {
    "id": "seashell-necklace",
    "icon": "necklace",
    "name": "Enchanted Seashell Necklace", 
    "type": "necklace",
    "color": "#FEF3C7",
    "price": 4,
    "rarity": "common",
    "isUnlocked": false,
    "description": "Beautiful necklace made from magical singing seashells",
    "unlockMethod": "purchase",
    "secondaryColor": "#F59E0B"
  },
  "customColors": {
    "glow": "#1d2730",
    "accent": "#575757",
    "primary": "#112730", 
    "secondary": "#406e7a"
  }
}

Example ownedAccessories records:
INSERT INTO "ownedAccessories" (type, accessory_id, fish_id, user_email) VALUES
('hat', 'ocean-cap', NULL, 'test@example.com'),
('accessory', 'seashell-necklace', NULL, 'test@example.com');
*/
