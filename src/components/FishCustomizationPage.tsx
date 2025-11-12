import React, { useState } from 'react';
import { ArrowLeft, Crown, Glasses, Sparkles, Save, RotateCcw, Lock, Unlock, ShoppingCart } from 'lucide-react';
import { Hat, Accessory, FishCustomization, CustomizationStore, AdoptedFish } from '@/lib/types';
import { WalletBalance } from '@/DB-Access/walletData';
import { availableHats, availableAccessories } from '@/lib/customizationData';

interface FishCustomizationPageProps {
  fish: AdoptedFish[];
  customizationStore: CustomizationStore;
  onBack: () => void;
  onSaveCustomization: (fishId: string, customization: FishCustomization) => void;
  onUnlockItem: (itemType: 'hat' | 'accessory' | 'pattern' | 'trail', itemId: string, cost: number) => void;
  playerBalance: number;
  walletBalance?: WalletBalance;
  purchasingItems?: Set<string>;
}

type CustomizationTab = 'fish' | 'hats' | 'accessories' | 'colors';

export const FishCustomizationPage: React.FC<FishCustomizationPageProps> = ({
  fish,
  customizationStore,
  onBack,
  onSaveCustomization,
  onUnlockItem,
  playerBalance,
  walletBalance,
  purchasingItems = new Set()
}) => {
  const [selectedFish, setSelectedFish] = useState<AdoptedFish | null>(fish[0] || null);
  const [activeTab, setActiveTab] = useState<CustomizationTab>('fish');
  const [previewCustomization, setPreviewCustomization] = useState<FishCustomization>(
    selectedFish?.customizations || {}
  );
  const [localPurchasingItems, setLocalPurchasingItems] = useState<Set<string>>(new Set());

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-600 to-gray-700';
      case 'rare': return 'from-blue-600 to-blue-700';
      case 'epic': return 'from-purple-600 to-purple-700';
      case 'legendary': return 'from-orange-600 to-orange-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const handleFishSelect = (fishItem: AdoptedFish) => {
    setSelectedFish(fishItem);
    setPreviewCustomization(fishItem.customizations || {});
  };

  const handleHatSelect = (hat: Hat | null) => {
    setPreviewCustomization(prev => ({ ...prev, hat: hat || undefined }));
    // AUTO-SAVE: Immediately save the customization
    if (selectedFish) {
      const newCustomization = { ...previewCustomization, hat: hat || undefined };
      onSaveCustomization(selectedFish.id.toString(), newCustomization);
    }
  };

  const handleAccessorySelect = (accessory: Accessory | null) => {
    setPreviewCustomization(prev => ({ ...prev, accessory: accessory || undefined }));
    // AUTO-SAVE: Immediately save the customization
    if (selectedFish) {
      const newCustomization = { ...previewCustomization, accessory: accessory || undefined };
      onSaveCustomization(selectedFish.id.toString(), newCustomization);
    }
  };

  const handlePurchaseHat = (hat: Hat) => {
    if (playerBalance >= hat.price! && !customizationStore.ownedHats.some(h => h.id === hat.id)) {
      // Add to local purchasing state
      setLocalPurchasingItems(prev => new Set(prev).add(hat.id));
      
      // Call the purchase function
      onUnlockItem('hat', hat.id, hat.price!);
      
      // Remove from local purchasing state after a delay (in case parent doesn't handle it)
      setTimeout(() => {
        setLocalPurchasingItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(hat.id);
          return newSet;
        });
      }, 3000); // 3 second timeout
    }
  };

  const handlePurchaseAccessory = (accessory: Accessory) => {
    if (playerBalance >= accessory.price! && !customizationStore.ownedAccessories.some(a => a.id === accessory.id)) {
      // Add to local purchasing state
      setLocalPurchasingItems(prev => new Set(prev).add(accessory.id));
      
      // Call the purchase function
      onUnlockItem('accessory', accessory.id, accessory.price!);
      
      // Remove from local purchasing state after a delay (in case parent doesn't handle it)
      setTimeout(() => {
        setLocalPurchasingItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(accessory.id);
          return newSet;
        });
      }, 3000); // 3 second timeout
    }
  };

  const isHatOwned = (hatId: string) => {
    return customizationStore.ownedHats.some(h => h.id === hatId);
  };

  const isAccessoryOwned = (accessoryId: string) => {
    return customizationStore.ownedAccessories.some(a => a.id === accessoryId);
  };

  // FIXED: Generate lighter/darker versions of original fish colors
  const generateColorVariations = (originalColor: string) => {
    // Convert hex to RGB
    const hex = originalColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    const variations = [];
    
    // Lighter versions - each based on original color
    const lighterFactors = [1.2, 1.4, 1.6]; // 20%, 40%, 60% lighter
    for (const factor of lighterFactors) {
      const newR = Math.min(255, Math.floor(r * factor));
      const newG = Math.min(255, Math.floor(g * factor));
      const newB = Math.min(255, Math.floor(b * factor));
      variations.push(`#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`);
    }

    // Darker versions - each based on original color
    const darkerFactors = [0.8, 0.6, 0.4]; // 20%, 40%, 60% darker
    for (const factor of darkerFactors) {
      const newR = Math.max(0, Math.floor(r * factor));
      const newG = Math.max(0, Math.floor(g * factor));
      const newB = Math.max(0, Math.floor(b * factor));
      variations.push(`#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`);
    }

    return variations;
  };

  const handleColorChange = (colorType: 'primary' | 'secondary' | 'accent' | 'glow', color: string) => {
    const newCustomization = {
      ...previewCustomization,
      customColors: {
        ...previewCustomization.customColors,
        [colorType]: color
      }
    };
    setPreviewCustomization(newCustomization);
    
    // AUTO-SAVE: Immediately save the color change
    if (selectedFish) {
      onSaveCustomization(selectedFish.id.toString(), newCustomization);
    }
  };

  const handleReset = () => {
    const resetCustomization = {};
    setPreviewCustomization(resetCustomization);
    // AUTO-SAVE: Immediately save the reset
    if (selectedFish) {
      onSaveCustomization(selectedFish.id.toString(), resetCustomization);
    }
  };

  // ENHANCED: Fish preview matching Hatching Animation style
  const renderFishPreview = () => {
    if (!selectedFish) return null;

    const colors = {
      ...selectedFish.colors,
      ...previewCustomization.customColors
    };

    return (
      <div className="relative">
        <div className="relative w-40 h-24 mx-auto">
          {/* Fish Body - Matching Hatching Animation style */}
          <div 
            className="w-24 h-16 rounded-full opacity-90 animate-float shadow-2xl transition-all duration-500 relative"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
              boxShadow: `0 0 30px ${colors.glow}60`,
            }}
          >
            {/* Fish Tail - Matching Hatching Animation */}
            <div 
              className="absolute top-3 -right-1 w-12 h-8 rounded-full opacity-80 transform rotate-45 animate-float animation-delay-300"
              style={{
                background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
              }}
            />
            
            {/* Fish Eye - Matching Hatching Animation */}
            <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full animate-pulse">
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-slate-900 rounded-full" />
              <div className="absolute top-0 left-0 w-0.5 h-0.5 bg-white rounded-full opacity-80" />
            </div>
            
            {/* Fish Fins - Matching Hatching Animation */}
            <div 
              className="absolute top-1 right-3 w-6 h-4 rounded-full opacity-70 transform -rotate-12"
              style={{ backgroundColor: colors.accent }}
            />
            <div 
              className="absolute bottom-1 right-4 w-4 h-3 rounded-full opacity-70 transform rotate-12"
              style={{ backgroundColor: colors.accent }}
            />

            {/* Sparkle effects - Matching Hatching Animation */}
            <div className="absolute -top-2 -right-2 w-3 h-3 text-yellow-400 animate-pulse">✨</div>
            <div className="absolute -bottom-2 -left-2 w-2 h-2 text-teal-400 animate-pulse animation-delay-500">✨</div>

            {/* ENHANCED: Hat with detailed rendering */}
            {previewCustomization.hat && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                {previewCustomization.hat.type === 'crown' && (
                  <div className="relative">
                    <div 
                      className="w-8 h-6 rounded-t-lg border-2"
                      style={{ 
                        backgroundColor: previewCustomization.hat.color,
                        borderColor: previewCustomization.hat.secondaryColor || '#FFD700'
                      }}
                    />
                    {/* Crown jewels */}
                    <div 
                      className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: previewCustomization.hat.secondaryColor || '#FFD700' }}
                    />
                    <div 
                      className="absolute top-2 left-1 w-1 h-1 rounded-full"
                      style={{ backgroundColor: previewCustomization.hat.secondaryColor || '#FFD700' }}
                    />
                    <div 
                      className="absolute top-2 right-1 w-1 h-1 rounded-full"
                      style={{ backgroundColor: previewCustomization.hat.secondaryColor || '#FFD700' }}
                    />
                  </div>
                )}
                {previewCustomization.hat.type === 'cap' && (
                  <div className="relative">
                    <div 
                      className="w-8 h-4 rounded-t-full"
                      style={{ backgroundColor: previewCustomization.hat.color }}
                    />
                    <div 
                      className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-10 h-2 rounded-full"
                      style={{ backgroundColor: previewCustomization.hat.secondaryColor || '#1E40AF' }}
                    />
                  </div>
                )}
                {previewCustomization.hat.type === 'helmet' && (
                  <div className="relative">
                    <div 
                      className="w-10 h-8 rounded-full border-2"
                      style={{ 
                        backgroundColor: previewCustomization.hat.color,
                        borderColor: previewCustomization.hat.secondaryColor || '#000'
                      }}
                    />
                    <div className="absolute inset-2 bg-white/20 rounded-full" />
                  </div>
                )}
                {previewCustomization.hat.type === 'headband' && (
                  <div 
                    className="w-5 h-[7rem] rounded-full"
                    style={{ backgroundColor: previewCustomization.hat.color }}
                  />
                )}
              </div>
            )}

            {/* ENHANCED: Accessory with detailed rendering */}
            {previewCustomization.accessory && (
              <>
                {previewCustomization.accessory.type === 'glasses' && (
                  <div className="absolute top-4 right-7">
                    {/* Glasses frame */}
                    <div className="relative">
                      {/* Left lens */}
                      <div 
                        className="absolute w-3 h-2 border border-solid rounded-sm"
                        style={{ borderColor: previewCustomization.accessory.color }}
                      />
                      {/* Right lens */}
                      <div 
                        className="absolute left-4 w-3 h-2 border border-solid rounded-sm"
                        style={{ borderColor: previewCustomization.accessory.color }}
                      />
                      {/* Bridge */}
                      <div 
                        className="absolute left-3 top-1 w-1 h-0.5"
                        style={{ backgroundColor: previewCustomization.accessory.color }}
                      />
                      {/* Lens highlights */}
                      <div className="absolute top-0 left-0.5 w-1 h-1 bg-white/40 rounded-full" />
                      <div className="absolute top-0 left-4.5 w-1 h-1 bg-white/40 rounded-full" />
                    </div>
                  </div>
                )}
                
                {previewCustomization.accessory.type === 'necklace' && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
                    {/* Necklace chain */}
                    <div 
                      className="w-8 h-1 rounded-full border-t border-dotted"
                      style={{ borderColor: previewCustomization.accessory.color }}
                    />
                    {/* Pendant */}
                    <div 
                      className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: previewCustomization.accessory.color }}
                    />
                    {/* Pendant shine */}
                    <div 
                      className="absolute top-1.5 left-1/2 transform -translate-x-1/2 translate-x-0.5 w-0.5 h-0.5 rounded-full"
                      style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.6)' }}
                    />
                  </div>
                )}
                
                {previewCustomization.accessory.type === 'bow' && (
                  <div className="absolute top-3 right-5">
                    {/* Left bow part */}
                    <div 
                      className="absolute w-2 h-2 rounded-full"
                      style={{ backgroundColor: previewCustomization.accessory.color }}
                    />
                    {/* Right bow part */}
                    <div 
                      className="absolute left-2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: previewCustomization.accessory.color }}
                    />
                    {/* Bow center knot */}
                    <div 
                      className="absolute left-1.5 top-0.5 w-1 h-1 rounded-sm"
                      style={{ backgroundColor: previewCustomization.accessory.secondaryColor || '#000' }}
                    />
                    {/* Bow highlights */}
                    <div className="absolute top-0 left-0 w-0.5 h-0.5 bg-white/30 rounded-full" />
                    <div className="absolute top-0 left-2 w-0.5 h-0.5 bg-white/30 rounded-full" />
                  </div>
                )}
                
                {previewCustomization.accessory.type === 'scarf' && (
                  <div className="absolute top-14 left-1/2 transform -translate-x-1/2">
                    {/* Main scarf band */}
                    <div 
                      className="w-12 h-1 rounded-full"
                      style={{ backgroundColor: previewCustomization.accessory.color }}
                    />
                    {/* Scarf pattern */}
                    <div className="absolute top-0 left-2 w-2 h-0.5 opacity-50" style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.2)' }} />
                    <div className="absolute top-0 left-4 w-2 h-0.5 opacity-50" style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.2)' }} />
                    <div className="absolute top-0 left-6 w-2 h-0.5 opacity-50" style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.2)' }} />
                    {/* Scarf flowing ends */}
                    <div 
                      className="absolute -left-2 top-1 w-2 h-1 transform -rotate-12"
                      style={{ backgroundColor: previewCustomization.accessory.color, clipPath: 'polygon(0% 0%, 80% 0%, 100% 100%, 20% 100%)' }}
                    />
                    <div 
                      className="absolute -right-2 top-1 w-2 h-1 transform rotate-12"
                      style={{ backgroundColor: previewCustomization.accessory.color, clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)' }}
                    />
                  </div>
                )}
                
                {previewCustomization.accessory.type === 'fins' && (
                  <>
                    {/* Enhanced top fin - positioned like Hatching Animation */}
                    <div 
                      className="absolute top-1 right-3 w-8 h-4 rounded-full opacity-70 transform -rotate-12 shadow-lg"
                      style={{ 
                        backgroundColor: previewCustomization.accessory.color,
                        boxShadow: `0 0 10px ${previewCustomization.accessory.color}60`
                      }}
                    />
                    {/* Enhanced bottom fin - positioned like Hatching Animation */}
                    <div 
                      className="absolute bottom-1 right-4 w-8 h-4 rounded-full opacity-70 transform rotate-12 shadow-lg"
                      style={{ 
                        backgroundColor: previewCustomization.accessory.color,
                        boxShadow: `0 0 10px ${previewCustomization.accessory.color}60`
                      }}
                    />
                    {/* Fin highlights/texture */}
                    <div 
                      className="absolute top-[0.2rem] right-5 w-6 h-2 rounded-full transform -rotate-12"
                      style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.4)' }}
                    />
                    <div 
                      className="absolute bottom-[0.2rem] right-5 w-6 h-2 rounded-full transform rotate-12"
                      style={{ backgroundColor: previewCustomization.accessory.secondaryColor || 'rgba(255, 255, 255, 0.4)' }}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* Fish Details */}
        <div className="mt-4 text-center">
          <h3 className="text-xl font-bold text-white font-love-ya">{selectedFish.name}</h3>
          <p className="text-slate-400 text-sm">{selectedFish.species}</p>
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-2 bg-gradient-to-r ${getRarityColor(selectedFish.rarity)} text-white`}>
            {selectedFish.rarity.toUpperCase()}
          </div>
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'fish':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {fish.map((fishItem) => (
              <button
                key={fishItem.id}
                onClick={() => handleFishSelect(fishItem)}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  selectedFish?.id === fishItem.id
                    ? 'border-teal-500 bg-teal-500/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                {/* Fish preview using hatching animation style */}
                <div className="relative w-16 h-10 mx-auto mb-2">
                  <div 
                    className="w-12 h-8 rounded-full opacity-90 shadow-lg transition-all duration-300 relative"
                    style={{
                      background: `linear-gradient(135deg, ${fishItem.customizations?.customColors?.primary || fishItem.colors.primary}, ${fishItem.customizations?.customColors?.secondary || fishItem.colors.secondary})`,
                      boxShadow: `0 0 15px ${fishItem.customizations?.customColors?.glow || fishItem.colors.glow}40`,
                    }}
                  >
                    {/* Tail */}
                    <div 
                      className="absolute top-1.5 -right-0.5 w-6 h-4 rounded-full opacity-80 transform rotate-45"
                      style={{
                        background: `linear-gradient(135deg, ${fishItem.customizations?.customColors?.secondary || fishItem.colors.secondary}, ${fishItem.customizations?.customColors?.accent || fishItem.colors.accent})`,
                      }}
                    />
                    
                    {/* Eye */}
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-white rounded-full">
                      <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-slate-900 rounded-full" />
                    </div>
                    
                    {/* Fins */}
                    <div 
                      className="absolute top-0.5 right-1.5 w-3 h-2 rounded-full opacity-70 transform -rotate-12"
                      style={{ backgroundColor: fishItem.customizations?.customColors?.accent || fishItem.colors.accent }}
                    />
                    <div 
                      className="absolute bottom-0.5 right-2 w-2 h-1.5 rounded-full opacity-70 transform rotate-12"
                      style={{ backgroundColor: fishItem.customizations?.customColors?.accent || fishItem.colors.accent }}
                    />
                  </div>
                </div>
                
                <h4 className="text-white text-sm font-medium truncate">{fishItem.name}</h4>
                <p className="text-slate-400 text-xs capitalize">{fishItem.rarity}</p>
              </button>
            ))}
          </div>
        );

      case 'hats':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2 font-love-ya">🎩 Premium Hat Collection</h3>
              <p className="text-slate-400">Purchase hats with your earned money or find them in hat crates!</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {/* Remove Hat Option */}
              <button
                onClick={() => handleHatSelect(null)}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  !previewCustomization.hat
                    ? 'border-teal-500 bg-teal-500/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="text-4xl mb-2">🚫</div>
                <h4 className="text-white text-sm font-medium">No Hat</h4>
              </button>

              {availableHats.map((hat) => {
                const isOwned = isHatOwned(hat.id);
                const canAfford = playerBalance >= hat.price!;
                const isPurchasing = purchasingItems.has(hat.id) || localPurchasingItems.has(hat.id);
                
                return (
                  <div key={hat.id} className="relative">
                    <button
                      onClick={() => isOwned ? handleHatSelect(hat) : handlePurchaseHat(hat)}
                      disabled={!isOwned && (!canAfford || isPurchasing)}
                      className={`w-full p-4 rounded-xl border transition-all duration-200 ${
                        previewCustomization.hat?.id === hat.id
                          ? 'border-teal-500 bg-teal-500/20'
                          : isOwned
                          ? 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                          : canAfford && !isPurchasing
                          ? 'border-green-500/50 bg-green-900/20 hover:border-green-400'
                          : 'border-orange-500/50 bg-orange-900/20 opacity-50 cursor-not-allowed'
                      } ${isPurchasing ? 'animate-pulse' : ''}`}
                    >
                      {/* Hat Icon */}
                      <div className="mb-2 flex justify-center">
                        {hat.type === 'crown' && (
                          <div className="relative">
                            <Crown className="w-8 h-8" style={{ color: hat.color }} />
                            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-pulse" />
                          </div>
                        )}
                        {hat.type === 'cap' && (
                          <div className="relative">
                            <div 
                              className="w-8 h-6 rounded-t-full border-2"
                              style={{ 
                                backgroundColor: hat.color,
                                borderColor: hat.secondaryColor || '#1E40AF'
                              }}
                            />
                            <div 
                              className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-10 h-2 rounded-full"
                              style={{ backgroundColor: hat.secondaryColor || '#1E40AF' }}
                            />
                          </div>
                        )}
                        {hat.type === 'helmet' && (
                          <div className="relative">
                            <div 
                              className="w-10 h-8 rounded-full border-2"
                              style={{ 
                                backgroundColor: hat.color,
                                borderColor: hat.secondaryColor || '#000'
                              }}
                            />
                            <div className="absolute inset-2 bg-white/20 rounded-full" />
                            <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full" />
                            <div className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full" />
                            <div className="absolute bottom-1 left-1 w-1 h-1 bg-white rounded-full" />
                            <div className="absolute bottom-1 right-1 w-1 h-1 bg-white rounded-full" />
                          </div>
                        )}
                        {hat.type === 'headband' && (
                          <div className="relative">
                            <div 
                              className="w-8 h-3 rounded-full"
                              style={{ backgroundColor: hat.color }}
                            />
                            <div 
                              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                              style={{ backgroundColor: hat.secondaryColor || '#FFFFFF' }}
                            />
                          </div>
                        )}
                      </div>
                      
                      <h4 className="text-white text-sm font-medium truncate">{hat.name}</h4>
                      <div className={`inline-block px-2 py-1 rounded text-xs font-bold bg-gradient-to-r ${getRarityColor(hat.rarity)} text-white mb-1`}>
                        {hat.rarity.toUpperCase()}
                      </div>
                      
                      {/* Price and Status */}
                      <div className="mt-2">
                        {isOwned ? (
                          <div className="flex items-center justify-center space-x-1 text-green-400">
                            <Unlock className="w-3 h-3" />
                            <span className="text-xs">OWNED</span>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="text-lg font-bold text-orange-400">${hat.price}</div>
                            {isPurchasing ? (
                              <div className="flex items-center justify-center space-x-1 text-yellow-400">
                                <div className="w-3 h-3 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-xs">PURCHASING...</span>
                              </div>
                            ) : canAfford ? (
                              <div className="flex items-center justify-center space-x-1 text-green-400">
                                <ShoppingCart className="w-3 h-3" />
                                <span className="text-xs">BUY NOW</span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center space-x-1 text-red-400">
                                <Lock className="w-3 h-3" />
                                <span className="text-xs">NEED ${(hat.price! - playerBalance).toFixed(2)}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <p className="text-xs text-slate-400 mt-1">{hat.description}</p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'accessories':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2 font-love-ya">✨ Premium Accessory Collection</h3>
              <p className="text-slate-400">Purchase accessories with your earned money!</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {/* Remove Accessory Option */}
              <button
                onClick={() => handleAccessorySelect(null)}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  !previewCustomization.accessory
                    ? 'border-teal-500 bg-teal-500/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="text-4xl mb-2">🚫</div>
                <h4 className="text-white text-sm font-medium">No Accessory</h4>
              </button>

              {availableAccessories.map((accessory) => {
                const isOwned = isAccessoryOwned(accessory.id);
                const canAfford = playerBalance >= accessory.price!;
                const isPurchasing = purchasingItems.has(accessory.id) || localPurchasingItems.has(accessory.id);
                
                return (
                  <div key={accessory.id} className="relative">
                    <button
                      onClick={() => isOwned ? handleAccessorySelect(accessory) : handlePurchaseAccessory(accessory)}
                      disabled={!isOwned && (!canAfford || isPurchasing)}
                      className={`w-full p-4 rounded-xl border transition-all duration-200 ${
                        previewCustomization.accessory?.id === accessory.id
                          ? 'border-teal-500 bg-teal-500/20'
                          : isOwned
                          ? 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                          : canAfford && !isPurchasing
                          ? 'border-green-500/50 bg-green-900/20 hover:border-green-400'
                          : 'border-orange-500/50 bg-orange-900/20 opacity-50 cursor-not-allowed'
                      } ${isPurchasing ? 'animate-pulse' : ''}`}
                    >
                      {/* Accessory Icon */}
                      <div className="mb-2 flex justify-center">
                        {accessory.type === 'glasses' && (
                          <div className="relative">
                            <Glasses className="w-8 h-8" style={{ color: accessory.color }} />
                            <div className="absolute top-1 left-1 w-1 h-1 bg-white/60 rounded-full" />
                            <div className="absolute top-1 right-1 w-1 h-1 bg-white/60 rounded-full" />
                          </div>
                        )}
                        {accessory.type === 'necklace' && (
                          <div className="relative">
                            <div 
                              className="w-6 h-6 rounded-full border-2"
                              style={{ 
                                borderColor: accessory.color,
                                backgroundColor: accessory.secondaryColor || 'transparent'
                              }}
                            />
                            <div 
                              className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-4 rounded-full"
                              style={{ backgroundColor: accessory.color }}
                            />
                            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-pulse" />
                          </div>
                        )}
                        {accessory.type === 'bow' && (
                          <div className="relative flex space-x-1">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: accessory.color }}
                            />
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: accessory.color }}
                            />
                            <div 
                              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-4"
                              style={{ backgroundColor: accessory.secondaryColor || '#000' }}
                            />
                          </div>
                        )}
                        {accessory.type === 'scarf' && (
                          <div className="relative">
                            <div 
                              className="w-10 h-2 rounded-full"
                              style={{ backgroundColor: accessory.color }}
                            />
                            <div 
                              className="absolute top-1/2 left-2 transform -translate-y-1/2 w-1 h-1 rounded-full"
                              style={{ backgroundColor: accessory.secondaryColor || '#FFFFFF' }}
                            />
                            <div 
                              className="absolute top-1/2 right-2 transform -translate-y-1/2 w-1 h-1 rounded-full"
                              style={{ backgroundColor: accessory.secondaryColor || '#FFFFFF' }}
                            />
                          </div>
                        )}
                        {accessory.type === 'fins' && (
                          <div className="relative">
                            <div 
                              className="w-8 h-6 rounded-full transform rotate-45"
                              style={{ backgroundColor: accessory.color }}
                            />
                            <div 
                              className="absolute top-1 left-1 w-6 h-4 rounded-full transform rotate-45"
                              style={{ backgroundColor: accessory.secondaryColor || accessory.color }}
                            />
                          </div>
                        )}
                      </div>
                      
                      <h4 className="text-white text-sm font-medium truncate">{accessory.name}</h4>
                      <div className={`inline-block px-2 py-1 rounded text-xs font-bold bg-gradient-to-r ${getRarityColor(accessory.rarity)} text-white mb-1`}>
                        {accessory.rarity.toUpperCase()}
                      </div>
                      
                      {/* Price and Status */}
                      <div className="mt-2">
                        {isOwned ? (
                          <div className="flex items-center justify-center space-x-1 text-green-400">
                            <Unlock className="w-3 h-3" />
                            <span className="text-xs">OWNED</span>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="text-lg font-bold text-orange-400">${accessory.price}</div>
                            {isPurchasing ? (
                              <div className="flex items-center justify-center space-x-1 text-yellow-400">
                                <div className="w-3 h-3 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-xs">PURCHASING...</span>
                              </div>
                            ) : canAfford ? (
                              <div className="flex items-center justify-center space-x-1 text-green-400">
                                <ShoppingCart className="w-3 h-3" />
                                <span className="text-xs">BUY NOW</span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center space-x-1 text-red-400">
                                <Lock className="w-3 h-3" />
                                <span className="text-xs">NEED ${(accessory.price! - playerBalance).toFixed(2)}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <p className="text-xs text-slate-400 mt-1">{accessory.description}</p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'colors':
        const currentColors = {
          ...selectedFish?.colors,
          ...previewCustomization.customColors
        };

        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2 font-love-ya">Custom Color Variations</h3>
              <p className="text-slate-400">Choose lighter or darker versions of your fish&apos;s natural colors</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(selectedFish?.colors || {}).map(([colorType, originalColor]) => {
                const currentColor = currentColors[colorType as keyof typeof currentColors] || originalColor;
                const variations = generateColorVariations(originalColor); // Always generate from original color
                
                // Create a more precise color comparison function
                const isColorSelected = (buttonColor: string) => {
                  return currentColor.toLowerCase() === buttonColor.toLowerCase();
                };
                
                return (
                  <div key={colorType} className="space-y-4">
                    <label className="block text-lg font-medium text-slate-300 capitalize">
                      {colorType} Color
                    </label>
                    
                    {/* Current Color */}
                    <div className="text-center">
                      <button
                        onClick={() => handleColorChange(colorType as any, originalColor)}
                        className={`w-16 h-16 rounded-lg border-4 transition-all duration-200 ${
                          isColorSelected(originalColor)
                            ? 'border-teal-400 scale-110'
                            : 'border-slate-600 hover:border-slate-500'
                        }`}
                        style={{ backgroundColor: originalColor }}
                      />
                      <p className="text-xs text-slate-400 mt-1">Original</p>
                    </div>
                    
                    {/* Color Variations */}
                    <div className="grid grid-cols-3 gap-3">
                      {variations.slice(0, 3).map((color, index) => (
                        <div key={`light-${index}`} className="text-center">
                          <button
                            onClick={() => handleColorChange(colorType as any, color)}
                            className={`w-12 h-12 rounded-lg border-2 transition-all duration-200 ${
                              isColorSelected(color)
                                ? 'border-teal-400 scale-110'
                                : 'border-slate-600 hover:border-slate-500'
                            }`}
                            style={{ backgroundColor: color }}
                          />
                          <p className="text-xs text-slate-400 mt-1">+{(index + 1) * 20}%</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      {variations.slice(3, 6).map((color, index) => (
                        <div key={`dark-${index}`} className="text-center">
                          <button
                            onClick={() => handleColorChange(colorType as any, color)}
                            className={`w-12 h-12 rounded-lg border-2 transition-all duration-200 ${
                              isColorSelected(color)
                                ? 'border-teal-400 scale-110'
                                : 'border-slate-600 hover:border-slate-500'
                            }`}
                            style={{ backgroundColor: color }}
                          />
                          <p className="text-xs text-slate-400 mt-1">-{(index + 1) * 20}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return <div>Tab content not implemented</div>;
    }
  };

  if (fish.length === 0) {
    return (
      <section className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4 font-love-ya">Fish Customization</h2>
          <p className="text-slate-400 mb-8">You need to adopt some fish first before you can customize them!</p>
          <button
            onClick={onBack}
            className="px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-200"
          >
            Go to Aquarium
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold mb-2 font-love-ya">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Fish Customization Studio
              </span>
            </h2>
            <p className="text-slate-400">Premium customization with instant auto-save!</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {walletBalance ? (
                <div className="bg-slate-800/50 rounded-xl px-4 py-2 border border-slate-700/50">
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-sm">Games:</span>
                      <span className="text-blue-400 font-bold">${walletBalance.games_balance.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-sm">Paid:</span>
                      <span className="text-green-400 font-bold">${walletBalance.paid_balance.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-slate-600 pt-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-slate-300 text-sm font-medium">Total:</span>
                        <span className="text-white font-bold">${walletBalance.total_balance.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-800/50 rounded-xl px-4 py-2 border border-slate-700/50">
                  <span className="text-slate-400">Balance: </span>
                  <span className="text-green-400 font-bold">${playerBalance.toFixed(2)}</span>
                </div>
              )}
              <a
                href="/dashboard/add-money"
                className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg transition-all duration-200 text-sm font-medium"
              >
                <span>💰</span>
                <span>Add Money</span>
              </a>
            </div>
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6 text-center font-love-ya">Live Preview</h3>
              
              <div className="flex justify-center mb-8">
                {renderFishPreview()}
              </div>

              {/* Auto-Save Indicator */}
              <div className="bg-green-900/30 rounded-xl p-4 border border-green-500/20 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Save className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-medium">Auto-Save Enabled</span>
                </div>
                <p className="text-sm text-slate-300">
                  All changes are automatically saved as you customize!
                </p>
              </div>

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-colors duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset All</span>
              </button>

              {/* Current Customization Info */}
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Hat:</span>
                  <span className="text-white">{previewCustomization.hat?.name || 'None'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Accessory:</span>
                  <span className="text-white">{previewCustomization.accessory?.name || 'None'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Colors:</span>
                  <span className="text-white">{previewCustomization.customColors ? 'Custom' : 'Original'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customization Panel */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                { id: 'fish', label: 'Select Fish', icon: '🐠' },
                { id: 'hats', label: 'Premium Hats', icon: '👑' },
                { id: 'accessories', label: 'Premium Accessories', icon: '👓' },
                { id: 'colors', label: 'Color Variations', icon: '🎨' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as CustomizationTab)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 min-h-[500px]">
              {renderTabContent()}
            </div>
          </div>
        </div>

        {/* Premium Features Notice */}
        <div className="mt-16 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-2xl p-8 border border-purple-500/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4 font-love-ya">🌟 Premium Customization Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">💰</div>
                <h4 className="text-lg font-semibold text-teal-400 mb-2">Direct Purchase System</h4>
                <p className="text-slate-300 text-sm">
                  Buy hats and accessories directly with your earned money from games!
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">📦</div>
                <h4 className="text-lg font-semibold text-yellow-400 mb-2">Hat Crates Available</h4>
                <p className="text-slate-300 text-sm">
                  Find hat crates in the shop for a chance to get rare and legendary hats!
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">⚡</div>
                <h4 className="text-lg font-semibold text-orange-400 mb-2">Instant Unlock</h4>
                <p className="text-slate-300 text-sm">
                  All purchases are instantly added to your collection and ready to use!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};