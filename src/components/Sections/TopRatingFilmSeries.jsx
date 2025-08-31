import { useEffect, useRef, useState } from "react";
import PosterPortrait from "../Cards/PosterPortrait.jsx";
import ArrowLeft from "../../assets/arrow-left.svg";
import ArrowRight from "../../assets/arrow-right.svg";

import PosterFastx from "../../assets/Poster/portrait_fast_x.png";
import PosterGOTG from "../../assets/Poster/portrait_guardians_of_the_galaxy.png";
import PosterTheBatman from "../../assets/Poster/portrait_the_batman.png";
import PosterTTW from "../../assets/Poster/portrait_the_tomorrow_war.png";
import PosterBaymax from "../../assets/Poster/portrait_baymax.png";
import PosterBlueLock from "../../assets/Poster/portrait_blue_lock.png";

export default function TopRatingSection() {
  const listRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth < 640);
    handle();
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const id = setInterval(() => {
      if (!hover && listRef.current) listRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(id);
  }, [isMobile, hover]);

  const films = [
    { id: 1, name: "Fast X", title: "Fast X", image: PosterFastx, rating: 4.5, badge: "" },
    { id: 2, name: "Guardians Of The Galaxy", title: "Guardians Of The Galaxy", image: PosterGOTG, rating: 4.5, badge: "Top 10" },
    { id: 3, name: "The Batman", title: "The Batman", image: PosterTheBatman, rating: 4.5, badge: "" },
    { id: 4, name: "The Tomorrow War", title: "The Tomorrow War", image: PosterTTW, rating: 4.5, badge: "" },
    { id: 5, name: "Baymax", title: "Baymax", image: PosterBaymax, rating: 4.5, badge: "" },
    { id: 6, name: "Blue Lock", title: "Blue Lock", image: PosterBlueLock, rating: 4.5, badge: "Episode Baru" },
  ];

  const scrollByX = (x) => listRef.current?.scrollBy({ left: x, behavior: "smooth" });

  return (
    <section>
      <div className="px-8 py-8 sm:py-10 lg:py-16 sm:px-10 lg:px-16 overflow-x-hidden relative bg-background">
        <h1 className="text-1xl sm:text-3xl md:text-3xl lg:text-4xl font-bold font-myFont text-white mb-4 sm:mb-5 md:mb-6 lg:mb-8">
          Top Rating Film dan Series Hari ini
        </h1>

        <button
          onClick={() => scrollByX(-320)}
          className="absolute items-center top-1/2 -translate-y-1/2 sm:left-5 md:left-5 lg:left-10 text-center sm:z-10 sm:text-2xl sm:text-white sm:bg-gray-800 sm:hover:bg-secondary sm:cursor-pointer sm:border-1 sm:border-gray-600 sm:rounded-full sm:px-2 sm:py-2 md:px-2 md:py-2 lg:px-3 lg:py-3 hidden sm:block"
          aria-label="Previous"
        >
          <img src={ArrowLeft} className="w-7 h-7" alt="prev"/>
        </button>

        <button
          onClick={() => scrollByX(320)}
          className="absolute items-center top-1/2 -translate-y-1/2 sm:right-5 md:right-5 lg:right-10 text-center sm:z-10 sm:text-2xl sm:text-white sm:bg-gray-800 sm:hover:bg-secondary sm:cursor-pointer sm:border-1 sm:border-gray-600 sm:rounded-full sm:px-2 sm:py-2 md:px-2 md:py-2 lg:px-3 lg:py-3 hidden sm:block"
          aria-label="Next"
        >
          <img src={ArrowRight} className="w-7 h-7" alt="next"/>
        </button>

        <div
          ref={listRef}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="relative rounded-lg flex gap-4 w-full overflow-x-auto hide-scrollbar"
        >
          {films.map((item) => (
            <div key={item.id} className="min-w-[200px] sm:min-w-[220px] md:min-w-[240px] lg:min-w-[260px]">
              <PosterPortrait {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
