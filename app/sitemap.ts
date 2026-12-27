import type { MetadataRoute } from "next";
import { publicOrigin } from "@/lib/site";
import { challenges } from "@/lib/challenges";
import { projects } from "@/lib/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const root = publicOrigin();
  if (!root) return [];
  return [
    "/",
    "/learn",
    "/learn/finance",
    "/learn/cv",
    "/pricing",
    "/practice",
    "/practice/library",
    "/assessments",
    "/learn/courses",
    "/learn/roles",
    "/coding/python",
    "/learn/sectors",
    "/learn/sectors/law",
    "/learn/sectors/engineering",
    "/mocks",
    "/mocks/finance",
    "/games",
    "/games/markets",
    "/games/markets/trader",
    "/games/markets/quant",
    "/games/markets/puzzles",
    "/games/banking",
    "/games/banking/exhibits",
    "/games/reasoning",
    "/coding",
    "/coding/course",
    "/coding/course/functions",
    "/coding/lessons",
    "/coding/challenges",
    "/coding/hackathons",
    "/interviews",
    "/interviews/video",
    "/interviews/questions",
    "/interviews/paths",
    "/interviews/stories",
    ...[
      "finding-opportunities",
      "cv-ats",
      "online-assessments",
      "video-hirevue",
      "assessment-centres",
      "final-interviews",
    ].map((slug) => "/guides/" + slug),
    ...challenges.map((t) => "/coding/challenges/" + t.id),
    ...challenges.map((t) => "/coding/python/" + t.id),
    ...projects.map((p) => "/coding/hackathons/" + p.slug),
  ].map((path) => ({ url: root + path }));
}
