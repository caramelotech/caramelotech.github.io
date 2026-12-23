import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contributeWays } from "@/data/contribute";

const [featured, ...others] = contributeWays;

const Arrow = () => (
  <ArrowUpRight
    aria-hidden="true"
    className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
  />
);

const ContributeSection = () => {
  return (
    <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
      <h2 id="contribute-title" className="mb-4">Dê uma patinha</h2>
      <p className="text-muted-foreground text-xl mb-12 max-w-[60ch]">
        Corrija um texto, relate um bug ou sugira uma ideia. Corrigir uma vírgula também conta.
      </p>

      <ul className="grid md:grid-cols-2 gap-4">
        <li className="md:row-span-3 flex flex-col items-start justify-between gap-8 rounded-xl bg-card p-6 md:p-8">
          <featured.Icon aria-hidden="true" className="h-16 w-16 text-secondary" />
          <div>
            <h3 className="mb-2 text-2xl">{featured.title}</h3>
            <p className="mb-6 text-xl text-muted-foreground max-w-[40ch]">{featured.description}</p>
            <Button asChild size="lg" className="text-base">
              <a href={featured.href} target="_blank" rel="noopener noreferrer">
                Ler o guia
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </li>

        {others.map(({ Icon, title, description, href }) => (
          <li key={title}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex items-start gap-4 rounded-xl bg-card p-6 transition-colors hover:bg-accent"
            >
              <Icon aria-hidden="true" className="h-5 w-5 mt-1 shrink-0 text-secondary" />
              <div className="flex-1">
                <h3 className="mb-1">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </div>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContributeSection;
