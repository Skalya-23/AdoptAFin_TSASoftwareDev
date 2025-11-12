import { ClientAquariumWrapper } from '@/components/pages/AquariumWrapper';
// import React, { useEffect, useState } from 'react';
// import { Fish } from '@/lib/types';
// import { getCurrentUserEmail } from '@/DB-Access/userData';
// import { fetchAdoptedFish } from '@/DB-Access/fetchData';
import { NavbarWrapper } from '@/components/navbar-wrapper';

const AquariumPage: React.FC = () => {
  // const [adoptedFish, setAdoptedFish] = useState<Fish[]>([]);

  // useEffect(() => {
  //   const fetchFish = async () => {
  //     const email = await getCurrentUserEmail();
  //     if (!email) return;

  //     const fishList = await fetchAdoptedFish(email);
  //     console.log('🎣 Adopted fish:', fishList);
  //     setAdoptedFish(fishList || []);
  //   };

  //   fetchFish();
  // }, []);

  return (
    <>
      <NavbarWrapper/>
      <div className="min-h-screen bg-slate-900 text-white pt-24">
        <ClientAquariumWrapper />
      </div>
    </>
  );
};

export default AquariumPage;
