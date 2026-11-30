import type { Metadata } from "next";
import SyllabusSection from "@/components/SyllabusSection";

export const metadata: Metadata = {
  title: "Class 5th–12th Syllabus | VI-AET 2027",
  description:
    "Official subject-wise syllabus and chapter breakdown for Class 5th to 12th — Chhattisgarh Board (SCERT) and CBSE for VI-AET 2027 Academic Excellence Test.",
};

export default function SyllabusPage() {
  return (
    <main className="min-h-dvh bg-slate-50">
      <SyllabusSection standalone={true} />
    </main>
  );
}
