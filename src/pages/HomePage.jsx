import HeroSection from '../components/HeroSection'
import FeaturedDishes from '../components/FeaturedDishes'
import OpeningHours from '../components/OpeningHours'

function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <HeroSection />
      <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <FeaturedDishes />
        <OpeningHours />
      </div>
    </div>
  )
}

export default HomePage
