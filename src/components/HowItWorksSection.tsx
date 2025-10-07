import { Book, MessageCircle, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

const HowItWorksSection = () => {
  const { t } = useTranslation();
  const steps = [
    {
      icon: Book,
      title: t("howitworks_step1_title"),
      description: t("howitworks_step1_desc"),
      detail: t("howitworks_step1_detail"),
    },
    {
      icon: MessageCircle,
      title: t("howitworks_step2_title"),
      description: t("howitworks_step2_desc"),
      detail: t("howitworks_step2_detail"),
    },
    {
      icon: Target,
      title: t("howitworks_step3_title"),
      description: t("howitworks_step3_desc"),
      detail: t("howitworks_step3_detail"),
    },
  ];

  return (
    <section className="py-24 bg-background relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("howitworks_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("howitworks_subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="glass-card hover-lift text-center fade-in-up animate"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 pulse-glow">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground mb-4">
                {step.description}
              </p>
              
              <p className="text-sm text-muted-foreground/80 italic">
                {step.detail}
              </p>
              
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;