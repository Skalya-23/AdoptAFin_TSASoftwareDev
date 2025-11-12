"use client"

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, ShoppingCart, Heart } from 'lucide-react';
import { FishCard } from '../FishCard';
import { FishDetailModal } from '../FishDetailModal';
import { fishData } from '@/lib/fishData';
import { Fish, AdoptedFish } from '@/lib/types';

interface AquadexProps {
  onAddToCart?: (fish: Fish) => void;
  onAdoptFish?: (fish: Fish) => void;
  allFishData?: Fish[];
  userAdoptedFish?: AdoptedFish[];
}

export const Aquadex: React.FC<AquadexProps> = ({ 
  onAddToCart, 
  onAdoptFish, 
  allFishData = fishData,
  userAdoptedFish = []
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFish, setFilteredFish] = useState<Fish[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [rarityFilter, setRarityFilter] = useState<string[]>([]);
  const [viewingFish, setViewingFish] = useState<Fish | null>(null);

  // Create a set of fish IDs that the user has adopted for quick lookup
  const adoptedFishIds = useMemo(() => 
    new Set(userAdoptedFish.map(fish => fish.fish_id)), 
    [userAdoptedFish]
  );
  
  // Enhance fish data with adoption status
  const enhancedFishData = useMemo(() => 
    allFishData.map(fish => ({
      ...fish,
      isUnlocked: adoptedFishIds.has(fish.id) // Override isUnlocked based on user's adoptions
    })), 
    [allFishData, adoptedFishIds]
  );

  // Initialize filtered fish when enhanced data changes
  useEffect(() => {
    setFilteredFish(enhancedFishData);
  }, [enhancedFishData]);

  const categories = [
    { id: 'all', name: 'All Species', color: 'from-slate-600 to-slate-700' },
    { id: 'sharks', name: 'Sharks', color: 'from-gray-600 to-gray-700' },
    { id: 'turtles', name: 'Turtles', color: 'from-green-600 to-green-700' },
    { id: 'rays', name: 'Rays', color: 'from-blue-600 to-blue-700' },
    { id: 'fish', name: 'Tropical Fish', color: 'from-coral-600 to-orange-700' },
    { id: 'whales', name: 'Whales', color: 'from-indigo-600 to-purple-700' },
  ];

  const rarities = ['common', 'rare', 'epic', 'legendary'];

  useEffect(() => {
    let filtered = enhancedFishData;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((fish: Fish) => 
        fish.species.toLowerCase().includes(selectedCategory) ||
        fish.habitat.toLowerCase().includes(selectedCategory) ||
        fish.name.toLowerCase().includes(selectedCategory)
      );
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((fish: Fish) =>
        fish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fish.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fish.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Rarity filter
    if (rarityFilter.length > 0) {
      filtered = filtered.filter((fish: Fish) => rarityFilter.includes(fish.rarity));
    }

    setFilteredFish(filtered);
  }, [selectedCategory, searchTerm, rarityFilter, enhancedFishData]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const toggleRarityFilter = (rarity: string) => {
    setRarityFilter(prev => 
      prev.includes(rarity) 
        ? prev.filter(r => r !== rarity)
        : [...prev, rarity]
    );
  };

  const handleViewFish = (fish: Fish) => {
    // Only allow viewing details for unlocked fish
    if (fish.isUnlocked) {
      setViewingFish(fish);
    }
  };

  const closeViewModal = () => {
    setViewingFish(null);
  };

  const handleBuyFish = (fish: Fish) => {
    if (onAddToCart) {
      onAddToCart(fish);
    }
  };

  const handleAdoptFish = (fish: Fish) => {
    if (onAdoptFish) {
      onAdoptFish(fish);
    }
  };

  return (
    <section className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-love-ya">
            <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              AquaDex
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover all sea creatures - you have adopted {userAdoptedFish.length} out of {allFishData.length} species!
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search species..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-200"
            />
          </div>

          {/* Category Ribbon */}
          {/* <div className="flex flex-wrap justify-center gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`
                  px-4 py-2 rounded-full font-medium transition-all duration-300 transform
                  ${selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white scale-105 shadow-lg`
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }
                `}
              >
                {category.name}
              </button>
            ))}
          </div> */}

          {/* Filters Toggle */}
          <div className="text-center">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 text-slate-300 rounded-lg hover:bg-slate-700/50 transition-colors duration-200"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-slate-300 mb-3 font-love-ya">Rarity</h4>
                  <div className="flex flex-wrap gap-2">
                    {rarities.map((rarity) => (
                      <button
                        key={rarity}
                        onClick={() => toggleRarityFilter(rarity)}
                        className={`
                          px-3 py-1 rounded-full text-sm font-medium transition-all duration-200
                          ${rarityFilter.includes(rarity)
                            ? (rarity === 'common'
                              ? 'bg-gray-600 text-white':
                              rarity === 'rare'
                              ? 'bg-blue-600 text-white'
                              : rarity === 'epic'
                              ? 'bg-purple-600 text-white'
                              : 'bg-white text-white')
                            : 'bg-slate-700/50 text-slate-400 hover:bg-slate-600/50'
                          }
                        `}
                      >
                        {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Fish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFish.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2 font-love-ya">No Fish Found</h3>
              <p className="text-slate-400">
                Try adjusting your search terms or filters to find fish.
              </p>
            </div>
          ) : (
            filteredFish.map((fish, index) => (
            <div key={fish.id} className="relative group">
              <FishCard
                fish={fish}
                index={index}
                onView={handleViewFish}
              />
              
              {/* Hover action buttons */}
              {fish.isUnlocked && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                  {fish.price && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuyFish(fish);
                      }}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Buy ${fish.price}</span>
                    </button>
                  )}
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdoptFish(fish);
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-coral-500 to-orange-600 text-white text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 shadow-lg"
                  >
                    <Heart className="w-4 h-4" />
                    <span>Adopt</span>
                  </button>
                </div>
              )}
            </div>
          ))
          )}
        </div>
      </div>

      {/* Enhanced Fish Detail Modal */}
      {viewingFish && (
        <FishDetailModal
          fish={viewingFish}
          onClose={closeViewModal}
        />
      )}
    </section>
  );
};

function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'common': return 'bg-gray-600';
    case 'rare': return 'bg-blue-600';
    case 'epic': return 'bg-purple-600';
    case 'legendary': return 'bg-orange-600';
    default: return 'bg-gray-600';
  }
}