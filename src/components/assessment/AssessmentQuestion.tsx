import React from "react";

interface AssessmentQuestionProps {
  answer: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function AssessmentQuestion({ answer, onChange, onSubmit }: AssessmentQuestionProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 mt-4">
      <div>
        <label className="block mb-2 font-medium">Sample Question:</label>
        <div className="mb-2">What is the synonym of "rapid"?</div>
        <div className="space-y-2">
          {['Slow', 'Fast', 'Quiet', 'Old'].map((opt) => (
            <label key={opt} className="block">
              <input
                type="radio"
                name="answer"
                value={opt}
                checked={answer === opt}
                onChange={onChange}
                className="mr-2"
                required
              />
              {opt}
            </label>
          ))}
        </div>
      </div>
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-semibold">Submit</button>
    </form>
  );
}
