import { useState } from "react";
import { Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import AssessmentForm from "@/components/assessment/AssessmentForm";
import AssessmentQuestion from "@/components/assessment/AssessmentQuestion";
import AssessmentResult from "@/components/assessment/AssessmentResult";

const exams = ["IELTS", "TOEFL", "DELF"];
const levels = ["Beginner", "Intermediate", "Advanced"];

export default function Assessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    exam: exams[0],
    level: levels[0],
    answer: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [recommendedLevel, setRecommendedLevel] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple logic: if answer is 'Fast', recommend Intermediate, else Beginner
    let rec = form.level;
    if (form.answer === "Fast") rec = "Intermediate";
    else if (form.answer === "Slow") rec = "Beginner";
    else if (form.answer === "Old") rec = "Beginner";
    else if (form.answer === "Quiet") rec = "Beginner";
    setRecommendedLevel(rec);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-primary">
        <Navigation />
        <AssessmentResult recommendedLevel={recommendedLevel} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary">
      <Navigation />
      <div className="max-w-lg mx-auto p-8 bg-white/90 rounded-2xl shadow-2xl border border-blue-100 mt-12">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-r from-green-400 via-yellow-300 to-yellow-500 rounded-full p-3 mb-2 shadow-lg">
            <Sparkles className="w-8 h-8 text-white drop-shadow" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-1 tracking-tight">Free Assessment</h1>
          <p className="text-base text-gray-500">Find your perfect starting point in minutes</p>
        </div>
        {step === 1 && (
          <>
            <AssessmentForm
              exams={exams}
              levels={levels}
              form={form}
              onChange={handleChange}
              onNext={handleNext}
            />
            <div className="mt-4 text-center text-xs text-gray-400">Step 1/2</div>
          </>
        )}
        {step === 2 && (
          <>
            <AssessmentQuestion
              answer={form.answer}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
            <div className="mt-4 text-center text-xs text-gray-400">Step 2/2</div>
          </>
        )}
      </div>
    </div>
  );
}
