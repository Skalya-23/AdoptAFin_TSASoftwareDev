'use client';

import React, { useEffect, useState } from 'react';
import { getCurrentUserEmail } from '@/DB-Access/userData';
import { fetchAdoptedFish } from '@/DB-Access/fetchData';
import { Fish } from '@/lib/types';
import { Aquarium } from '@/components/Aquarium'; // your long visual component

export const ClientAquariumWrapper = () => {
  const [fish, setFish] = useState<Fish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFish = async () => {
      const email = await getCurrentUserEmail();
      if (!email) {
        console.warn('🐟 No email found, user not signed in');
        setLoading(false);
        return;
      }

      const adopted = await fetchAdoptedFish(email);
      setFish(adopted || []);
      setLoading(false);
    };

    loadFish();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p className="animate-pulse text-slate-300">Loading your aquarium...</p>
      </div>
    );
  }

  return <Aquarium fish={fish} />;
};
