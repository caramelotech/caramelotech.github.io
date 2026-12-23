import { ArrowUpRight } from "lucide-react";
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
        <li className="md:row-span-3">
          <a
            href={featured.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-full flex flex-col justify-between gap-12 rounded-xl bg-primary p-6 md:p-8 text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <span className="flex items-start justify-between">
              <featured.Icon aria-hidden="true" className="h-16 w-16" />
              <Arrow />
            </span>
            <span>
              <span className="block mb-2 font-bold text-2xl">
                {featured.title}
              </span>
              <span className="block text-xl max-w-[40ch]">{featured.description}</span>
            </span>
          </a>
        </li>

        {others.map(({ Icon, title, description, href }) => (
          <li key={title}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:bg-accent hover:border-secondary"
            >
              <Icon aria-hidden="true" className="h-5 w-5 mt-1 shrink-0 text-secondary" />
              <span className="flex-1">
                <span className="block mb-1 font-bold text-xl">{title}</span>
                <span className="block text-muted-foreground">{description}</span>
              </span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContributeSection;
