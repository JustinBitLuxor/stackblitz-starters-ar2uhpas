"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const banners = [
  {
    image: "/promo/bonus-panda.jpg",
    title: "100% Welcome Bonus",
    subtitle: "Join now and double your first deposit!",
    link: "/register",
  },
  {
    image: "/promo/vip-cashback.jpg",
    title: "VIP Cashback Daily",
    subtitle: "More you play, more you earn.",
    link: "/vip",
  },
];

export default function HeroBanner() {
  return (
    <section className="w-full mt-12">
      <Swiper
        loop
        pagination={{ el: ".swiper-pagination", clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className="w-full h-48 relative"
      >
        {banners.map((b, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-48">
              <Image
                src={b.image}
                alt={b.title}
                fill
                className="object-cover rounded-xl mx-4"
                sizes="(max-width: 768px) 100vw"
                priority={i === 0}
              />
              {/* 黑色渐变蒙层 */}
              <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/70 to-transparent rounded-b-xl" />
              <div className="absolute bottom-3 left-5 text-white drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <div className="text-lg font-bold">{b.title}</div>
                <div className="text-xs">{b.subtitle}</div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <div className="swiper-pagination absolute bottom-1.5 w-full flex justify-center items-center z-10" />
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: white;
          opacity: 0.5;
          transition: all 0.3s ease;
          margin: 0 4px !important;
        }
        .swiper-pagination-bullet-active {
          width: 16px;
          background: #ffffff;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
