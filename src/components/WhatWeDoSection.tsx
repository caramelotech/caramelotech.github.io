import Tag from "@/components/Tag";
import { activities, languages, roles } from "@/data/whatWeDo";

const TagGroup = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className="mb-3">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </div>
  </div>
);

const WhatWeDoSection = () => {
  return (
    <div>
      <p className="text-muted-foreground text-xl mb-12 max-w-[60ch]">
        A maioria dos nossos projetos é open source. Pode abrir, fuçar no código e contribuir.
      </p>

      <div className="grid md:grid-cols-[3fr_2fr] gap-12 md:gap-16">
        <div>
          <h3 className="mb-6">O que fazemos</h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {activities.map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon aria-hidden="true" className="h-5 w-5 mt-0.5 shrink-0 text-secondary" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <TagGroup title="Uma boa mistura, como todo vira-lata" items={roles} />
          <TagGroup title="Linguagens que a gente fala" items={languages} />
        </div>
      </div>
    </div>
  );
};

export default WhatWeDoSection;
