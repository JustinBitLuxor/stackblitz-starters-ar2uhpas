"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import GameCard, { Game } from "@/components/games/GameCard";
import data from "@/data/homepage-init.json";

export default function GameSectionSlider() {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    const popularGames = data.games.filter((g: any) => g.category === "popular");
    setGames(popularGames);
  }, []);

  return (
    <section className="w-full px-4 py-5">
      <h2 className="text-lg font-bold mb-3 text-[#232A36]">Popular Games</h2>
      <Swiper
        spaceBetween={12}
        slidesPerView={2.2}
        navigation
        modules={[Navigation]}
        className="!overflow-visible"
      >
        {games.map((game) => (
          <SwiperSlide key={game.id} className="!w-auto">
            <GameCard game={game} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
