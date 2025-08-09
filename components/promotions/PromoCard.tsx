"use client";
import { useCountdown } from './useCountdown';
import Link from 'next/link';
import { Clock3, ArrowRight, Play, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '@/theme/ThemeProvider';

interface PromoCardProps {
  title: string;
  desc: string;
  banner: string;
  endTime: number;
  link: string;
  btn?: string;
  categories?: string[];
  id?: string;
}

export default function PromoCard({ title, desc, banner, endTime, link, btn = "Join Now", categories, id }: PromoCardProps) {
  const { days, hours, minutes, seconds } = useCountdown(endTime);
  const [isVisible, setIsVisible] = useState(false);
  const { theme } = useTheme();
  const timeText = days > 0
    ? `${days}d ${hours}h ${minutes}m`
    : `${hours}h ${minutes}m ${seconds}s`;

  const [displayAmount, setDisplayAmount] = useState('0');

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible && title.includes('₱370M')) {
      const target = 370;
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setDisplayAmount(Math.floor(current).toString());
      }, duration / steps);

      return () => clearInterval(timer);
    } else if (title.includes('₱370M')) {
      setDisplayAmount('370');
    }
  }, [isVisible, title]);

  const getBadge = () => {
    if (id === 'evo-bet-win') return { text: '🔥 HOT', color: 'from-red-500 to-orange-500' };
    if (categories?.includes('limited')) return { text: '⚡ LIMITED', color: 'theme-gradient' };
    if (categories?.includes('vip')) return { text: '👑 VIP', color: 'from-yellow-500 to-orange-500' };
    return null;
  };

  const badge = getBadge();

  return (
    <div className="bg-[#F4F4F4] rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-300 overflow-hidden group">
      {/* 活动角标 */}
      {badge && (
        <div className="absolute top-2 left-2 z-10">
          <div
            className={`
              px-2 py-1 text-white text-xs font-bold uppercase tracking-wide
              rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]
              border border-white/20
            `}
            style={badge.color === 'theme-gradient' ? { background: 'var(--theme-gradient)' } : undefined}
          >
            {badge.text}
          </div>
        </div>
      )}

      {/* 图片区域 */}
      <div className="relative">
        <img 
          src={banner} 
          alt={title} 
          className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        {/* 渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>

      {/* 内容区域 */}
      <div className="p-3">
        {/* 标题 */}
        <h2 className="font-semibold text-sm text-gray-900 mb-2 leading-tight">
          {title.includes('₱') ? (
            <>
              {title.split('₱')[0]}
              <span className="text-lg font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                ₱{title.includes('₱370M') ? `${displayAmount}M` : title.split('₱')[1].split(' in')[0]}
              </span>
              {title.includes(' in') && (
                <span className="text-gray-600">
                  {title.split('₱')[1].split(' in')[1]}
                </span>
              )}
            </>
          ) : (
            title
          )}
        </h2>

        {/* 描述 */}
        <p className="text-gray-600 text-xs mb-3 line-clamp-2">
          {desc}
        </p>

        {/* 倒计时 */}
        <div className="flex items-center gap-1 mb-3 text-xs text-gray-500">
          <Clock3 className="w-3 h-3 text-gray-400" />
          <span className="font-medium">Ends in: {timeText}</span>
        </div>

        {/* 按钮 */}
        <Link href={link}>
          <span 
            className="inline-block w-full px-3 py-2 rounded-lg text-center text-white font-semibold text-sm shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-1"
            style={{ background: 'var(--theme-gradient)' }}
          >
            {btn === 'Join Now' ? (
              <Play className="w-3 h-3" />
            ) : btn === 'Learn More' ? (
              <ArrowRight className="w-3 h-3" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            {btn}
          </span>
        </Link>
      </div>
    </div>
  );
}
