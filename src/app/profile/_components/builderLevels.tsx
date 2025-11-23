import React from 'react';
import { Icon } from '@iconify/react';

/**
 * BuilderLevels Component
 *
 * Dynamically displays builder levels similar to the provided design.
 * Current level has highlighted border and glow; previous levels appear as achieved.
 *
 * Tailwind Variables:
 *  fontColor2: #ffffff
 *  bgColor12: #ffffff
 *  fontColor14 / bgColor14 / borderColor14: #A6EFFE
 */



type Level = {
  name: string;
  icon: string;
  desc?: string;
};

interface BuilderLevelsProps {
  levels: Level[];
  currentLevel?: string;
}

export default function BuilderLevels({ levels, currentLevel = 'Momentum Builder' }: BuilderLevelsProps) {
  const currentIndex = levels.findIndex(l => l.name === currentLevel);

  return (
    <div className="flex flex-col items-center justify-center  bg-black ">
      <div className="flex flex-col-reverse gap-6 relative">
        {levels.map((level, index) => {
          const isAchieved = index <= currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <div
              key={level.name}
              className={`relative flex items-center gap-3 text-fontColor2 rounded-lg px-6 py-3 border transition-all duration-300 w-[260px] justify-center mx-auto
                ${isCurrent
                  ? 'border-borderColor14 shadow-[0_0_10px_#00D2C9] bg-transparent'
                  : isAchieved
                  ? 'border-white text-white'
                  : 'border-gray-500 text-gray-400'}
              `}
            >
              <Icon icon={level.icon} className="text-lg" />
              <span className="font-semibold tracking-wide">{level.name}</span>
              {index != 0 && (
              <div
                className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 h-6 w-[2px] 
                  ${isAchieved ? 'bg-bgColor14' : 'bg-gray-500'}
                `}
              />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

