import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Globe, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const LiveClassesSection = () => {
  const { t } = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());

  const teachers = [
    { name: "Sarah Chen", avatar: "SC", specialization: "IELTS Writing", rating: 4.9 },
    { name: "Michael Rodriguez", avatar: "MR", specialization: "TOEFL Speaking", rating: 4.8 },
    { name: "Emma Thompson", avatar: "ET", specialization: "DELF Oral", rating: 4.9 },
    { name: "David Kim", avatar: "DK", specialization: "PTE Academic", rating: 4.7 },
    { name: "Lisa Dubois", avatar: "LD", specialization: "TCF Prep", rating: 4.8 },
  ];

  const upcomingClasses = [
    { time: "9:00 AM", title: "IELTS Writing Task 2", teacher: "Sarah Chen", spots: 3 },
    { time: "2:00 PM", title: "TOEFL Speaking Practice", teacher: "Michael Rodriguez", spots: 2 },
    { time: "6:00 PM", title: "DELF B2 Conversation", teacher: "Emma Thompson", spots: 5 },
    { time: "8:00 PM", title: "PTE Academic Mock", teacher: "David Kim", spots: 1 },
  ];

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + days);
    setCurrentDate(newDate);
  };

  return (
    <section className="py-24 bg-background relative">
      <div className="particles"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("liveclasses_title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("liveclasses_subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Calendar Widget */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-foreground">
                {t("liveclasses_select_date")}
              </h3>
              <Badge className="bg-gradient-primary text-white">
                <Globe className="w-4 h-4 mr-1" />
                {t("liveclasses_timezone")}
              </Badge>
            </div>

            <div className="flex items-center justify-between mb-6">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => changeDate(-1)}
                className="hover-lift"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <div className="text-center">
                <div className="text-lg font-semibold text-foreground">
                  {formatDate(currentDate)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {upcomingClasses.length} classes available
                </div>
              </div>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => changeDate(1)}
                className="hover-lift"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Class Schedule */}
            <div className="space-y-3">
              {upcomingClasses.map((classItem, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-lg border border-glass-border bg-glass-bg hover-lift cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center text-primary">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="font-medium">{classItem.time}</span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          {classItem.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {t("liveclasses_with")} {classItem.teacher}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={classItem.spots <= 2 ? "destructive" : "secondary"}>
                        {classItem.spots} spots left
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button className="btn-hero w-full mt-6">
              <Calendar className="w-5 h-5 mr-2" />
              {t("liveclasses_book_slot")}
            </Button>
          </div>

          {/* Certified Teachers */}
          <div className="glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-foreground">
                {t("liveclasses_teachers_title")}
              </h3>
              <Badge className="bg-gradient-secondary text-white">
                95% Satisfaction Rate
              </Badge>
            </div>

            <p className="text-muted-foreground mb-6">
              {t("liveclasses_teachers_desc")}
            </p>

            <div className="space-y-4">
              {teachers.map((teacher, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-glass-bg transition-colors"
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={`/teacher-${index + 1}.jpg`} />
                    <AvatarFallback className="bg-gradient-primary text-white font-semibold">
                      {teacher.avatar}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="font-medium text-foreground">
                      {teacher.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {teacher.specialization}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center text-warning">
                      ★ {teacher.rating}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      500+ lessons
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-6 bg-gradient-surface rounded-lg text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                {t("liveclasses_join_students")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveClassesSection;