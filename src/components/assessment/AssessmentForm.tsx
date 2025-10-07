import React from "react";

interface AssessmentFormProps {
  exams: string[];
  levels: string[];
  form: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onNext: () => void;
}

export default function AssessmentForm({ exams, levels, form, onChange, onNext }: AssessmentFormProps) {
  return (
    <form onSubmit={e => { e.preventDefault(); onNext(); }} className="space-y-6">
      <div>
        <label className="block mb-1 font-semibold text-gray-700">Exam</label>
        <select name="exam" value={form.exam} onChange={onChange} className="w-full border rounded p-3 bg-white text-gray-900">
          {exams.map((exam) => (
            <option key={exam} value={exam}>{exam}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block mb-1 font-semibold text-gray-700">Name</label>
        <input name="name" value={form.name} onChange={onChange} className="w-full border rounded p-3 bg-white text-gray-900" required />
      </div>
      <div>
        <label className="block mb-1 font-semibold text-gray-700">Email</label>
        <input name="email" type="email" value={form.email} onChange={onChange} className="w-full border rounded p-3 bg-white text-gray-900" required />
      </div>
      <div>
        <label className="block mb-1 font-semibold text-gray-700">Current Level</label>
        <select name="level" value={form.level} onChange={onChange} className="w-full border rounded p-3 bg-white text-gray-900">
          {levels.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-bold text-lg">Start Assessment</button>
    </form>
  );
}
