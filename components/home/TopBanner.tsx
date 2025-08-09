import React from 'react';

const banners = [
  {
    type: 'video',
    src: '/videos/gold-blitz.mp4',
    title: 'GOLD BLITZ',
    subtitle: 'Max Win 1500x / ₱250K Winner',
    playingCount: 3100,
    buttonText: 'Play Now',
    buttonType: 'primary',
  },
  {
    type: 'image',
    src: '/images/banner2.jpg',
    title: 'LUCKY RABBIT',
    subtitle: 'Big Win Event',
    buttonText: 'Detail',
    buttonType: 'secondary',
  },
];

function BannerCard({ type, src, title, subtitle, playingCount, buttonText, buttonType }: any) {
  return (
    <div className="relative w-full h-40 bg-black mb-2 rounded-xl overflow-hidden shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
      {type === 'video' ? (
        <video src={src} autoPlay loop muted className="w-full h-full object-cover" />
      ) : (
        <img src={src} alt={title} className="w-full h-full object-cover" />
      )}
      {/* 左下角蒙层 */}
      {type === 'video' && (
        <div className="absolute left-3 bottom-3 flex items-center bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1 text-white text-xs">
          <span className="w-1.5 h-2.5 bg-green-400 rounded-full mr-1.5 inline-block" />
          {playingCount?.toLocaleString()} playing
        </div>
      )}
      {/* 右上角按钮 */}
      <button
        className={`absolute right-3 top-3 px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 hover:scale-105 ${
          buttonType === 'primary'
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-white/90 text-gray-700 hover:bg-white'
        }`}
      >
        {buttonText}
      </button>
      {/* 标题和副标题 */}
      <div className="absolute left-3 bottom-8 text-white drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
        <div className="text-base font-bold">{title}</div>
        {subtitle && <div className="text-xs opacity-90">{subtitle}</div>}
      </div>
    </div>
  );
}

const TopBanner: React.FC = () => {
  return (
    <div className="w-full px-4 pt-4 pb-4">
      <div className="rounded-xl overflow-hidden">
        {banners.map((item, idx) => (
          <BannerCard key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};

export default TopBanner; 