import DescriptionSection from "./descriptionSection"
import Footer from "./Footer"
import HeroSection from "./HeroSection"
import SecondSection from "./SecondSection"

function LandingPage() {
  return (
    <>
      <div className="background-grille-lumineuse">
        <HeroSection />
        <SecondSection />
        <DescriptionSection />
        <Footer />
      </div>
    </>
  )
}

export default LandingPage