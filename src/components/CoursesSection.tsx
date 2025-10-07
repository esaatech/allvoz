import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const CoursesSection = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("english");

  const englishCourses = [
    {
      name: t("courses_ielts_name"),
      description: t("courses_ielts_desc"),
      level: t("courses_ielts_level"),
      duration: t("courses_ielts_duration"),
      badge: t("courses_ielts_badge"),
      color: "bg-gradient-primary",
    },
    {
      name: t("courses_toefl_name"),
      description: t("courses_toefl_desc"),
      level: t("courses_toefl_level"),
      duration: t("courses_toefl_duration"),
      badge: t("courses_toefl_badge"),
      color: "bg-gradient-secondary",
    },
    {
      name: t("courses_pte_name"),
      description: t("courses_pte_desc"),
      level: t("courses_pte_level"),
      duration: t("courses_pte_duration"),
      badge: t("courses_pte_badge"),
      color: "bg-gradient-accent",
    },
    {
      name: t("courses_celpip_name"),
      description: t("courses_celpip_desc"),
      level: t("courses_celpip_level"),
      duration: t("courses_celpip_duration"),
      badge: t("courses_celpip_badge"),
      color: "bg-gradient-primary",
    },
  ];

  const frenchCourses = [
    {
      name: t("courses_delf_name"),
      description: t("courses_delf_desc"),
      level: t("courses_delf_level"),
      duration: t("courses_delf_duration"),
      badge: t("courses_delf_badge"),
      color: "bg-gradient-secondary",
    },
    {
      name: t("courses_dalf_name"),
      description: t("courses_dalf_desc"),
      level: t("courses_dalf_level"),
      duration: t("courses_dalf_duration"),
      badge: t("courses_dalf_badge"),
      color: "bg-gradient-accent",
    },
    {
      name: t("courses_tef_name"),
      description: t("courses_tef_desc"),
      level: t("courses_tef_level"),
      duration: t("courses_tef_duration"),
      badge: t("courses_tef_badge"),
      color: "bg-gradient-primary",
    },
    {
      name: t("courses_tcf_name"),
      description: t("courses_tcf_desc"),
      level: t("courses_tcf_level"),
      duration: t("courses_tcf_duration"),
      badge: t("courses_tcf_badge"),
      color: "bg-gradient-secondary",
    },
  ];

  const courses = activeTab === "english" ? englishCourses : frenchCourses;

  return (
    <section className="py-24 bg-surface relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("courses_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("courses_subtitle")}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-12 glass-card">
            <TabsTrigger value="english" className="text-lg py-3">
              {t("courses_english_tab")}
            </TabsTrigger>
            <TabsTrigger value="french" className="text-lg py-3">
              {t("courses_french_tab")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="english" className="grid md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={course.name} course={course} index={index} />
            ))}
          </TabsContent>

          <TabsContent value="french" className="grid md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={course.name} course={course} index={index} />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

const CourseCard = ({ course, index }: { course: any; index: number }) => {
  const { t } = useTranslation();
  return (
    <div 
      className="glass-card hover-lift hover-glow fade-in-up animate relative overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${course.color} opacity-20 rounded-full -translate-y-16 translate-x-16`}></div>
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-foreground">
            {course.name}
          </h3>
          <Badge variant="secondary" className="bg-gradient-accent text-white">
            {course.badge}
          </Badge>
        </div>
        <p className="text-muted-foreground mb-4">
          {course.description}
        </p>
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-muted-foreground">
            <div>{t("courses_level_label")}: {course.level}</div>
            <div>{t("courses_duration_label")}: {course.duration}</div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="hover-lift">
            <Play className="w-4 h-4 mr-2" />
            {t("courses_view_syllabus")}
          </Button>
          <Button className="btn-hero text-sm px-6 py-2">
            <ExternalLink className="w-4 h-4 mr-2" />
            {t("courses_enroll")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CoursesSection;