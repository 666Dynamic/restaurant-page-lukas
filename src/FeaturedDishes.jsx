function FeaturedDishes() {
    const dishes = ['Butterbrezel', 'Zimt-Zucker-Brezel', 'Käse-Jalapeño-Brezel']

  return (
     <section>
      <h2>Unsere Empfehlungen</h2>
      <ul>
        {dishes.map((dish) => (
          <li key={dish}>{dish}</li>
        ))}
      </ul>
    </section>
  )
}

export default FeaturedDishes