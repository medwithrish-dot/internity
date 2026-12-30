"use client";
import EmployerInput from "./EmployerInput";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileText, Video } from "lucide-react";
import { careers, findCareer, planQuery } from "@/lib/careerPaths";
import s from "@/app/home.module.css";

const groups = [...new Set(careers.map((c) => c.group))];
export default function CareerPicker({
  initialCareer,
  initialCompany,
}: {
  initialCareer: string;
  initialCompany: string;
}) {
  const [role, select] = useState(initialCareer);
  const [company, type] = useState(initialCompany);
  const career = findCareer(role);
  const query = planQuery(role, company);
  return (
    <form action="/plan" className={s.picker} id="career">
      <div className={s.fields}>
        <label>
          Career
          <select
            name="career"
            value={role}
            onChange={(e) => select(e.target.value)}
          >
            {groups.map((group) => (
              <optgroup
                disabled={group === "Technology"}
                label={
                  group === "Technology"
                    ? "Technology · Work in progress"
                    : group
                }
                key={group}
              >
                {careers
                  .filter((c) => c.group === group)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <EmployerInput
          key={career.id}
          role={career.role}
          preferred={career.firms}
          optional
          value={company}
          change={type}
        />
      </div>
      <div className={s.choose}>
        <button className="btn" type="submit">
          Get my plan <ArrowRight aria-hidden size={17} />
        </button>
        <button className="link" type="submit" name="guide" value="1">
          Explain my path
        </button>
      </div>
      <div className={s.free}>
        <strong>Free · No sign-up</strong>
        {career.role === "law" && (
          <Link prefetch={false} href={"/plan/law" + query}>
            Law writing workshop
          </Link>
        )}
        <Link prefetch={false} href={"/plan/assessment" + query}>
          <FileText size={15} aria-hidden />
          20 questions
        </Link>
        <Link prefetch={false} href={"/plan/interview" + query}>
          <Video size={16} aria-hidden />2 video questions
        </Link>
      </div>
    </form>
  );
}
