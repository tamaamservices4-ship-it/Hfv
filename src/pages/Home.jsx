import Hero from '../components/home/Hero'
import CategoryShowcase from '../components/home/CategoryShowcase'
import FeaturedProducts from '../components/home/FeaturedProducts'
import PromoBanner from '../components/home/PromoBanner'
import BrandStory from '../components/home/BrandStory'
import Testimonials from '../components/home/Testimonials'
import InstagramGallery from '../components/home/InstagramGallery'
import FinalCTA from '../components/home/FinalCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      <PromoBanner />
      <BrandStory />
      <Testimonials />
      <InstagramGallery />
      <FinalCTA />
    </>
  )
}
