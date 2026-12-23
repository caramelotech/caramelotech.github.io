import SocialButtons from "@/components/SocialButtons";
import { values } from "@/data/values";

const JoinSection = () => {
  return (
    <div className="max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-[3fr_2fr] gap-12 md:gap-16">
      <div>
        <h2 id="join-title" className="mb-4">Acompanhe a Caramelo</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-[40ch]">
          Os projetos estão no GitHub, e as novidades saem no Instagram.
        </p>
        <SocialButtons />
      </div>

      <div id="values">
        <h3 className="mb-6">Acreditamos em</h3>
        <ul className="space-y-5">
          {values.map(({ Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <Icon aria-hidden="true" className="h-5 w-5 mt-0.5 shrink-0 text-secondary" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default JoinSection;
