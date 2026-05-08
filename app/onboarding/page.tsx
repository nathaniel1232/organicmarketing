import { Brand } from "@/components/Brand";
import { OnboardingClient } from "@/components/OnboardingClient";

export default function OnboardingPage() {
  return (
    <>
      <div className="floating-brand">
        <Brand compact />
      </div>
      <OnboardingClient />
    </>
  );
}
