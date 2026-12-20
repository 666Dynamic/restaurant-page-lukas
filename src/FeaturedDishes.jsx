function FeaturedDishes() {
    const dishes = [
        {name: 'Butterbrezel', price: 3.50},
        {name: 'Zimt-Zucker-Brezel', price: 3.90},
        {name: 'Käse-Jalapeño-Brezel', price: 4.50}
    ];

  return (
     <section>
      <h2>Unsere Empfehlungen</h2>
      <ul>
        {dishes.map((dish) => (
          <li key={dish.name}>{dish.name} - {dish.price.toFixed(2)} €</li>
        ))}
      </ul>
    </section>
  )
}

export default FeaturedDishes