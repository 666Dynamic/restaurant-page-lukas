import { Link } from 'react-router-dom'

function WelcomeText() {
  return (
    <>
      <p className="text-lg text-[#525252]">
        Handgemachte Brezeln, jeden Tag aus dem Ofen.
      </p>
      <Link
        to="/speisekarte"
        className="inline-block rounded-full bg-[#FDA30C] px-8 py-3 font-bold text-[#242021]"
      >
        Zur Speisekarte
      </Link>
    </>
  )
}

export default WelcomeText
