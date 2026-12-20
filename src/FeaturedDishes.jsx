function FeaturedDishes() {
  const dishes = [
    { name: 'Butterbrezel', price: 3.5 },
    { name: 'Zimt-Zucker-Brezel', price: 3.9 },
    { name: 'Käse-Jalapeño-Brezel', price: 4.5 },
  ]

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold">Unsere Lieblinge</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {dishes.map((dish) => (
          <li key={dish.name} className="rounded-2xl bg-white p-3.5 text-center shadow-sm">
            <img
              src="/hero.svg"
              alt={dish.name}
              className="h-40 w-full rounded-2xl bg-[#FDE8C2] object-cover"
            />
            <p className="mt-4 font-bold">{dish.name}</p>
            <p className="text-[#525252]">
              {dish.price.toFixed(2).replace('.', ',')} €
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FeaturedDishes
