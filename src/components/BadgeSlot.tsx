import React from 'react';
import { Check } from 'lucide-react';
import { CoreValueConfig, SchoolInfo } from '../data/pledgeContent';

interface CrestSlotProps {
  school: SchoolInfo;
  variant?: 'cover' | 'certificate';
}

export const CrestSlot: React.FC<CrestSlotProps> = ({ school, variant = 'cover' }) => {
  const isCover = variant === 'cover';

  if (school.crestImageUrl) {
    return (
      <div
        className={`flex items-center justify-center rounded-full overflow-hidden bg-white ${
          isCover
            ? 'h-24 w-24 sm:h-28 sm:w-28 border-2 border-[#F4F1EA]/85 shadow-md'
            : 'h-16 w-16 border border-zinc-300 shadow-xs'
        }`}
      >
        <img
          src={school.crestImageUrl}
          alt={`${school.schoolName} 교표`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain p-0.5"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={school.crestName}
      className={`flex flex-col items-center justify-center rounded-full border-2 border-dashed text-center select-none ${
        isCover
          ? 'h-24 w-24 sm:h-28 sm:w-28 bg-zinc-300/90 border-zinc-400 text-zinc-700 shadow-inner'
          : 'h-16 w-16 bg-zinc-200 border-zinc-400 text-zinc-700'
      }`}
    >
      <span className={`font-medium leading-tight px-2 ${isCover ? 'text-xs' : 'text-[10px]'}`}>
        {school.crestName}
      </span>
    </div>
  );
};

interface BadgeSlotProps {
  value: CoreValueConfig;
  earned: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onDarkSurface?: boolean;
  showLabel?: boolean;
}

export const BadgeSlot: React.FC<BadgeSlotProps> = ({
  value,
  earned,
  size = 'md',
  onDarkSurface = false,
  showLabel = true,
}) => {
  // When an actual circular badge illustration is set, render it cleanly in a circle without a square box
  if (value.badgeImageUrl) {
    const circleSizes: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
      xs: 'w-14 h-14 sm:w-16 sm:h-16',
      sm: 'w-[74px] h-[74px]',
      md: 'w-[88px] h-[88px]',
      lg: 'w-32 h-32',
    };

    const labelSizes: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
      xs: 'text-[11px]',
      sm: 'text-xs',
      md: 'text-xs',
      lg: 'text-sm',
    };

    return (
      <div
        className="relative flex flex-col items-center gap-1.5 select-none"
        title={earned ? `${value.badgeName} (획득 완료)` : `${value.badgeName} (미획득)`}
      >
        <div className={`relative rounded-full ${circleSizes[size]}`}>
          <img
            src={value.badgeImageUrl}
            alt={value.badgeName}
            referrerPolicy="no-referrer"
            className={`h-full w-full rounded-full object-contain drop-shadow-sm transition-all duration-300 ${
              earned ? '' : 'grayscale contrast-95 opacity-80'
            }`}
          />
          {earned && size !== 'xs' && (
            <span
              className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#F4F1EA] text-white shadow-xs"
              style={{ backgroundColor: value.accentColor }}
              aria-label="획득"
            >
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
          )}
        </div>

        {showLabel && (
          <span
            className={`font-medium leading-none whitespace-nowrap ${labelSizes[size]} ${
              onDarkSurface
                ? earned
                  ? 'text-[#F4F1EA]'
                  : 'text-[#C6D0EB]'
                : earned
                  ? 'font-semibold'
                  : 'text-zinc-500'
            }`}
            style={!onDarkSurface && earned ? { color: value.accentColor } : undefined}
          >
            {value.name}
          </span>
        )}
      </div>
    );
  }

  const sizeClasses: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
    xs: 'w-12 h-14 p-1',
    sm: 'w-[72px] h-[84px] p-1.5',
    md: 'w-[86px] h-[100px] p-2',
    lg: 'w-28 h-32 p-2.5',
  };

  const textClasses: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
    xs: 'text-[10px]',
    sm: 'text-[11px]',
    md: 'text-xs',
    lg: 'text-sm',
  };

  const grayBg = onDarkSurface
    ? 'bg-zinc-200/90 border-zinc-400 text-zinc-700'
    : 'bg-zinc-200/85 border-zinc-400/80 text-zinc-600';

  return (
    <div
      className={`relative flex flex-col items-center justify-between rounded-sm border-2 transition-all duration-300 select-none ${
        sizeClasses[size]
      } ${
        earned
          ? 'shadow-sm'
          : `${grayBg} grayscale opacity-85`
      }`}
      style={
        earned
          ? {
              backgroundColor: value.accentSoftBg,
              borderColor: value.accentColor,
              color: '#1C1F24',
            }
          : undefined
      }
      title={earned ? `${value.badgeName} (획득 완료)` : `${value.badgeName} (미획득)`}
    >
      <div className="w-full flex items-center justify-between leading-none">
        <span
          className="font-mono-meta text-[9px] font-medium"
          style={earned ? { color: value.accentColor } : { color: '#71717A' }}
        >
          0{value.order}
        </span>
        {earned && (
          <span
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: value.accentColor }}
            aria-label="획득"
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
        )}
      </div>

      <div
        className={`w-full flex-1 my-0.5 rounded-[2px] flex items-center justify-center text-center ${
          earned ? 'bg-[#FAF8F3] border' : 'bg-zinc-300/75 border border-zinc-400/60'
        }`}
        style={earned ? { borderColor: value.accentBorder } : undefined}
      >
        <span
          className={`font-semibold leading-tight break-keep px-1 ${textClasses[size]}`}
          style={earned ? { color: value.accentColor } : { color: '#52525B' }}
        >
          {value.badgeName}
        </span>
      </div>

      <span
        className="font-mono-meta text-[9px] tracking-tight leading-none truncate max-w-full"
        style={earned ? { color: value.accentColor } : { color: '#71717A' }}
      >
        {earned ? '획득' : '미획득'}
      </span>
    </div>
  );
};
