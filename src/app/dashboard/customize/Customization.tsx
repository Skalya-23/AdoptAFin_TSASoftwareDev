'use client';

import React, { useEffect, useState } from 'react';
import { FishCustomizationPage } from '@/components/FishCustomizationPage';
import { fishData } from '@/lib/fishData';
import { availableHats, availableAccessories, availablePatterns, availableTrails } from '@/lib/customizationData';
import { Fish, CustomizationStore, FishCustomization, AdoptedFish } from '@/lib/types';
import { WalletBalance } from '@/DB-Access/walletData';
import { loveYaFont } from '@/lib/fonts';

const CustomizePage: React.FC<{
  fish?: AdoptedFish[];
  userBalance?: WalletBalance;
  userEmail?: string;
  customizationStore?: CustomizationStore;
}> = ({
  fish,
  userBalance,
  userEmail,
  customizationStore: initialCustomizationStore
}) => {
  const [adoptedFish, setAdoptedFish] = useState<AdoptedFish[]>(fish || []);
  const [customizationStore, setCustomizationStore] = useState<CustomizationStore>(
    initialCustomizationStore || {
      ownedHats: [],
      ownedAccessories: [],
      ownedPatterns: [],
      ownedTrails: [],
    }
  );

  const [walletBalance, setWalletBalance] = useState<WalletBalance>(userBalance || {
    games_balance: 0,
    paid_balance: 0,
    total_balance: 0
  });

  useEffect(() => {
    // Update customization store if new data is passed
    if (initialCustomizationStore) {
      setCustomizationStore(initialCustomizationStore);
    }
  }, [initialCustomizationStore]);

  const handleSaveCustomization = async (fishId: string, customization: FishCustomization) => {
    // Update local state immediately for responsive UI
    setAdoptedFish(prev =>
      prev.map(fish =>
        fish.id.toString() === fishId ? { ...fish, customizations: customization } : fish
      )
    );

    // Save to database
    if (userEmail) {
      try {
        const response = await fetch('/api/save-customization', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userEmail,
            fishId,
            customization
          }),
        });

        if (!response.ok) {
          console.error('Failed to save customization');
        }
      } catch (error) {
        console.error('Error saving customization:', error);
      }
    }
  };

  const handleUnlockItem = async (
    itemType: 'hat' | 'accessory' | 'pattern' | 'trail',
    itemId: string,
    cost: number
  ) => {
    // Check if user has enough balance
    if (walletBalance.total_balance < cost) {
      console.error('Insufficient balance');
      return;
    }

    if (!userEmail) {
      console.error('No user email available');
      return;
    }

    try {
      console.log('Purchasing item:', { itemType, itemId, cost, userEmail });
      
      // Make API call to purchase the item
      const response = await fetch('/api/purchase-customization', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail,
          itemType,
          itemId
        }),
      });

      console.log('Purchase response status:', response.status);
      const result = await response.json();
      console.log('Purchase result:', result);
      
      if (result.success) {
        // Update local wallet balance
        setWalletBalance(result.newBalance);
        
        // Update customization store
        setCustomizationStore(prev => {
          const updated = { ...prev };

          const addIfNotOwned = (arr: any[], item: any) => {
            if (!arr.some(i => i.id === item.id)) arr.push(item);
          };

          switch (itemType) {
            case 'hat':
              const hat = availableHats.find(h => h.id === itemId);
              if (hat) addIfNotOwned(updated.ownedHats, { ...hat, isUnlocked: true });
              break;
            case 'accessory':
              const accessory = availableAccessories.find(a => a.id === itemId);
              if (accessory) addIfNotOwned(updated.ownedAccessories, { ...accessory, isUnlocked: true });
              break;
            case 'pattern':
              const pattern = availablePatterns.find(p => p.id === itemId);
              if (pattern) addIfNotOwned(updated.ownedPatterns, { ...pattern, isUnlocked: true });
              break;
            case 'trail':
              const trail = availableTrails.find(t => t.id === itemId);
              if (trail) addIfNotOwned(updated.ownedTrails, { ...trail, isUnlocked: true });
              break;
          }

          return updated;
        });
        
        console.log('Purchase successful!');
      } else {
        console.error('Purchase failed:', result.error);
      }
    } catch (error) {
      console.error('Error purchasing item:', error);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-900 text-white ${loveYaFont.className}`}>
      <FishCustomizationPage
        fish={adoptedFish}
        customizationStore={customizationStore}
        onBack={() => window.history.back()}
        onSaveCustomization={handleSaveCustomization}
        onUnlockItem={handleUnlockItem}
        playerBalance={walletBalance.total_balance}
        walletBalance={walletBalance}
        // userEmail={userEmail}
      />
    </div>
  );
};

export default CustomizePage;
