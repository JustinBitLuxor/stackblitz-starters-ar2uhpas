'use client';
import Image from 'next/image';

export type VipLevel =
  | 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Royal' | 'King';

interface Props {
  level: VipLevel;
  size?: number;           // px
  className?: string;
}

export default function VipBadge({ level, size = 40, className=''}: Props) {
  return (
    <Image
      src={`/vip-logos/vip-${level.toLowerCase()}.svg`}
      alt={level}
      width={size}
      height={size}
      className={className}
      priority
    />
  );
}
