import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import AboutSection from './components/AboutSection.jsx'
import QuizSection from './components/QuizSection.jsx'
import QuizPlayPage from './components/QuizPlayPage.jsx'
import FaqSection from './components/FaqSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const quizRoute = window.location.pathname.match(/^\/kuis\/level\/([1-5])\/?$/)
  if (quizRoute) return <QuizPlayPage levelNumber={Number(quizRoute[1])} />

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <QuizSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}
