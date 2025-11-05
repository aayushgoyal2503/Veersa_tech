import { redirect } from "next/navigation";

export default async function VerificationRedirect() {
  redirect("/doctor");
}
