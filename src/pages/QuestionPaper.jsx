import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import InnerHero from "../components/InnerHero";

const questionPaperResources = [
  ["Computer Science & Engineering", "/programme/cse/student-resources"],
  ["Computer Science & Engineering (AI & ML)", "/programme/cse-aiml/student-resources"],
  ["Electronics & Communication Engineering", "/programme/ece/student-resources"],
  ["Electrical & Electronics Engineering", "/programme/eee/student-resources"],
  ["Mechanical Engineering", "/programme/me/student-resources"],
  ["Civil Engineering", "/programme/civil/student-resources"],
  ["Basic Science & Humanities", "/programme/bsh/student-resources"],
  ["Physics", "/programme/bsh/physics/student-resources"],
  ["Chemistry", "/programme/bsh/chemistry/student-resources"],
  ["Mathematics", "/programme/bsh/maths/student-resources"],
  ["English", "/programme/bsh/english/student-resources"],
];

const QuestionPaper = () => (
  <main>
    <InnerHero
      title="Question Papers"
      image="/Library/hero.jpg"
      breadcrumbs={[
        { label: "Library", to: "/library" },
        { label: "Question Papers" },
      ]}
    />

    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
      <Link
        to="/library"
        className="inline-flex items-center gap-2 text-sm text-brand font-semibold hover:underline mb-8"
      >
        <ArrowLeft size={15} />
        Back to Library
      </Link>

      <div className="max-w-3xl mb-8">
        <span className="text-xs tracking-[0.2em] text-brand font-sans-ui font-semibold">
          STUDENT LEARNING RESOURCES
        </span>
        <h2
          className="text-3xl md:text-4xl text-brand mt-2 font-semibold"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Department Question Papers
        </h2>
        <p className="text-[#2a2a2a]/85 leading-relaxed mt-3">
          Access question papers and solutions through each department's student
          resource section.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {questionPaperResources.map(([label, to]) => (
          <Link
            key={to}
            to={to}
            className="group bg-white border border-brand/15 p-5 hover:border-brand/40 hover:shadow-sm transition"
          >
            <BookOpen size={22} className="text-brand" />
            <h3 className="text-brand text-lg font-semibold mt-3 leading-snug">
              {label}
            </h3>
            <p className="text-sm text-[#2a2a2a]/75 mt-2 group-hover:text-[#2a2a2a]">
              View question papers
            </p>
          </Link>
        ))}
      </div>
    </section>
  </main>
);

export default QuestionPaper;
