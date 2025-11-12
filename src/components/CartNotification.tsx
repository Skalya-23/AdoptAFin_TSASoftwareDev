import React, { useEffect, useState } from 'react';
import { CheckCircle, ShoppingCart, X, Sparkles } from 'lucide-react';
import { Fish, Egg } from '@/lib/types';

interface CartNotificationProps {
  show: boolean;
  item: Fish | Egg | null;
  type: 'fish' | 'egg' | null;
  onClose: () => void;
}

export const CartNotification: React.FC<CartNotificationProps> = ({ 
  show, 
  item, 
  type, 
  onClose 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (show && item) {
        setIsVisible(true);
        setIsExiting(false);

        const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
            setIsVisible(false);
            onClose();
        }, 300);
        }, 3000);

        return () => clearTimeout(timer);
    }
    }, [show, item]);


  if (!isVisible && !show) return null;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-600 to-gray-700';
      case 'rare': return 'from-blue-600 to-blue-700';
      case 'epic': return 'from-purple-600 to-purple-700';
      case 'legendary': return 'from-orange-600 to-orange-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const getItemName = () => {
    if (!item) return '';
    if (type === 'egg') {
      return `${(item as Egg).type} Egg`;
    }
    return (item as Fish).name;
  };

  const getItemColors = () => {
    if (type === 'fish' && 'colors' in item!) {
      return (item as Fish).colors;
    }
    return {
      primary: '#14B8A6',
      secondary: '#5EEAD4',
      accent: '#67E8F9',
      glow: '#A5F3FC'
    };
  };

  return (
    <div className={`
      fixed top-24 right-6 z-50 transition-all duration-300 ease-spring
      ${show && !isExiting 
        ? 'transform translate-x-0 opacity-100 scale-100' 
        : 'transform translate-x-full opacity-0 scale-95'
      }
    `}>
      <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 backdrop-blur-xl rounded-2xl border border-teal-500/30 shadow-2xl overflow-hidden max-w-sm">
        
        {/* Success header with animation */}
        <div className="bg-gradient-to-r from-teal-500/20 to-green-500/20 px-6 py-4 border-b border-teal-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <CheckCircle className="w-6 h-6 text-teal-400 animate-bounce-in" />
                <div className="absolute inset-0 bg-teal-400/30 rounded-full animate-ping" />
              </div>
              <div>
                <h3 className="text-white text-lg font-love-ya">Added to Cart!</h3>
                <p className="text-teal-300 text-sm">Ready for checkout</p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Item details */}
        <div className="p-6">
          <div className="flex items-center space-x-4">
            
            {/* Item visual representation */}
            <div className="relative">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg relative overflow-hidden"
                style={{
                  background: type === 'fish' 
                    ? `linear-gradient(135deg, ${getItemColors().primary}, ${getItemColors().secondary})`
                    : `linear-gradient(135deg, ${getRarityColor(item?.rarity || 'common')})`
                }}
              >
                {/* Item icon */}
                <span className="text-2xl">
                  {type === 'egg' ? '🥚' : '🐠'}
                </span>
                
                {/* Animated glow effect */}
                <div 
                  className="absolute inset-0 rounded-full opacity-30 animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${getItemColors().glow}, transparent)`
                  }}
                />
              </div>
              
              {/* Floating particles */}
              {item?.rarity === 'legendary' && (
                <>
                  <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-orange-400 animate-pulse" />
                  <Sparkles className="absolute -bottom-1 -left-1 w-3 h-3 text-yellow-400 animate-pulse animation-delay-300" />
                </>
              )}
            </div>

            {/* Item info */}
            <div className="flex-1">
              <h4 className="text-white font-bold text-lg truncate">
                {getItemName()}
              </h4>
              
              {/* Rarity badge */}
              {item?.rarity && (
                <div className={`
                  inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mt-2
                  bg-gradient-to-r ${getRarityColor(item.rarity)} text-white
                `}>
                  {item.rarity.toUpperCase()}
                </div>
              )}
              
              {/* Price */}
              {item?.price && (
                <p className="text-coral-400 font-bold text-lg mt-1">
                  ${item.price}
                </p>
              )}
            </div>
          </div>

          {/* Action hint */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <ShoppingCart className="w-4 h-4" />
              <span>Item added successfully</span>
            </div>
          </div>
        </div>

        {/* Animated progress bar */}
        <div className="h-1 bg-slate-700">
          <div className="h-full bg-gradient-to-r from-teal-500 to-blue-600 animate-fill-width" />
        </div>
      </div>
    </div>
  );
};