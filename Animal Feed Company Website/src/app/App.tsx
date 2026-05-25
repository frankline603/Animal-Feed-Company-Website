import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WhyFirstChoice } from "./components/WhyFirstChoice";
import { ProductShowcase } from "./components/ProductShowcase";
import { Outlets } from "./components/Outlets";
import { FarmerSuccessStory } from "./components/FarmerSuccessStory";
import { Footer } from "./components/Footer";
import { AboutUs } from "./components/AboutUs";
import { Products } from "./components/Products";
import { OutletsPage } from "./components/OutletsPage";
import { TipsPage } from "./components/TipsPage";
import { CategoryProductsPage } from "./components/CategoryProductsPage";
import { ScrollToTopButton } from "./components/ScrollToTopButton";

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedCategory(null); // Reset category selection when navigating
    // Smooth scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage('category-products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Your original Home Page content - completely unchanged
  const HomePage = () => (
    <>
      <Hero />
      <WhyFirstChoice />
      <ProductShowcase onNavigate={handleNavigate} />
      <Outlets />
      <FarmerSuccessStory />
    </>
  );

  return (
    <div className="min-h-screen">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />

      <main>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutUs onNavigate={handleNavigate} />}
        {currentPage === 'products' && <Products onNavigate={handleNavigate} onSelectCategory={handleSelectCategory} />}
        {currentPage === 'outlets' && <OutletsPage />}
        {currentPage === 'tips' && <TipsPage onNavigate={handleNavigate} />}
        {currentPage === 'category-products' && selectedCategory && <CategoryProductsPage categoryId={selectedCategory} onNavigate={handleNavigate} />}
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}