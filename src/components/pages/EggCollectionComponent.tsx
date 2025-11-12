'use client';

import React, { useEffect, useState } from 'react';
import { EggCollectionPage } from '@/components/EggCollectionPage';
import HatchingAnimation from '@/components/effects/HatchingAnimation';
import { eggData } from '@/lib/eggData';
import { EggType, Creature } from '@/lib/types';
import { fetchUnhatchedEggs } from '@/DB-Access/fetchData';
import { hatchEgg, registerAdoptedFish } from '@/DB-Access/postData';
import { getCurrentUserEmail } from '@/DB-Access/userData';

const ClientEggCollection: React.FC = () => {
  const [ownedEggs, setOwnedEggs] = useState<EggType[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [hatchingEgg, setHatchingEgg] = useState<EggType | null>(null);
  const [showHatching, setShowHatching] = useState(false);

  useEffect(() => {
    const fetchEggs = async () => {
      const email = await getCurrentUserEmail();
      if (email) {
        setUserEmail(email);
        const eggs = await fetchUnhatchedEggs(email);
        setOwnedEggs(eggs);
        console.log('Fetched eggs:', eggs);
      }
    };
    fetchEggs();
  }, []);

  const handleHatchEgg = (egg: EggType) => {
    setHatchingEgg(egg);
    setShowHatching(true);
  };

  const handleHatchingComplete = async (creature: Creature) => {
    setOwnedEggs(prev => prev.filter(e => e.id !== hatchingEgg?.id));

    if (userEmail) {
      await hatchEgg(userEmail, hatchingEgg?.name || '');
      await registerAdoptedFish(userEmail, creature.name);
      console.log("🎉 Fish adoption registered for:", creature.name);
    }

    setShowHatching(false);
    setHatchingEgg(null);
  };

  const handleHatchingClose = () => {
    setShowHatching(false);
    setHatchingEgg(null);
  };

  const baseType = hatchingEgg?.name?.replace(/\s*Egg$/, '').trim();
  const fullEgg = eggData.find(e => e.type === baseType);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <EggCollectionPage
        ownedEggs={ownedEggs}
        onHatchEgg={handleHatchEgg}
        onBackToShop={() => window.location.href = '/adopt' }
      />

      {showHatching && fullEgg && (
        <HatchingAnimation
          egg={fullEgg}
          onComplete={handleHatchingComplete}
          onClose={handleHatchingClose}
        />
      )}
    </div>
  );
};

export default ClientEggCollection;