import React from "react";

interface AssessmentResultProps {
  recommendedLevel: string;
}

export default function AssessmentResult({ recommendedLevel }: AssessmentResultProps) {
  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded shadow text-center">
      <h2 className="text-2xl font-bold mb-4">Thank you!</h2>
      <p className="mb-2">Based on your answers, we recommend starting at the <span className="font-semibold text-blue-600">{recommendedLevel}</span> level.</p>
      <p>We’ll review your answers and contact you soon.</p>
    </div>
  );
}
