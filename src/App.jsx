import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-[#242021]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/speisekarte" element={<MenuPage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-5xl px-4 py-10">
                  <h1 className="font-heading text-4xl font-bold">
                    Seite nicht gefunden
                  </h1>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
