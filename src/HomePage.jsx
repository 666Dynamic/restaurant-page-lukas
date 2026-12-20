import HeroSection from './HeroSection'
import OpeningHours from './OpeningHours'
import FeaturedDishes from './FeaturedDishes'

function HomePage() {
  return (
    <section className="max-w-4xl mx-auto p-4">
      <HeroSection />
      <FeaturedDishes />
      <OpeningHours />
    </section>
  )
}

export default HomePage