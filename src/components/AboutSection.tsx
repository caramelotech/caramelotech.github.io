import { highlights } from "@/data/about";
import type { NavLink } from "@/data/navigation";
import { values } from "@/data/values";

const Links = ({ links }: { links: NavLink[] }) => (
  <p className="mt-auto pt-3 -mb-2.5 flex flex-wrap gap-x-6">
    {links.map(({ label, href }) => (
      <a
        key={href}
        href={href}
        {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
        className="py-2.5 text-link underline underline-offset-4 hover:no-underline"
      >
        {label}
      </a>
    ))}
  </p>
);

const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 md:py-24 px-4 border-t border-border">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
        <h2 id="about-title" className="mb-4">Crescer em tecnologia construindo projetos de verdade, em conjunto</h2>
        <p className="text-muted-foreground text-xl mb-12 max-w-[60ch]">
          Este é o nosso propósito. Pessoas experientes constroem ao lado de quem está começando e orientam no caminho.
          Todo mundo ganha maturidade técnica, portfólio e uma rede de apoio.
        </p>

        <ul id="highlights" className="grid md:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <li key={item.title} className="flex flex-col rounded-xl bg-card p-6">
              <h3 className="mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
              <Links links={item.links} />
            </li>
          ))}
        </ul>
      </div>

      <div id="values" className="max-w-6xl 2xl:max-w-7xl mx-auto mt-12">
        <h3 className="mb-6">No que acreditamos</h3>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {values.map(({ Icon, title, description }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon aria-hidden="true" className="h-5 w-5 mt-0.5 shrink-0 text-secondary" />
              <div>
                <strong className="font-semibold">{title}</strong>
                <p className="text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
