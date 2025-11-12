# Customization System - Updated Database Integration

## Overview
The customization system has been updated to work with your actual database structure:

### Database Structure

#### 1. `adoptedFish` Table
- **`customizations` column (JSONB)** - Stores what each fish is currently wearing
- Contains the complete customization object with hat, accessory, and custom colors

#### 2. `ownedAccessories` Table  
- **`type`** - Type of item ('hat', 'accessory', 'pattern', 'trail')
- **`accessory_id`** - ID of the specific item
- **`fish_id`** - Associated fish (can be NULL for general ownership)
- **`user_email`** - Owner of the item

## Data Flow

### 1. Fish Customization Storage
```json
// Stored in adoptedFish.customizations column
{
  "hat": {
    "id": "ocean-cap",
    "name": "Ocean Explorer Cap",
    "type": "cap",
    "color": "#3B82F6",
    "price": 8,
    "rarity": "common",
    "description": "Classic cap for underwater adventures",
    "unlockMethod": "purchase",
    "secondaryColor": "#1E40AF"
  },
  "accessory": {
    "id": "seashell-necklace", 
    "name": "Enchanted Seashell Necklace",
    "type": "necklace",
    "color": "#FEF3C7",
    "price": 4,
    "rarity": "common",
    "description": "Beautiful magical seashell necklace",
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
```

### 2. Item Ownership Storage
```sql
-- Stored in ownedAccessories table
INSERT INTO "ownedAccessories" (type, accessory_id, fish_id, user_email) VALUES
('hat', 'ocean-cap', NULL, 'user@example.com'),
('accessory', 'seashell-necklace', NULL, 'user@example.com');
```

## Updated Functions

### Core Database Functions in `/DB-Access/customizationData.ts`

1. **`getFishCustomization(userEmail, fishId)`**
   - Reads from `adoptedFish.customizations` 
   - Returns the fish's current customization

2. **`saveFishCustomization(userEmail, fishId, customization)`**
   - Updates `adoptedFish.customizations`
   - Saves what the fish is currently wearing

3. **`getFullCustomizationStore(userEmail)`**
   - Reads from `ownedAccessories` table
   - Merges with static item data from `customizationData.ts`
   - Returns full details of owned items

4. **`addOwnedCustomizationItem(userEmail, itemType, itemId, price)`**
   - Adds new record to `ownedAccessories`
   - Called when user purchases an item

## API Endpoints

### `/api/purchase-customization` (POST)
```typescript
// Request
{
  "userEmail": "user@example.com",
  "itemType": "hat", 
  "itemId": "ocean-cap"
}

// Response
{
  "success": true,
  "message": "Successfully purchased Ocean Explorer Cap!",
  "newBalance": 42.00,
  "item": { /* full item details */ }
}
```

### `/api/save-customization` (POST)
```typescript
// Request
{
  "userEmail": "user@example.com",
  "fishId": "123",
  "customization": {
    "hat": { /* hat object */ },
    "accessory": { /* accessory object */ },
    "customColors": { /* colors object */ }
  }
}

// Response
{
  "success": true,
  "message": "Customization saved successfully!"
}
```

### `/api/customization-store` (GET)
```typescript
// Request: GET /api/customization-store?userEmail=user@example.com

// Response
{
  "success": true,
  "customizationStore": {
    "ownedHats": [/* array of owned hats with full details */],
    "ownedAccessories": [/* array of owned accessories */],
    "ownedPatterns": [],
    "ownedTrails": []
  }
}
```

## Integration with Frontend

### How the Customization Page Works

1. **Page Load**
   - Fetches user's owned items from `ownedAccessories`
   - Loads fish with existing customizations from `adoptedFish.customizations`
   - Displays available items based on ownership

2. **Item Purchase**
   - User clicks "Buy" on hat/accessory
   - API deducts money from wallet
   - Adds item to `ownedAccessories` table
   - UI updates to show item as owned

3. **Fish Customization**
   - User selects hat/accessory for fish
   - Customization auto-saves to `adoptedFish.customizations`
   - Fish preview updates in real-time
   - Color changes also auto-save

4. **Data Persistence**
   - All changes are automatically saved to database
   - No manual save required
   - Real-time sync between UI and database

## Key Features

✅ **Seamless Integration** - Works with your existing database schema
✅ **Real-time Auto-save** - Customizations save automatically
✅ **Wallet Integration** - Purchases deduct from user's wallet balance
✅ **Item Ownership** - Tracks what users have purchased
✅ **Fish-specific Customization** - Each fish can have unique appearance
✅ **Color Variations** - Custom color options with brightness/darkness controls
✅ **Security** - Row Level Security ensures data isolation

## Setup Instructions

1. **Run the SQL Schema** (if needed)
   ```sql
   -- Copy from database-schema-customization-updated.sql
   -- This adds indexes and RLS policies
   ```

2. **Verify Database Structure**
   - Ensure `adoptedFish` has `customizations` JSONB column
   - Ensure `ownedAccessories` has: `type`, `accessory_id`, `fish_id`, `user_email`

3. **Test the System**
   - Load customization page
   - Purchase items (requires wallet balance)
   - Customize fish appearance
   - Verify data persists in database

The system is now fully compatible with your database structure and ready for use! 🎣✨
