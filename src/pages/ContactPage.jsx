import OpeningHours from '../components/OpeningHours'

function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-heading text-4xl font-bold">Kontakt</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-heading text-2xl font-bold">Adresse</h2>
          <p className="mt-6">Tante Annas Brezeln</p>
          <p>Musterstraße 12</p>
          <p>10115 Berlin</p>
        </section>
        <OpeningHours />
      </div>
    </div>
  )
}

export default ContactPage
