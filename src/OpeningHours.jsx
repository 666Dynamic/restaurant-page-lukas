function OpeningHours() {
  return (
    <section>
      <h2 className="font-heading text-2xl font-bold">Öffnungszeiten</h2>
      <dl className="mt-6 space-y-3">
        <div className="flex justify-between">
          <dt>Montag – Freitag</dt>
          <dd>08:00 – 19:00</dd>
        </div>
        <div className="flex justify-between">
          <dt>Samstag</dt>
          <dd>09:00 – 20:00</dd>
        </div>
        <div className="flex justify-between">
          <dt>Sonntag</dt>
          <dd>10:00 – 18:00</dd>
        </div>
      </dl>
    </section>
  )
}

export default OpeningHours
