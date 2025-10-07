import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "react-i18next";

const FAQSection = () => {
  const { t } = useTranslation();

  const faqs = [
    {
      question: t("faq_1_question"),
      answer: t("faq_1_answer")
    },
    {
      question: t("faq_2_question"), 
      answer: t("faq_2_answer")
    },
    {
      question: t("faq_3_question"),
      answer: t("faq_3_answer")
    },
    {
      question: t("faq_4_question"),
      answer: t("faq_4_answer")
    },
    {
      question: t("faq_5_question"),
      answer: t("faq_5_answer")
    },
    {
      question: t("faq_6_question"),
      answer: t("faq_6_answer")
    },
    {
      question: t("faq_7_question"),
      answer: t("faq_7_answer")
    },
    {
      question: t("faq_8_question"),
      answer: t("faq_8_answer")
    }
  ];

  return (
    <section className="py-24 bg-background relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("faq_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("faq_subtitle")}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="glass-card px-6 py-2 rounded-xl border-glass-border fade-in-up animate"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions? */}
        <div className="text-center mt-12">
          <div className="glass-card max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {t("still_have_questions_title")}
            </h3>
            <p className="text-muted-foreground mb-4">
              {t("still_have_questions_subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:support@yourbrand.com"
                className="text-primary hover:text-primary/80 font-medium"
              >
                support@yourbrand.com
              </a>
              <span className="hidden sm:inline text-muted-foreground">•</span>
              <a 
                href="https://wa.me/1234567890"
                className="text-primary hover:text-primary/80 font-medium"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;