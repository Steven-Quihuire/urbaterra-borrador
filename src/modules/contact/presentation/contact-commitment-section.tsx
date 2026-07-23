import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

type ContactCommitmentSectionProps = {
  commitment: AppServices["contact"]["commitment"];
};

export function ContactCommitmentSection({ commitment }: ContactCommitmentSectionProps) {
  return (
    <section className="pb-16 lg:pb-20">
      <Container>
        <div className="rounded-[calc(var(--radius-lg)*1.1)] bg-[linear-gradient(135deg,#313a1f_0%,#4e5b39_48%,#c8b273_100%)] p-8 text-white shadow-[var(--shadow-soft)] lg:flex lg:items-end lg:justify-between lg:gap-8 lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">
              {commitment.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-[-0.04em]">
              {commitment.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">{commitment.description}</p>
          </div>

          <div className="mt-6 lg:mt-0 lg:min-w-72">
            <Button className="w-full" type="button" variant="secondary">
              {commitment.actionLabel}
            </Button>
            <p className="mt-3 text-xs leading-6 text-white/72">{commitment.helperText}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
