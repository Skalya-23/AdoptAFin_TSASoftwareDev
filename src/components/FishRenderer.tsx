import React from 'react';
import { AdoptedFish } from '@/lib/types';

interface FishRendererProps {
  fish: AdoptedFish;
  size?: 'small' | 'medium' | 'large';
  showCustomizations?: boolean;
}

export const FishRenderer: React.FC<FishRendererProps> = ({ 
  fish, 
  size = 'medium',
  showCustomizations = true 
}) => {
  const sizeConfig = {
    small: { width: 60, height: 36, eyeSize: 8, finWidth: 12, finHeight: 8 },
    medium: { width: 80, height: 48, eyeSize: 12, finWidth: 16, finHeight: 12 },
    large: { width: 160, height: 96, eyeSize: 16, finWidth: 32, finHeight: 24 }
  };

  const config = sizeConfig[size];
  
  // Use customized colors if available, otherwise use original colors
  const colors = showCustomizations && fish.customizations?.customColors 
    ? { ...fish.colors, ...fish.customizations.customColors }
    : fish.colors;

  const customization = showCustomizations ? fish.customizations : null;

  return (
    <div className="relative" style={{ width: config.width + 20, height: config.height + 20 }}>
      <div 
        className="relative mx-auto opacity-90 shadow-2xl transition-all duration-500"
        style={{
          width: config.width * 0.8,
          height: config.height * 0.83,
          background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary} 50%, ${colors.accent})`,
          boxShadow: `0 0 ${config.width * 0.2}px ${colors.glow}60`,
          borderRadius: '50% / 60%',
          transform: 'scaleX(1.1)',
        }}
      >
        {/* Fish Tail */}
        <div 
          className="absolute top-1/2 transform -translate-y-1/2"
          style={{
            left: -(config.width * 0.06),
            width: config.width * 0.25,
            height: config.height * 0.33,
            background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
            clipPath: 'polygon(0% 50%, 40% 0%, 100% 20%, 100% 80%, 40% 100%)',
            opacity: 0.8,
          }}
        />
        
        {/* Tail fin extension */}
        <div 
          className="absolute top-1/2 transform -translate-y-1/2"
          style={{
            left: -(config.width * 0.09),
            width: config.width * 0.15,
            height: config.height * 0.21,
            background: `linear-gradient(135deg, ${colors.secondary}80, ${colors.accent}60)`,
            clipPath: 'polygon(0% 50%, 60% 20%, 100% 40%, 100% 60%, 60% 80%)',
            opacity: 0.6,
          }}
        />
        
        {/* Fish Eye */}
        <div 
          className="absolute bg-white rounded-full"
          style={{
            top: config.height * 0.17,
            right: config.width * 0.2,
            width: config.eyeSize,
            height: config.eyeSize,
          }}
        >
          <div 
            className="absolute bg-slate-900 rounded-full"
            style={{
              top: config.eyeSize * 0.125,
              left: config.eyeSize * 0.125,
              width: config.eyeSize * 0.5,
              height: config.eyeSize * 0.5,
            }}
          />
          <div 
            className="absolute bg-white rounded-full"
            style={{
              top: config.eyeSize * 0.063,
              right: config.eyeSize * 0.125,
              width: config.eyeSize * 0.25,
              height: config.eyeSize * 0.25,
            }}
          />
        </div>
        
        {/* Fish Fins */}
        <div 
          className="absolute transform -rotate-12"
          style={{ 
            backgroundColor: colors.accent,
            top: 0,
            right: config.width * 0.19,
            width: config.finWidth,
            height: config.finHeight,
            borderRadius: '50% / 60%',
          }}
        />
        <div 
          className="absolute transform rotate-12"
          style={{ 
            backgroundColor: colors.accent,
            bottom: 0,
            right: config.width * 0.19,
            width: config.finWidth,
            height: config.finHeight,
            borderRadius: '50% / 60%',
          }}
        />

        {/* Hat if customized */}
        {customization?.hat && (
          <div 
            className="absolute left-1/2 transform -translate-x-1/2"
            style={{ top: -(config.height * 0.17) }}
          >
            {customization.hat.type === 'crown' && (
              <div className="relative">
                <div 
                  className="rounded-t-lg border-2"
                  style={{ 
                    width: config.width * 0.2,
                    height: config.height * 0.25,
                    backgroundColor: customization.hat.color || '#FFD700',
                    borderColor: '#FFA500',
                  }}
                />
                <div 
                  className="absolute -top-1 left-1/2 transform -translate-x-1/2 bg-red-500 rounded-full"
                  style={{
                    width: config.width * 0.06,
                    height: config.width * 0.06,
                  }}
                />
              </div>
            )}
            {customization.hat.type === 'cap' && (
              <div 
                className="rounded-t-lg border-2"
                style={{
                  width: config.width * 0.25,
                  height: config.height * 0.21,
                  backgroundColor: customization.hat.color || '#3B82F6',
                  borderColor: customization.hat.secondaryColor || '#1E40AF',
                }}
              />
            )}
            {customization.hat.type === 'helmet' && (
              <div 
                className="rounded-full border-2"
                style={{
                  width: config.width * 0.2,
                  height: config.height * 0.25,
                  backgroundColor: customization.hat.color || '#64748B',
                  borderColor: '#475569',
                }}
              />
            )}
            {customization.hat.type === 'hat' && (
              <div 
                className="rounded-t-full border-2"
                style={{
                  width: config.width * 0.22,
                  height: config.height * 0.27,
                  backgroundColor: customization.hat.color || '#7C3AED',
                  borderColor: '#5B21B6',
                }}
              />
            )}
            {customization.hat.type === 'headband' && (
              <div 
                className="rounded-full border-2"
                style={{
                  width: config.width * 0.25,
                  height: config.height * 0.12,
                  backgroundColor: customization.hat.color || '#10B981',
                  borderColor: '#059669',
                }}
              />
            )}
          </div>
        )}

        {/* Accessory if customized */}
        {customization?.accessory && (
          <div className="absolute">
            {customization.accessory.type === 'glasses' && (
              <div 
                className="flex space-x-1"
                style={{
                  top: config.height * 0.17,
                  right: config.width * 0.13,
                }}
              >
                <div 
                  className="bg-black rounded-full border border-gray-300"
                  style={{
                    width: config.width * 0.08,
                    height: config.width * 0.08,
                  }}
                />
                <div 
                  className="bg-black rounded-full border border-gray-300"
                  style={{
                    width: config.width * 0.08,
                    height: config.width * 0.08,
                  }}
                />
              </div>
            )}
            {customization.accessory.type === 'necklace' && (
              <div 
                className="absolute bg-yellow-400 rounded-full"
                style={{
                  bottom: config.height * 0.17,
                  right: config.width * 0.25,
                  width: config.width * 0.25,
                  height: config.width * 0.06,
                  borderRadius: '50px',
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
