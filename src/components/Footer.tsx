import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Calendar, DollarSign, FileText, Users, Mail, MapPin, Phone, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    courses: [
      { name: t("footer_ielts"), href: "#" },
      { name: t("footer_toefl"), href: "#" },
      { name: t("footer_delf"), href: "#" },
      { name: t("footer_pte"), href: "#" },
      { name: t("footer_celpip"), href: "#" },
      { name: t("footer_tef"), href: "#" },
    ],
    platform: [
      { name: t("footer_live_classes"), href: "#" },
      { name: t("footer_ai_practice"), href: "#" },
      { name: t("footer_mock_exams"), href: "#" },
      { name: t("footer_progress_tracking"), href: "#" },
      { name: t("footer_mobile_app"), href: "#" },
    ],
    company: [
      { name: t("footer_about_us"), href: "#" },
      { name: t("footer_our_teachers"), href: "#" },
      { name: t("footer_success_stories"), href: "#" },
      { name: t("footer_blog"), href: "#" },
      { name: t("footer_careers"), href: "#" },
      { name: t("footer_press_kit"), href: "#" },
    ],
    support: [
      { name: t("footer_help_center"), href: "#" },
      { name: t("footer_contact_support"), href: "#" },
      { name: t("footer_system_status"), href: "#" },
      { name: t("footer_feature_requests"), href: "#" },
    ],
  };

  const languages = [
    { code: "EN", name: "English", flag: "🇺🇸" },
    { code: "FR", name: "Français", flag: "🇫🇷" },
  ];

  return (
    <footer className="bg-surface border-t border-glass-border">
      <div className="container mx-auto px-6">
        {/* Main Footer */}
        <div className="py-16 grid lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Your Brand</h3>
                <p className="text-sm text-muted-foreground">Language School</p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Master English and French exams with live teachers and 24/7 AI practice. 
              Join thousands of successful students who achieved their target scores.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-muted-foreground">
                <Mail className="w-4 h-4 mr-3" />
                <span>support@yourbrand.com</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Phone className="w-4 h-4 mr-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="w-4 h-4 mr-3" />
                <span>Available worldwide, 24/7</span>
              </div>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <div className="flex space-x-2">
                {languages.map((lang) => (
                  <Button
                    key={lang.code}
                    variant="outline"
                    size="sm"
                    className="text-xs px-2 py-1 hover-lift"
                  >
                    {lang.flag} {lang.code}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <BookOpen className="w-4 h-4 mr-2" />
              {t("footer_courses")}
            </h4>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {t("footer_platform")}
            </h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              {t("footer_company")}
            </h4>
            <ul className="space-y-3 mb-6">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-foreground mb-4">{t("footer_support")}</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-glass-border" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
            {/* Copyright & Links */}
            <div className="flex flex-col lg:flex-row lg:items-center space-y-2 lg:space-y-0 lg:space-x-6">
              <p className="text-muted-foreground text-sm">
                © {currentYear} {t("footer_brand")}. {t("footer_rights")}
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("footer_terms")}
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("footer_privacy")}
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("footer_cookie")}
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("footer_accessibility")}
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-xs">
                {t("footer_cefr")}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {t("footer_iso")}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {t("footer_gdpr")}
              </Badge>
            </div>
          </div>

          {/* Final Disclaimer */}
          <div className="mt-6 pt-6 border-t border-glass-border">
            <p className="text-xs text-muted-foreground/70 text-center max-w-4xl mx-auto leading-relaxed">
              {t("footer_disclaimer")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;