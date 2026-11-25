import { Suspense } from "react";
import CareerApplicationForm from "@/components/CareerApplicationForm";

export const metadata = {
  title: "Apply to A2IT | Careers",
  description: "Submit your CV and application for a current role at A2IT Ltd.",
};

export default function CareerApplyPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f5f7fa]" />}>
      <CareerApplicationForm />
    </Suspense>
  );
}
