function FeaturedDishes() {
    const dishes = [
        {name: 'Butterbrezel', price: 3.50},
        {name: 'Zimt-Zucker-Brezel', price: 3.90},
        {name: 'Käse-Jalapeño-Brezel', price: 4.50}
    ];

  return (
     <section>
      <h2 className="text-2xl font-bold text-[#000F9F] mt-8 mb-4">Unsere Empfehlungen</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {dishes.map((dish) => (
          <li className="bg-white rounded-lg p-4 shadow" key={dish.name}>{dish.name} - {dish.price.toFixed(2)} €</li>
        ))}
      </ul>
    </section>
  )
}

export default FeaturedDishes