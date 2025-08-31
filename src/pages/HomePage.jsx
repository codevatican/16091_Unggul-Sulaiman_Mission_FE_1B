import Layout from "../components/Layout/Layout.jsx";
import Hero from "../components/Sections/Hero.jsx";
import MelanjutkanTonton from "../components/Sections/MelanjutkanTonton.jsx";
import TopRatingFilmSeries from "../components/Sections/TopRatingFilmSeries.jsx";
import FilmTrending from "../components/Sections/FilmTrending.jsx";
import RilisBaru from "../components/Sections/RilisBaru.jsx";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <MelanjutkanTonton />
      <TopRatingFilmSeries />
      <FilmTrending />
      <RilisBaru />
    </Layout>
  );
}
