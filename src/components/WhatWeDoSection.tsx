import Tag from "@/components/Tag";
import { activities, languages, roles } from "@/data/whatWeDo";

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="grid lg:grid-cols-[11rem_1fr] gap-x-8 gap-y-4 py-6 border-t border-border">
    <h3 className="text-balance">{title}</h3>
    {children}
  </div>
);

const TagList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap content-start gap-2">
    {items.map((item) => (
      <li key={item}>
        <Tag>{item}</Tag>
      </li>
    ))}
  </ul>
);

const WhatWeDoSection = () => {
  return (
    <div>
      <p className="text-muted-foreground text-xl mb-12 max-w-[60ch]">
        O código está no GitHub. Abra, rode na sua máquina e proponha uma melhoria.
      </p>

      <Row title="O que fazemos">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
          {activities.map(({ Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <Icon aria-hidden="true" className="h-5 w-5 mt-0.5 shrink-0 text-secondary" />
              {text}
            </li>
          ))}
        </ul>
      </Row>
      <Row title="Áreas de quem participa">
        <TagList items={roles} />
      </Row>
      <Row title="Linguagens que a gente fala">
        <TagList items={languages} />
      </Row>
    </div>
  );
};

export default WhatWeDoSection;
