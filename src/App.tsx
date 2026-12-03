import { Fragment } from "react";
import { countries } from "./data/countries";
import { CountryCodPage, CountryHomePage, CountryPricingPage, CountryRegisterPage } from "./pages/country/CountryPages";
import { SaudiVsSallaPage } from "./pages/country/SaudiVsSallaPage";
import { AnswersPage } from "./pages/AnswersPage";
import { MediaBuyersPage } from "./pages/MediaBuyersPage";
import { MediaBuyerLoginPage } from "./pages/MediaBuyerLoginPage";
import { MediaBuyerDashboardPage } from "./pages/MediaBuyerDashboardPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { DownloadPage } from "./pages/DownloadPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { DevelopersPage } from "./pages/DevelopersPage";
import { PricingPage } from "./pages/PricingPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import RegisterPage from "./pages/RegisterPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { IntegrationsPage } from "./pages/IntegrationsPage";
import { Analytics } from "./components/Analytics";
import { AnalyticsConsent } from "./components/AnalyticsConsent";
import { SEO } from "./components/SEO";
import { ThemesPage } from "./pages/ThemesPage";
import { LandingPagesPage } from "./pages/LandingPagesPage";
// Industry pages
import { RestaurantsPage } from "./pages/industries/RestaurantsPage";
import { ClothingPage } from "./pages/industries/ClothingPage";
import { ElectronicsPage } from "./pages/industries/ElectronicsPage";
import { CosmeticsPage } from "./pages/industries/CosmeticsPage";
import { FurniturePage } from "./pages/industries/FurniturePage";
// Blog
import { BlogIndexPage } from "./pages/blog/BlogIndexPage";
import { BlogArticlePage } from "./pages/blog/BlogArticlePage";
// Learning center
import { LearnIndexPage } from "./pages/learn/LearnIndexPage";
import { LearnGuidePage } from "./pages/learn/LearnGuidePage";
// Compare (competitor) pages
import { CompareIndexPage } from "./pages/compare/CompareIndexPage";
import { VsEasyOrdersPage } from "./pages/compare/VsEasyOrdersPage";
import { VsShopifyPage } from "./pages/compare/VsShopifyPage";
import { VsSallaPage } from "./pages/compare/VsSallaPage";
import { VsWooCommercePage } from "./pages/compare/VsWooCommercePage";
// English route tree
import {
  EnglishAboutPage,
  EnglishBlogArticlePage,
  EnglishBlogIndexPage,
  EnglishClothingPage,
  EnglishCompareIndexPage,
  EnglishContactPage,
  EnglishCosmeticsPage,
  EnglishElectronicsPage,
  EnglishFurniturePage,
  EnglishGettingStartedPage,
  EnglishHomePage,
  EnglishIntegrationsPage,
  EnglishPricingPage,
  EnglishPrivacyPage,
  EnglishRegisterPage,
  EnglishRestaurantsPage,
  EnglishSolutionsPage,
  EnglishTermsPage,
  EnglishThemesPage,
  EnglishVsEasyOrdersPage,
  EnglishVsSallaPage,
  EnglishVsShopifyPage,
  EnglishVsWooCommercePage,
} from "./pages/english/EnglishPages";

export function AppRoutes() {
  return (
    <>
      <SEO />
      <Analytics />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="download" element={<DownloadPage />} />
          <Route path="en/download" element={<DownloadPage language="en" />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="solutions" element={<SolutionsPage />} />
          <Route path="integrations" element={<IntegrationsPage />} />
          <Route path="themes" element={<ThemesPage />} />
          <Route path="landing-pages" element={<LandingPagesPage />} />
          <Route path="getting-started" element={<DevelopersPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="en/login" element={<LoginPage language="en" />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          {/* Industry landing pages */}
          <Route path="store/restaurants" element={<RestaurantsPage />} />
          <Route path="store/clothing" element={<ClothingPage />} />
          <Route path="store/electronics" element={<ElectronicsPage />} />
          <Route path="store/cosmetics" element={<CosmeticsPage />} />
          <Route path="store/furniture" element={<FurniturePage />} />
          {/* Blog */}
          <Route path="blog" element={<BlogIndexPage />} />
          <Route path="blog/:slug" element={<BlogArticlePage />} />
          {/* Learning center */}
          <Route path="learn" element={<LearnIndexPage />} />
          <Route path="learn/:slug" element={<LearnGuidePage />} />
          {/* Compare / competitor pages */}
          <Route path="compare" element={<CompareIndexPage />} />
          <Route path="compare/easyorders" element={<VsEasyOrdersPage />} />
          <Route path="compare/shopify" element={<VsShopifyPage />} />
          <Route path="compare/salla" element={<VsSallaPage />} />
          <Route path="compare/woocommerce" element={<VsWooCommercePage />} />
          {/* Country versions (ar-sa, ar-ae, …): Arabic pages with the country's currency and prices */}
          {countries.map((country) => (
            <Fragment key={country.slug}>
              <Route path={country.slug} element={<CountryHomePage country={country} />} />
              <Route path={`${country.slug}/pricing`} element={<CountryPricingPage country={country} />} />
              <Route path={`${country.slug}/cod`} element={<CountryCodPage country={country} />} />
              <Route path={`${country.slug}/register`} element={<CountryRegisterPage country={country} />} />
            </Fragment>
          ))}
          <Route path="ar-sa/compare/salla" element={<SaudiVsSallaPage />} />
          <Route path="answers" element={<AnswersPage />} />
          <Route path="media-buyers" element={<MediaBuyersPage />} />
          <Route path="media-buyers/login" element={<MediaBuyerLoginPage />} />
          <Route path="media-buyers/dashboard" element={<MediaBuyerDashboardPage />} />
          {/* English localized pages */}
          <Route path="en" element={<EnglishHomePage />} />
          <Route path="en/solutions" element={<EnglishSolutionsPage />} />
          <Route path="en/integrations" element={<EnglishIntegrationsPage />} />
          <Route path="en/themes" element={<EnglishThemesPage />} />
          <Route path="en/landing-pages" element={<LandingPagesPage language="en" />} />
          <Route path="en/getting-started" element={<EnglishGettingStartedPage />} />
          <Route path="en/pricing" element={<EnglishPricingPage />} />
          <Route path="en/contact" element={<EnglishContactPage />} />
          <Route path="en/about" element={<EnglishAboutPage />} />
          <Route path="en/register" element={<EnglishRegisterPage />} />
          <Route path="en/terms" element={<EnglishTermsPage />} />
          <Route path="en/privacy" element={<EnglishPrivacyPage />} />
          <Route path="en/store/restaurants" element={<EnglishRestaurantsPage />} />
          <Route path="en/store/clothing" element={<EnglishClothingPage />} />
          <Route path="en/store/electronics" element={<EnglishElectronicsPage />} />
          <Route path="en/store/cosmetics" element={<EnglishCosmeticsPage />} />
          <Route path="en/store/furniture" element={<EnglishFurniturePage />} />
          <Route path="en/blog" element={<EnglishBlogIndexPage />} />
          <Route path="en/blog/:slug" element={<EnglishBlogArticlePage />} />
          <Route path="en/compare" element={<EnglishCompareIndexPage />} />
          <Route path="en/compare/easyorders" element={<EnglishVsEasyOrdersPage />} />
          <Route path="en/compare/shopify" element={<EnglishVsShopifyPage />} />
          <Route path="en/compare/salla" element={<EnglishVsSallaPage />} />
          <Route path="en/compare/woocommerce" element={<EnglishVsWooCommercePage />} />
        </Route>
      </Routes>
      <AnalyticsConsent />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
