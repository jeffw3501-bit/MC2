import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard?zip=80016&title=Aurora");
}
