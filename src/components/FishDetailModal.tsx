import React from "react";
import {
  X,
  MapPin,
  Ruler,
  Heart,
  Shield,
  Waves,
  Star,
  Camera,
  Globe,
  AlertTriangle,
} from "lucide-react";
import { Fish } from "@/lib/types";
import Image from "next/image";

interface FishDetailModalProps {
  fish: Fish;
  onClose: () => void;
}

export const FishDetailModal: React.FC<FishDetailModalProps> = ({
  fish,
  onClose,
}) => {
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

  const getConservationColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "least concern":
        return "text-green-400";
      case "near threatened":
        return "text-yellow-400";
      case "vulnerable":
        return "text-orange-400";
      case "endangered":
        return "text-red-400";
      case "critically endangered":
        return "text-red-600";
      default:
        return "text-slate-400";
    }
  };

  const getConservationIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "least concern":
        return Shield;
      case "near threatened":
      case "vulnerable":
      case "endangered":
      case "critically endangered":
        return AlertTriangle;
      default:
        return Shield;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 pt-20">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl max-w-4xl w-full border border-slate-700/50 relative animate-scale-in max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 text-slate-400 hover:text-white transition-colors duration-200 z-10 bg-slate-800/80 rounded-full backdrop-blur-sm"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header Section */}
        <div className="relative p-8 pb-0">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Real Fish Image */}
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50">
                <Image
                  src={fish.real_image}
                  alt={fish.name}
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover"
                  onError={(e) => {
                    // Fallback to a placeholder if image fails to load
                    e.currentTarget.src = `https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&crop=center`;
                  }}
                />

                {/* Image overlay with camera icon */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <Camera className="w-5 h-5 text-white" />
                </div>

                {/* Rarity badge */}
                <div
                  className={`
                  absolute bottom-4 left-4 px-4 py-2 rounded-full text-sm font-bold
                  bg-gradient-to-r ${getRarityColor(
                    fish.rarity
                  )} text-white shadow-lg backdrop-blur-sm
                `}
                >
                  {fish.rarity.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Fish Info */}
            <div className="lg:w-1/2 space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  {fish.name}
                </h1>
                <p className="text-xl text-slate-400 italic mb-4">
                  {fish.species}
                </p>

                {/* Star rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[
                    ...Array(
                      fish.rarity === "legendary"
                        ? 5
                        : fish.rarity === "epic"
                        ? 4
                        : fish.rarity === "rare"
                        ? 3
                        : 2
                    ),
                  ].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center space-x-2 mb-2">
                    <Ruler className="w-5 h-5 text-teal-400" />
                    <span className="text-sm text-slate-400">Size</span>
                  </div>
                  <p className="text-white font-semibold capitalize">
                    {fish.size}
                  </p>
                  <p className="text-xs text-slate-500">{fish.sizeDetails}</p>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center space-x-2 mb-2">
                    <Waves className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-slate-400">Depth</span>
                  </div>
                  <p className="text-white font-semibold">{fish.depth_range}</p>
                  <p className="text-xs text-slate-500">Typical range</p>
                </div>
              </div>

              {/* Conservation Status */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  {React.createElement(
                    getConservationIcon(fish.conservation_status),
                    {
                      className: `w-5 h-5 ${getConservationColor(
                        fish.conservation_status
                      )}`,
                    }
                  )}
                  <span className="text-sm text-slate-400">
                    Conservation Status
                  </span>
                </div>
                <p
                  className={`font-semibold ${getConservationColor(
                    fish.conservation_status
                  )}`}
                >
                  {fish.conservation_status}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {fish.conservation_details}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Sections */}
        <div className="p-8 space-y-8">
          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Globe className="w-6 h-6 mr-3 text-teal-400" />
              About This Species
            </h2>
            <p className="text-slate-300 leading-relaxed text-lg">
              {fish.description}
            </p>
            {fish.fun_fact && (
              <div className="mt-4 p-4 bg-teal-900/20 rounded-xl border border-teal-500/20">
                <p className="text-teal-300 font-medium">
                  💡 Fun Fact: {fish.fun_fact}
                </p>
              </div>
            )}
          </section>

          {/* Habitat & Distribution */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <MapPin className="w-6 h-6 mr-3 text-blue-400" />
              Habitat & Distribution
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Primary Habitat
                  </h3>
                  <p className="text-slate-300">{fish.habitat}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Geographic Range
                  </h3>
                  <p className="text-slate-300">{fish.distribution}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Water Temperature
                  </h3>
                  <p className="text-slate-300">{fish.temperature_range}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Diet
                  </h3>
                  <p className="text-slate-300">{fish.diet}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Physical Characteristics */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              Physical Characteristics
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Size & Weight
                </h3>
                <div className="space-y-2">
                  <p className="text-slate-300">
                    <span className="text-slate-400">Length:</span>{" "}
                    {fish.max_length}
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Weight:</span>{" "}
                    {fish.max_weight}
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Lifespan:</span>{" "}
                    {fish.lifespan}
                  </p>
                </div>
              </div>

              {/* <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Distinctive Features
                </h3>
                <ul className="space-y-1">
                  {fish.distinctiveFeatures.map((feature, index) => (
                    <li key={index} className="text-slate-300 text-sm">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </div> */}

              <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-3 font-love-ya">
                  Color Palette
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center">
                    <div
                      className="w-full h-8 rounded-lg mb-2 border border-white/20"
                      style={{ backgroundColor: fish.colors.primary }}
                    />
                    <p className="text-xs text-slate-400">Primary</p>
                  </div>
                  <div className="text-center">
                    <div
                      className="w-full h-8 rounded-lg mb-2 border border-white/20"
                      style={{ backgroundColor: fish.colors.secondary }}
                    />
                    <p className="text-xs text-slate-400">Secondary</p>
                  </div>
                  <div className="text-center">
                    <div
                      className="w-full h-8 rounded-lg mb-2 border border-white/20"
                      style={{ backgroundColor: fish.colors.accent }}
                    />
                    <p className="text-xs text-slate-400">Accent</p>
                  </div>
                  <div className="text-center">
                    <div
                      className="w-full h-8 rounded-lg mb-2 border border-white/20"
                      style={{ backgroundColor: fish.colors.glow }}
                    />
                    <p className="text-xs text-slate-400">Glow</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Behavior & Ecology */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-love-ya">
              Behavior & Ecology
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-love-ya">
                    Swimming Pattern
                  </h3>
                  <p className="text-slate-300 capitalize">
                    {fish.swim_pattern}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    {fish.behaviorDescription}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-love-ya">
                    Social Behavior
                  </h3>
                  <p className="text-slate-300">{fish.social_behavior}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-love-ya">
                    Reproduction
                  </h3>
                  <p className="text-slate-300">{fish.reproduction}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-love-ya">
                    Predators & Threats
                  </h3>
                  <p className="text-slate-300">{fish.threats}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Conservation Information */}
          {fish.conservationEfforts && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center font-love-ya">
                <Heart className="w-6 h-6 mr-3 text-coral-400" />
                Conservation Efforts
              </h2>
              <div className="bg-gradient-to-r from-coral-900/20 to-orange-900/20 rounded-xl p-6 border border-coral-500/20">
                <p className="text-slate-300 leading-relaxed">
                  {fish.conservationEfforts}
                </p>
                {fish.howToHelp && (
                  <div className="mt-4 p-4 bg-coral-800/20 rounded-lg">
                    <h4 className="text-coral-300 font-semibold mb-2 font-love-ya">
                      How You Can Help:
                    </h4>
                    <p className="text-coral-200 text-sm">{fish.howToHelp}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Interesting Facts */}
          {fish.interestingFacts && fish.interestingFacts.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 font-love-ya">
                Fascinating Facts
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {fish.interestingFacts.map((fact, index) => (
                  <div
                    key={index}
                    className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50"
                  >
                    <p className="text-slate-300">{fact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cultural Significance */}
          {fish.culturalSignificance && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 font-love-ya">
                Cultural Significance
              </h2>
              <div className="bg-purple-900/20 rounded-xl p-6 border border-purple-500/20">
                <p className="text-slate-300 leading-relaxed">
                  {fish.culturalSignificance}
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
