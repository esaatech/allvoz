import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Calendar, Shield, RefreshCw, Mail, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const FinalCTASection = () => {
  const { t } = useTranslation();

  const trustIcons = [
    {
      icon: Shield,
      title: "Secure Payments",
      description: "256-bit SSL encryption"
    },
    {
      icon: RefreshCw,
      title: "30-Day Refund",
      description: "Money-back guarantee"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "support@yourbrand.com"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Chat",
      description: "Instant assistance"
    }
  ];

  return (
    <section className="py-24 bg-gradient-primary relative overflow-hidden">
      <div className="particles"></div>
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2 text-base">
            {t("finalcta_badge")}
          </Badge>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 text-glow">
            {t("finalcta_title")}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80">
              {t("finalcta_subtitle")}
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
            {t("finalcta_desc1")}
            <br />
            <span className="text-lg text-white/80">
              {t("finalcta_desc2")}
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-12 py-6 rounded-xl hover:scale-103 transition-all duration-300 shadow-glow">
              <Zap className="w-6 h-6 mr-3" />
              {t("start")}
            </Button>
            <Button className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white font-semibold text-lg px-12 py-6 rounded-xl hover:scale-103 transition-all duration-300">
              <Calendar className="w-6 h-6 mr-3" />
              {t("book_trial")}
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {trustIcons.map((item, index) => (
              <div 
                key={index}
                className="glass-card bg-white/10 border-white/20 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="w-8 h-8 text-white mx-auto mb-3" />
                <h3 className="font-semibold text-white text-sm mb-1">
                  {item.title}
                </h3>
                <p className="text-white/70 text-xs">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Additional Trust Elements */}
          <div className="flex flex-wrap justify-center gap-8 text-white/80 text-sm">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              10,000+ successful students
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              95% pass rate
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              24/7 AI practice available
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              Certified teachers worldwide
            </div>
          </div>

          {/* Final encouragement */}
          <div className="mt-8 text-white/90 text-lg italic">
            "The best time to start was yesterday. The second best time is now."
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;