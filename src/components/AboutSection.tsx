import { highlights } from "@/data/about";

const [featured, ...others] = highlights;

const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 md:py-24 px-4 border-t border-border">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto grid md:grid-cols-[2fr_3fr] gap-12 md:gap-16">
        <div>
          <h2 id="about-title" className="mb-4">Sem pedigree, com muita curiosidade</h2>
          <p className="text-muted-foreground text-xl max-w-[40ch]">
            Somos uma comunidade brasileira de tecnologia. A gente programa junto, deixa o código
            aberto e se diverte no caminho.
          </p>
        </div>

        <ul id="highlights" className="grid sm:grid-cols-2 gap-8">
          <li className="sm:col-span-2">
            <h3 className="text-2xl mb-2">{featured.title}</h3>
            <p className="text-muted-foreground text-xl max-w-[50ch]">{featured.description}</p>
          </li>
          {others.map((item) => (
            <li key={item.title} className="border-t border-border pt-6">
              <h3 className="mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
