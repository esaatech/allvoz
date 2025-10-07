import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Users, Zap } from "lucide-react";
import heroImage from "@/assets/hero-language-exams.jpg";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const examBadges = [
    { name: "IELTS", score: "Band 7.5 → 8.0", position: "top-16 left-16" },
    { name: "TOEFL", score: "85 → 105", position: "top-20 right-20" },
    { name: "DELF", score: "B2 → C1", position: "bottom-24 left-20" },
    { name: "PTE", score: "65 → 79", position: "bottom-16 right-16" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-primary">
      {/* Particles Background */}
      <div className="particles"></div>
      
      {/* Parallax Elements */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
        }}
      >
        {examBadges.map((badge, index) => (
          <div
            key={badge.name}
            className={`absolute ${badge.position} glass-card hover-lift float-animation`}
            style={{ animationDelay: `${index * 0.5}s` }}
          >
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-warning" />
              <div>
                <div className="font-semibold text-sm text-foreground">{badge.name}</div>
                <div className="text-xs text-muted-foreground">{badge.score}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 text-center z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-glow">
            {t("hero_title")}
            <span className="block bg-gradient-to-r from-green-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              {t("hero_subtitle")}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            {t("hero_desc1")}
            <br />
            <span className="text-lg text-white/80">
              {t("hero_desc2")}
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button className="btn-hero text-lg px-10 py-6" onClick={() => navigate("/assessment")}> 
              <Zap className="w-5 h-5 mr-2" />
              {t("start")}
            </Button>
            <Button className="btn-ghost text-lg px-10 py-6">
              <Calendar className="w-5 h-5 mr-2" />
              {t("book_trial")}
            </Button>
          </div>
          {/* Trust Line */}
          <div className="text-white/70 text-sm mb-8">
            {t("trust_line")}
          </div>
          {/* Social Proof Strip */}
          <div className="flex justify-center items-center space-x-8 opacity-70">
            <div className="glass-card px-6 py-2">
              <Users className="w-5 h-5 inline mr-2" />
              <span className="text-sm">{t("students")}</span>
            </div>
            <div className="glass-card px-6 py-2">
              <Trophy className="w-5 h-5 inline mr-2" />
              <span className="text-sm">{t("pass_rate")}</span>
            </div>
            <div className="glass-card px-6 py-2">
              <Calendar className="w-5 h-5 inline mr-2" />
              <span className="text-sm">{t("ai_practice")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image Overlay */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroImage} 
          alt="Language exam preparation with AI and live teachers"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;