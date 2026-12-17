"use client";

import { useState } from "react";

const stages = [
  {
    number: "01",
    title: "GCSEs",
    icon: "📘",
    description:
      "Build strong academic foundations early and keep as many options open as possible for medicine or dentistry.",
  },
  {
    number: "02",
    title: "Work Experience",
    icon: "🏥",
    description:
      "Gain insight into healthcare, reflect on your experiences properly, and begin building evidence of commitment.",
  },
  {
    number: "03",
    title: "Year 12 & Predicted Grades",
    icon: "📝",
    description:
      "Year 12 performance is crucial for strong predicted grades and a competitive university application.",
  },
  {
    number: "04",
    title: "UCAT",
    icon: "🎯",
    description:
      "The UCAT is one of the most important parts of the application and can heavily influence interview chances.",
    featured: true,
  },
  {
    number: "05",
    title: "Personal Statement",
    icon: "✍️",
    description:
      "Your personal statement should show motivation, reflection, and clear evidence of suitability for the course.",
  },
  {
    number: "06",
    title: "Interviews",
    icon: "🎤",
    description:
      "Strong interview preparation helps students communicate clearly, think ethically, and perform confidently under pressure.",
  },
  {
    number: "07",
    title: "A-Levels & Final Offers",
    icon: "🎓",
    description:
      "Final grades matter. Meeting offer conditions is the final step in securing your place at medical or dental school.",
  },
];

export default function AdmissionsJourney() {
  const [openStage, setOpenStage] = useState<string | null>("04");

  return (
    <section className="bg-gradient-to-b from-white to-blue-50 px-6 py-14 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Admissions Roadmap
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Your journey into medicine/dentistry
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
            From GCSEs to final offers, each stage plays a role in building a
            strong and competitive application.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {stages.map((stage) => {
            const isOpen = openStage === stage.number;
            const isFeatured = !!stage.featured;

            return (
              <div
                key={stage.number}
                className={`rounded-[2rem] border transition-all duration-300 ${
                  isOpen
                    ? isFeatured
                      ? "border-blue-500 bg-[#0f1f44] shadow-[0_0_20px_rgba(37,99,235,0.16)]"
                      : "border-blue-200 bg-[#132754] shadow-[0_0_20px_rgba(15,23,42,0.10)]"
                    : isFeatured
                    ? "border-blue-300 bg-[#132754] shadow-sm"
                    : "border-slate-200 bg-[#0f1f44] shadow-sm hover:border-blue-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenStage(isOpen ? null : stage.number)}
                  className="w-full cursor-pointer px-6 py-5 text-left md:px-8 md:py-6"
                >
                  <div className="grid grid-cols-[56px_1fr_28px] items-center gap-4 md:grid-cols-[64px_1fr_32px]">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${
                        isFeatured
                          ? "bg-blue-500 text-white"
                          : "bg-[#1b2f63] text-white"
                      }`}
                    >
                      {stage.icon}
                    </div>

                    <div>
                      <p
                        className={`text-sm font-medium ${
                          isFeatured ? "text-blue-200" : "text-white/65"
                        }`}
                      >
                        Stage {stage.number}
                      </p>

                      <h3
                        className={`mt-1 text-xl font-bold tracking-tight md:text-2xl ${
                          isFeatured ? "text-white" : "text-white"
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>

                    <div
                      className={`text-3xl leading-none transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      } ${isFeatured ? "text-blue-300" : "text-white/60"}`}
                    >
                      ˅
                    </div>
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 md:px-8 md:pb-8">
                      <div className="ml-[72px] max-w-4xl">
                        <p
                          className={`text-sm leading-7 md:text-base ${
                            isFeatured ? "text-blue-50/90" : "text-white/75"
                          }`}
                        >
                          {stage.description}
                        </p>

                        {isFeatured && (
                          <div className="mt-5 inline-flex rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
                            Main focus area
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}