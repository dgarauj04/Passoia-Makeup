import Header from "./components/Header/Header"
import BannerMain from "./components/Banner/BannerMain"
import BannerBottom from "./components/Banner/BannerBottom"
import banner1 from "./assets/images/banner.png"
import banner2 from "./assets/images/banner2.png"
import Looks from "./components/Looks/Looks"
import Lancamentos from "./components/Lancamentos/Lancamentos"
import Footer from "./components/Footer/Footer"

function App() {

  return (
    <>
    <Header />
    <main>
    <BannerMain image={banner1} alternative="" />
    <Looks />
    <Lancamentos />
    <BannerBottom image={banner2} alternative="" />
    </main>
    <Footer />
    </>
  )
}

export default App
