import NavBar from './NavBar'
import HomePage from './HomePage'
import Footer from './Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-[#242021]">
      <NavBar />
      <main className="flex-1">
        <HomePage />
      </main>
      <Footer />
    </div>
  )
}

export default App
