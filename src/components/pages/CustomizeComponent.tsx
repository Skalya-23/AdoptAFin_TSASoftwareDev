// components/pages/ClientCustomize.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { FishCustomizationPage } from '@/components/FishCustomizationPage';
import { availableHats, availableAccessories, availablePatterns, availableTrails } from '@/lib/customizationData';
import { Fish, CustomizationStore, FishCustomization } from '@/lib/types';
import { fetchAdoptedFish } from '@/DB-Access/fetchData';
import { getCurrentUserEmail } from '@/DB-Access/userData';
import { saveFishCustomization } from '@/DB-Access/postData';

const ClientCustomize: React.FC = () => {
  const [adoptedFish, setAdoptedFish] = useState<Fish[]>([]);
  const [customizationStore, setCustomizationStore] = useState<CustomizationStore>({
    ownedHats: [],
    ownedAccessories: [],
    ownedPatterns: [],
    ownedTrails: [],
  });

  const [points, setPoints] = useState(5000);

  useEffect(() => {
    const loadFish = async () => {
      const email = await getCurrentUserEmail();
      if (!email) return;

      const adopted = await fetchAdoptedFish(email);
      setAdoptedFish(adopted);

      setCustomizationStore({
        ownedHats: availableHats.filter(h => h.isUnlocked),
        ownedAccessories: availableAccessories.filter(a => a.isUnlocked),
        ownedPatterns: availablePatterns.filter(p => p.isUnlocked),
        ownedTrails: availableTrails.filter(t => t.isUnlocked),
      });
    };

    loadFish();
  }, []);

  const handleSaveCustomization = async (fishId: string, customization: FishCustomization) => {
    const fish = adoptedFish.find(f => f.id === fishId);
    if (!fish) return;

    const slugId = fish.name.toLowerCase().replace(/\s+/g, '-');
    setAdoptedFish(prev => prev.map(f => f.id === fishId ? { ...f, customization } : f));

    const email = await getCurrentUserEmail();
    if (!email) return;

    const result = await saveFishCustomization(slugId, email, customization);
    if (result.error) {
      console.error("❌ Failed to auto-save customization:", result.error);
    }
  };

  const handleUnlockItem = (
    itemType: 'hat' | 'accessory' | 'pattern' | 'trail',
    itemId: string,
    cost: number
  ) => {
    const pointCost = cost * 200;
    if (points < pointCost) return;

    setPoints(prev => prev - pointCost);

    setCustomizationStore(prev => {
      const updated = { ...prev };
      const addIfNotOwned = (arr: any[], item: any) => {
        if (!arr.some(i => i.id === item.id)) arr.push(item);
      };

      switch (itemType) {
        case 'hat':
          const hat = availableHats.find(h => h.id === itemId);
          if (hat) addIfNotOwned(updated.ownedHats, hat);
          break;
        case 'accessory':
          const accessory = availableAccessories.find(a => a.id === itemId);
          if (accessory) addIfNotOwned(updated.ownedAccessories, accessory);
          break;
        case 'pattern':
          const pattern = availablePatterns.find(p => p.id === itemId);
          if (pattern) addIfNotOwned(updated.ownedPatterns, pattern);
          break;
        case 'trail':
          const trail = availableTrails.find(t => t.id === itemId);
          if (trail) addIfNotOwned(updated.ownedTrails, trail);
          break;
      }

      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white pt-24">
      <FishCustomizationPage
        fish={adoptedFish}
        customizationStore={customizationStore}
        onBack={() => window.history.back()}
        onSaveCustomization={handleSaveCustomization}
        onUnlockItem={handleUnlockItem}
        playerBalance={parseFloat((points / 200).toFixed(2))}
      />
    </div>
  );
};

export default ClientCustomize;
