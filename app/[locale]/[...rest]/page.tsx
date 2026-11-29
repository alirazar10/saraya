import { notFound } from "next/navigation";

// Any unknown path under a language (/en/nope) renders that language's branded 404.
export default function CatchAll() {
  notFound();
}
