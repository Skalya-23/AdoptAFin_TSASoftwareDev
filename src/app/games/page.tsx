
import React from 'react';
import { NavbarWrapper } from '@/components/navbar-wrapper';
import { GamesPageComponent } from './GamePage';

const GamesPage: React.FC = () => {

  return (
    <>
      <NavbarWrapper />
      <GamesPageComponent />
    </>
  );
};

export default GamesPage;
