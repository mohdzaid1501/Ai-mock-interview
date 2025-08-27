import { redirect } from "next/navigation";

export default function Home() {
  // Redirect must be called synchronously in a server component
  redirect("/dashboard");
}
