import { Suspense } from "react";
import CareerApplicationForm from "@/components/CareerApplicationForm";
import Loading from "@/components/shared/Loading";

export const metadata = {
  title: "Apply to A2IT | Careers",
  description: "Submit your CV and application for a current role at A2IT Ltd.",
};

export default function CareerApplyPage() {
  return (
    <Suspense fallback={<Loading label="Loading application form…" fullScreen />}>
      <CareerApplicationForm />
    </Suspense>
  );
}
