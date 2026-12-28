import Link from "next/link";
import { ArrowRight, Scale, Compass } from "lucide-react";
import { courses } from "./course";
import { listings } from "./index/catalogue";
import { directory } from "./directory";
export const metadata = { title: "Law and engineering careers | Internity" };
export default function Sectors() {
  return (
    <main className="page stack">
      <Link className="link" href="/learn">
        Student guides
      </Link>
      <h1>Law and engineering careers</h1>
      <div className="cards">
        {(["law", "engineering"] as const).map((id) => {
          const Icon = id === "law" ? Scale : Compass;
          return (
            <Link
              key={id}
              href={"/learn/sectors/" + id}
              className="panel tile stack"
            >
              <Icon size={30} />
              <h2>{courses[id].title}</h2>
              <p>{courses[id].intro}</p>
              <span className="row">
                {listings[id].length} listings · {directory[id].length}{" "}
                employers with guides <ArrowRight size={17} />
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
