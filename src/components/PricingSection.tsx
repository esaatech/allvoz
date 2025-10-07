import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Check, Star, Zap, Crown } from "lucide-react";
import { useTranslation } from "react-i18next";

const PricingSection = () => {
  const { t } = useTranslation();
  const [isQuarterly, setIsQuarterly] = useState(false);

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      color: "bg-gradient-secondary",
      popular: false,
      monthlyPrice: 49,
      quarterlyPrice: 39,
      description: "Perfect for getting started with AI practice",
      features: [
        "24/7 AI conversation practice",
        "2 group classes per month", 
        "Basic score tracking",
        "Mobile app access",
        "Email support",
      ],
      badge: "Best Value",
      badgeColor: "bg-gradient-secondary",
    },
    {
      name: "Pro",
      icon: Star,
      color: "bg-gradient-primary",
      popular: true,
      monthlyPrice: 99,
      quarterlyPrice: 79,
      description: "Most popular plan for serious exam prep",
      features: [
        "Everything in Starter",
        "4 group classes per month",
        "1 one-on-one session per month",
        "Advanced AI feedback",
        "Mock exam access",
        "Priority support",
        "Progress analytics",
      ],
      badge: "Most Popular",
      badgeColor: "bg-gradient-primary",
    },
    {
      name: "Elite",
      icon: Crown,
      color: "bg-gradient-accent",
      popular: false,
      monthlyPrice: 199,
      quarterlyPrice: 159,
      description: "Premium experience with maximum support",
      features: [
        "Everything in Pro",
        "Weekly 1-on-1 sessions",
        "Unlimited group classes",
        "Personal study plan",
        "Expert essay reviews",
        "Guaranteed score improvement",
        "24/7 phone support",
        "Certificate upon completion",
      ],
      badge: "Premium",
      badgeColor: "bg-gradient-accent",
    },
  ];

  const getPrice = (plan: typeof plans[0]) => {
    return isQuarterly ? plan.quarterlyPrice : plan.monthlyPrice;
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (!isQuarterly) return 0;
    return Math.round(((plan.monthlyPrice - plan.quarterlyPrice) / plan.monthlyPrice) * 100);
  };

  return (
    <section className="py-24 bg-background relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("pricing_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("pricing_subtitle")}
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-lg ${!isQuarterly ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
              {t("billing_monthly")}
            </span>
            <Switch
              checked={isQuarterly}
              onCheckedChange={setIsQuarterly}
              className="data-[state=checked]:bg-gradient-primary"
            />
            <span className={`text-lg ${isQuarterly ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
              {t("billing_quarterly")}
            </span>
            {isQuarterly && (
              <Badge className="bg-gradient-accent text-white ml-2">
                {t("save_up_to", { percentage: 20 })}
              </Badge>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`glass-card relative overflow-hidden hover-lift hover-glow transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-primary/50 scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 -right-4 w-32 h-32">
                  <div className="absolute transform rotate-45 bg-gradient-primary text-white text-xs font-semibold py-1 right-[-35px] top-[32px] w-[140px] text-center">
                    {t("most_popular")}
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 rounded-full ${plan.color} flex items-center justify-center mx-auto mb-4 pulse-glow`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>

                <div className="mb-4">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-foreground">
                      ${getPrice(plan)}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      /{t("per_month")}
                    </span>
                  </div>
                  
                  {isQuarterly && getSavings(plan) > 0 && (
                    <div className="text-sm text-success mt-1">
                      {t("save_percentage", { percentage: getSavings(plan) })} • {t("was")} ${plan.monthlyPrice}/{t("month")}
                    </div>
                  )}
                </div>

                <Badge className={`${plan.badgeColor} text-white`}>
                  {plan.badge}
                </Badge>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                className={`w-full ${plan.popular ? 'btn-hero' : 'btn-ghost'} text-lg py-6`}
              >
                {plan.popular ? t("start_free_trial") : t("choose_plan")}
              </Button>

              {/* Money Back Guarantee */}
              <div className="text-center mt-4 text-xs text-muted-foreground">
                {t("money_back_guarantee")}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            <strong>{t("note")}</strong>: {t("use_class_credits_flexibly")}.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2 text-success" />
              {t("cancel_anytime")}
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2 text-success" />
              {t("no_setup_fees")}
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2 text-success" />
              {t("switch_plans_anytime")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;