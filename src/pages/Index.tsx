import "../i18n";
import { useTranslation } from "react-i18next";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CoursesSection from "@/components/CoursesSection";
import LiveClassesSection from "@/components/LiveClassesSection";
import AIConversationSection from "@/components/AIConversationSection";
import ResultsSection from "@/components/ResultsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Index = () => {
  const { t, i18n } = useTranslation();
  return (
    <div className="min-h-screen">
      {/* SEO Meta Tags would be handled by React Helmet or similar */}
      <div className="flex justify-center gap-6 mb-8">
        <select
          value={i18n.language}
          onChange={e => i18n.changeLanguage(e.target.value)}
          className="border rounded px-2 py-1 text-blue-600 font-semibold bg-white shadow"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
        </select>
        <span className="mx-2">|</span>
        <Link to="/" className="text-blue-600 hover:underline font-semibold">{t("home")}</Link>
        <Link to="/assessment" className="text-blue-600 hover:underline font-semibold">{t("assessment")}</Link>
      </div>
      <HeroSection />
      <HowItWorksSection />
      <CoursesSection />
      <LiveClassesSection />
      <AIConversationSection />
      <ResultsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default Index;
