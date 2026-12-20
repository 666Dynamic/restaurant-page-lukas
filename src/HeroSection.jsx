import RestaurantName from './RestaurantName'
import WelcomeText from './WelcomeText'
import HeroImage from './HeroImage'

function HeroSection() {
  return (
    <section className="space-y-4">
      <HeroImage />
      <RestaurantName />
      <WelcomeText />
    </section>
  )
}

export default HeroSection