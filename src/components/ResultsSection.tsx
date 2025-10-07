import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, TrendingUp, Users, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const ResultsSection = () => {
  const { t } = useTranslation();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [averageGain, setAverageGain] = useState(0);
  const [lessonsCount, setLessonsCount] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  const testimonials = [
    {
      name: "Maria Santos",
      country: "🇧🇷 Brazil",
      exam: "IELTS",
      scoreBefore: "6.0",
      scoreAfter: "7.5",
      delta: "+1.5",
      quote: "The AI practice sessions helped me improve my speaking confidence dramatically!",
      avatar: "MS",
    },
    {
      name: "Ahmed Hassan",
      country: "🇪🇬 Egypt", 
      exam: "TOEFL",
      scoreBefore: "78",
      scoreAfter: "95",
      delta: "+17",
      quote: "Live teachers + AI practice was the perfect combination for my success.",
      avatar: "AH",
    },
    {
      name: "Sophie Dubois",
      country: "🇨🇦 Canada",
      exam: "DELF",
      scoreBefore: "B1",
      scoreAfter: "B2",
      delta: "Level Up",
      quote: "Excellent preparation for DELF B2. The mock exams were spot-on!",
      avatar: "SD",
    },
    {
      name: "Raj Patel", 
      country: "🇮🇳 India",
      exam: "PTE",
      scoreBefore: "58",
      scoreAfter: "79",
      delta: "+21",
      quote: "Achieved my target score in just 8 weeks. Highly recommend!",
      avatar: "RP",
    },
  ];

  const caseStudies = [
    { title: "Medical Professional IELTS Success", type: "Healthcare", improvement: "+2.0 bands" },
    { title: "Student TOEFL Immigration Story", type: "Academic", improvement: "+28 points" },
    { title: "Business Executive DELF Journey", type: "Corporate", improvement: "A2 → B2" },
    { title: "Teacher PTE Career Boost", type: "Education", improvement: "+19 points" },
  ];

  // Animated counters
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAverageGain(Number((1.3 * progress).toFixed(1)));
      setLessonsCount(Math.floor(15000 * progress));
      setSatisfaction(Math.floor(95 * progress));

      if (step >= steps) {
        clearInterval(timer);
        setAverageGain(1.3);
        setLessonsCount(15000);
        setSatisfaction(95);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-24 bg-background relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("results_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("results_subtitle")}
          </p>
        </div>

        {/* Animated Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
          <div className="glass-card text-center hover-glow">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">
              +{averageGain}
            </div>
            <div className="text-muted-foreground">{t("average_score_gain")}</div>
            <div className="text-sm text-muted-foreground/70">{t("bands_points")}</div>
          </div>

          <div className="glass-card text-center hover-glow">
            <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">
              {lessonsCount.toLocaleString()}+
            </div>
            <div className="text-muted-foreground">{t("lessons_delivered")}</div>
            <div className="text-sm text-muted-foreground/70">{t("and_counting")}</div>
          </div>

          <div className="glass-card text-center hover-glow">
            <Star className="w-12 h-12 text-accent mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">
              {satisfaction}%
            </div>
            <div className="text-muted-foreground">{t("satisfaction_rate")}</div>
            <div className="text-sm text-muted-foreground/70">{t("student_feedback")}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Student Testimonials Carousel */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-foreground">
                {t("student_success_stories")}
              </h3>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" onClick={prevTestimonial} className="hover-lift">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={nextTestimonial} className="hover-lift">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="text-center">
              <Avatar className="w-20 h-20 mx-auto mb-4">
                <AvatarImage src={`/student-${currentTestimonial + 1}.jpg`} />
                <AvatarFallback className="bg-gradient-primary text-white text-xl font-semibold">
                  {current.avatar}
                </AvatarFallback>
              </Avatar>

              <h4 className="text-xl font-semibold text-foreground mb-1">
                {current.name}
              </h4>
              <p className="text-muted-foreground mb-4">
                {current.country}
              </p>

              <div className="flex items-center justify-center space-x-4 mb-6">
                <Badge className="bg-gradient-secondary text-white">
                  {current.exam}
                </Badge>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {current.scoreBefore} → {current.scoreAfter}
                  </div>
                  <div className="text-success font-semibold">
                    {current.delta}
                  </div>
                </div>
              </div>

              <blockquote className="text-lg text-muted-foreground italic mb-6">
                "{current.quote}"
              </blockquote>

              {/* Testimonial indicators */}
              <div className="flex justify-center space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-primary' : 'bg-muted'
                    }`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Case Studies */}
          <div className="glass-card">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              {t("case_studies")}
            </h3>
            
            <div className="space-y-4">
              {caseStudies.map((study, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-lg border border-glass-border bg-glass-bg hover-lift cursor-pointer transition-all duration-300 hover:bg-gradient-primary/5"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">
                      {study.title}
                    </h4>
                    <Badge variant="outline" className="text-success border-success">
                      {study.improvement}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {study.type} {t("sector_success_story")}
                  </p>
                </div>
              ))}
            </div>

            <Button className="btn-hero w-full mt-6">
              {t("view_all_case_studies")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;