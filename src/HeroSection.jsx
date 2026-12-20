import RestaurantName from './RestaurantName'
import WelcomeText from './WelcomeText'
import HeroImage from './HeroImage'

function HeroSection() {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <RestaurantName />
        <WelcomeText />
      </div>
      <HeroImage />
    </section>
  )
}

export default HeroSection
