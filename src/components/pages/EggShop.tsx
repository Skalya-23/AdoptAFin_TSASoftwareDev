"use client";

import React, { useEffect, useState } from "react";
import { ShoppingCart, Sparkles, Check } from "lucide-react";
import { Egg } from "@/lib/types";
import { eggData } from "@/lib/eggData";
import { registerEggPurchaseHistory } from "@/DB-Access/postData";
import { createClient } from "@/utils/supabase/client";

interface EggShopProps {
  onAddToCart: (item: { type: "egg"; item: Egg; quantity: number }) => void;
  // onHatchEgg: (egg: Egg) => void;
}

export const EggShop: React.FC<EggShopProps> = ({
  onAddToCart,
  // onHatchEgg
}) => {
  // const [selectedEgg, setSelectedEgg] = useState<Egg | null>(null);
  const [showDropRates, setShowDropRates] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data?.user?.email ?? null);
    };
    fetchUser();
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "from-gray-600 to-gray-700";
      case "rare":
        return "from-blue-600 to-blue-700";
      case "epic":
        return "from-purple-600 to-purple-700";
      case "legendary":
        return "from-orange-600 to-orange-700";
      default:
        return "from-gray-600 to-gray-700";
    }
  };

  // const handleInstantHatch = (egg: Egg) => {
  //   onHatchEgg(egg);
  // };

  const handleAddToCart = async (egg: Egg) => {
    onAddToCart({ type: "egg", item: egg, quantity: 1 });

    if (userEmail) {
      await registerEggPurchaseHistory({
        userEmail,
        item: {
          name: egg.name,
          price: egg.price,
          quantity: 1,
        },
      });
    } else {
      console.warn("No user signed in, can't register egg purchase");
    }

    setAddedToCart(egg.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };


  return (
    <section className="min-h-screen pt-40 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="font-love-ya bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">
              Egg Hatchery
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover rare sea creatures through our mystery egg collection
          </p>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Purchase an egg then hatch it to adopt a fish!
          </p>
        </div>

        {/* Egg Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eggData.map((egg, index) => (
            <div
              key={egg.id}
              className="group relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-2xl border border-slate-700/50 overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Rarity Border */}
              <div
                className={`
                absolute inset-0 rounded-2xl opacity-50
                bg-gradient-to-r ${getRarityColor(egg.rarity)}
                ${egg.rarity === "legendary" ? "animate-pulse" : ""}
              `}
                style={{ padding: "2px" }}
              >
                <div className="w-full h-full bg-slate-900 rounded-2xl" />
              </div>

              <div className="relative z-10 p-6">
                {/* Egg Display */}
                <div className="flex items-center justify-center mb-6 relative">
                  <div
                    className={`
                    w-32 h-40 bg-gradient-to-b ${getRarityColor(
                      egg.rarity
                    )}
                    shadow-lg relative overflow-visible animate-float
                  `}
                    style={{
                      borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
                    }}
                  >
                    {/* Egg pattern */}
                    <div 
                      className="absolute inset-2 bg-gradient-to-b from-white/20 to-transparent" 
                      style={{
                        borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
                      }}
                    />
                    <div className="absolute top-6 left-6 w-4 h-4 rounded-full bg-white/30" />
                    <div className="absolute top-12 right-8 w-2 h-2 rounded-full bg-white/20" />

                    {/* Hover wobble effect */}
                    <div className="absolute inset-0 group-hover:animate-wobble" />

                    {/* Rarity sparkles - positioned at top-right of egg */}
                    {egg.rarity === "legendary" && (
                      <>
                        <Sparkles className="absolute top-2 right-2 w-6 h-6 text-orange-300 animate-pulse z-10" />
                        <Sparkles className="absolute top-6 right-6 w-4 h-4 text-yellow-300 animate-pulse animation-delay-300 z-10" />
                      </>
                    )}
                  </div>
                </div>

                {/* Egg Info */}
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold text-white mb-2 font-love-ya">
                    {egg.type} Egg
                  </h3>
                  <div
                    className={`
                    inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-3
                    bg-gradient-to-r ${getRarityColor(egg.rarity)} text-white
                  `}
                  >
                    {egg.rarity.charAt(0).toUpperCase() + egg.rarity.slice(1)}
                  </div>
                  <div className="text-2xl font-bold text-coral-400 mb-2">
                    ${egg.price}
                  </div>
                </div>

                {/* Drop Rates */}
                <div className="mb-6">
                  <button
                    onClick={() =>
                      setShowDropRates(showDropRates === egg.id ? null : egg.id)
                    }
                    className="w-full text-sm text-slate-400 hover:text-teal-400 transition-colors duration-200 mb-2"
                  >
                    {showDropRates === egg.id ? "Hide" : "Show"} Drop Rates
                  </button>

                  {showDropRates === egg.id && (
  <div className="space-y-2 animate-fade-in">
    {(() => {
      const validSpecies = (egg.possibleSpecies ?? []).filter(s => s?.name && s?.rarity);

      if (validSpecies.length === 0) {
        console.warn(`⚠️ No valid species found for egg: ${egg.name}`);
        return <div className="text-slate-500 italic text-sm">No drop data available</div>;
      }

      const rarityGroups = validSpecies.reduce<Record<string, typeof validSpecies>>((acc, species) => {
        acc[species.rarity] = acc[species.rarity] || [];
        acc[species.rarity].push(species);
        return acc;
      }, {});

      const dropRates = validSpecies.map((species) => {
        const totalChance = egg.hatchChances?.[species.rarity] ?? 0;
        const speciesCount = rarityGroups[species.rarity]?.length || 1;
        const chance = parseFloat((totalChance / speciesCount).toFixed(1));
        return {
          name: species.name,
          rarity: species.rarity,
          chance
        };
      });

      console.log(`📊 Drop Rates for "${egg.name}"`, dropRates);

      return dropRates.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between text-xs">
          <span className="text-slate-300">{entry.name}</span>
          <div className="flex items-center space-x-2">
            <div className="w-20 h-1 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getRarityColor(entry.rarity)} animate-pulse`}
                style={{ width: `${entry.chance}%` }}
              />
            </div>
            <span className="text-slate-400 w-8">{entry.chance}%</span>
          </div>
        </div>
      ));
    })()}
  </div>
)}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => handleAddToCart(egg)}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 text-white font-semibold rounded-full hover:scale-105 transition-all duration-200 hover:shadow-lg cursor-pointer ${
                      addedToCart === egg.id
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                        : 'bg-gradient-to-r from-teal-500 to-blue-600'
                    }`}
                  >
                    {addedToCart === egg.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  {/* <button
                    onClick={() => handleInstantHatch(egg)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-coral-500 to-orange-600 text-white font-semibold rounded-full hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Instant Hatch - ${egg.price + 5}</span>
                  </button> */}
                </div>
              </div>

              {/* Hover Effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Conservation Impact */}
        <div className="mt-16 bg-gradient-to-r from-teal-900/30 to-blue-900/30 rounded-2xl p-8 border border-teal-500/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4 font-love-ya">
              Your Impact
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Every egg purchase contributes directly to marine conservation
              efforts. 50% of proceeds go to protecting real ocean habitats and
              endangered species.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-400 mb-1">
                  $12,847
                </div>
                <div className="text-sm text-slate-400">
                  Total Contributions
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">23</div>
                <div className="text-sm text-slate-400">
                  Conservation Projects
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-coral-400 mb-1">
                  150k+
                </div>
                <div className="text-sm text-slate-400">
                  Sea Creatures Protected
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
