import FeaturedDishes from '../components/FeaturedDishes'

function MenuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-heading text-4xl font-bold">Speisekarte</h1>
      <p className="mt-4 text-[#525252]">
        Alle unsere Brezeln werden jeden Tag frisch von Hand gemacht.
      </p>
      <div className="mt-8">
        <FeaturedDishes />
      </div>
    </div>
  )
}

export default MenuPage
