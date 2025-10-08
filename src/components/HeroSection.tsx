import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Users, Zap, BookOpen, Target, Clock, Star, Award, CheckCircle, Globe, MessageCircle, Headphones, Mic } from "lucide-react";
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
    { name: "IELTS", score: "Band 7.5 → 8.0", position: "top-16 left-16", delay: "0s", icon: Trophy, iconColor: "text-yellow-400", mobile: true },
    { name: "TOEFL", score: "85 → 105", position: "top-20 right-20", delay: "1s", icon: Trophy, iconColor: "text-yellow-400", mobile: true },
    { name: "DELF", score: "B2 → C1", position: "bottom-24 left-20", delay: "2s", icon: Trophy, iconColor: "text-yellow-400", mobile: true },
    { name: "PTE", score: "65 → 79", position: "bottom-16 right-16", delay: "3s", icon: Trophy, iconColor: "text-yellow-400", mobile: true },
    { name: "English", score: "A2 → B2", position: "top-32 left-32", delay: "0.5s", icon: Globe, iconColor: "text-blue-400", mobile: false },
    { name: "French", score: "A1 → B1", position: "top-40 right-32", delay: "1.5s", icon: Globe, iconColor: "text-blue-400", mobile: false },
    { name: "Mandarin", score: "HSK 3 → 4", position: "bottom-32 left-32", delay: "2.5s", icon: Globe, iconColor: "text-red-400", mobile: false },
    { name: "Spanish", score: "A2 → B2", position: "bottom-40 right-32", delay: "3.5s", icon: Globe, iconColor: "text-orange-400", mobile: false },
    { name: "German", score: "A1 → B1", position: "top-48 left-48", delay: "0.8s", icon: Globe, iconColor: "text-yellow-500", mobile: false },
    { name: "Japanese", score: "N4 → N3", position: "top-56 right-48", delay: "1.8s", icon: Globe, iconColor: "text-pink-400", mobile: false },
    { name: "Italian", score: "A2 → B1", position: "bottom-48 left-48", delay: "2.8s", icon: Globe, iconColor: "text-green-400", mobile: false },
    { name: "Portuguese", score: "A1 → A2", position: "bottom-56 right-48", delay: "3.8s", icon: Globe, iconColor: "text-emerald-400", mobile: false },
    { name: "Speaking", score: "Practice", position: "top-64 left-64", delay: "0.3s", icon: Mic, iconColor: "text-cyan-400", mobile: false },
    { name: "Listening", score: "Practice", position: "top-72 right-64", delay: "1.3s", icon: Headphones, iconColor: "text-purple-400", mobile: false },
    { name: "Writing", score: "Practice", position: "bottom-64 left-64", delay: "2.3s", icon: BookOpen, iconColor: "text-indigo-400", mobile: false },
    { name: "Reading", score: "Practice", position: "bottom-72 right-64", delay: "3.3s", icon: MessageCircle, iconColor: "text-teal-400", mobile: false },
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
        {examBadges.map((badge, index) => {
          const IconComponent = badge.icon;
          return (
            <div
              key={badge.name}
              className={`absolute ${badge.position} hero-badge hover-lift float-animation ${badge.mobile ? 'block' : 'hidden md:block'}`}
              style={{ animationDelay: badge.delay }}
            >
              <div className="flex items-center space-x-2">
                <IconComponent className={`w-5 h-5 ${badge.iconColor}`} />
                <div>
                  <div className="font-semibold text-sm text-white">{badge.name}</div>
                  <div className="text-xs text-white opacity-90">{badge.score}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 text-center z-10">
        <div className="max-w-4xl mx-auto" style={{ maxWidth: '900px' }}>
          <h1 className="hero-title mb-6">
            {t("hero_title")}
            <span className="block hero-highlight">
              {t("hero_subtitle")}
            </span>
          </h1>
          <p className="hero-subtitle mb-4">
            {t("hero_desc1")}
          </p>
          <p className="hero-description mb-8">
            {t("hero_desc2")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button className="btn-hero" onClick={() => navigate("/assessment")}> 
              <Zap className="w-5 h-5 mr-2" />
              {t("start")}
            </Button>
            <Button className="btn-ghost">
              <Calendar className="w-5 h-5 mr-2" />
              {t("book_trial")}
            </Button>
          </div>
          {/* Trust Line */}
          <div className="text-white text-sm mb-8 opacity-90">
            {t("trust_line")}
          </div>
          {/* Social Proof Strip */}
          <div className="flex justify-center items-center space-x-8">
            <div className="hero-badge px-6 py-2">
              <Users className="w-5 h-5 inline mr-2 text-white" />
              <span className="text-sm text-white">{t("students")}</span>
            </div>
            <div className="hero-badge px-6 py-2">
              <Trophy className="w-5 h-5 inline mr-2 text-yellow-400" />
              <span className="text-sm text-white">{t("pass_rate")}</span>
            </div>
            <div className="hero-badge px-6 py-2">
              <Calendar className="w-5 h-5 inline mr-2 text-white" />
              <span className="text-sm text-white">{t("ai_practice")}</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;