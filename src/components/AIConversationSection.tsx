import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mic, PenTool, Brain, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const AIConversationSection = () => {
  const { t } = useTranslation();
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const demoMessages = [
    "Let's practice a job interview scenario...",
    "Great! Your pronunciation is improving.",
    "Here's feedback on your grammar usage...",
  ];

  useEffect(() => {
    let messageIndex = 0;
    let charIndex = 0;
    
    const typeMessage = () => {
      if (messageIndex < demoMessages.length) {
        const currentMessage = demoMessages[messageIndex];
        if (charIndex < currentMessage.length) {
          setTypingText(currentMessage.substring(0, charIndex + 1));
          charIndex++;
          setTimeout(typeMessage, 50);
        } else {
          setTimeout(() => {
            messageIndex++;
            charIndex = 0;
            if (messageIndex >= demoMessages.length) {
              messageIndex = 0;
            }
            setTypingText("");
            typeMessage();
          }, 2000);
        }
      }
    };

    setIsTyping(true);
    typeMessage();

    return () => setIsTyping(false);
  }, []);

  const features = [
    {
      icon: MessageCircle,
      title: t("ai_feature_roleplays_title"),
      description: t("ai_feature_roleplays_desc"),
      color: "text-primary",
    },
    {
      icon: Brain,
      title: t("ai_feature_feedback_title"),
      description: t("ai_feature_feedback_desc"),
      color: "text-secondary",
    },
    {
      icon: PenTool,
      title: t("ai_feature_writing_title"),
      description: t("ai_feature_writing_desc"),
      color: "text-accent",
    },
  ];

  return (
    <section className="py-24 bg-surface relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t("ai_title")}
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              {t("ai_subtitle")}
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 fade-in-up animate"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`p-3 rounded-lg bg-gradient-primary/10 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="btn-hero">
              <Play className="w-5 h-5 mr-2" />
              {t("ai_try_practice_now")}
            </Button>
          </div>

          {/* Demo UI Mock */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-foreground">{t("ai_conversation")}</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm text-success">Active</span>
              </div>
            </div>

            {/* Chat Interface */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 bg-glass-bg rounded-lg p-3">
                  <p className="text-sm text-foreground">
                    {t("ai_conversation_greeting")}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 flex-row-reverse">
                <div className="w-8 h-8 bg-gradient-secondary rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-semibold">You</span>
                </div>
                <div className="flex-1 bg-primary/10 rounded-lg p-3">
                  <p className="text-sm text-foreground">
                    {t("ai_user_intent")}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 bg-glass-bg rounded-lg p-3">
                  <p className="text-sm text-foreground">
                    {typingText}
                    {isTyping && <span className="animate-pulse">|</span>}
                  </p>
                </div>
              </div>
            </div>

            {/* Waveform Visualization */}
            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-gradient-primary rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 24 + 8}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                ></div>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <Button size="sm" className="bg-gradient-primary text-white hover-lift">
                <Mic className="w-4 h-4 mr-2" />
                {t("ai_speak")}
              </Button>
              <Button size="sm" variant="outline" className="hover-lift">
                <PenTool className="w-4 h-4 mr-2" />
                {t("ai_write")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConversationSection;