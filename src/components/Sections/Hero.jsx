import PosterHero from "../Cards/PosterHero.jsx";
import HighlightHero from "../../assets/Poster/landscape_duty_after_school.png";

export default function HeroSection() {
  const films = [
    {
      id: 1,
      name: "Duty After School",
      title: "Duty After School",
      image: HighlightHero,
      rating: 4.5,
      badge: "Episode Baru",
    },
  ];

  return (
    <section>
      <div className="w-full mx-auto pt-20">
        <div className="grid grid-cols-12">
          {films.map((item) => (
            <PosterHero key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
