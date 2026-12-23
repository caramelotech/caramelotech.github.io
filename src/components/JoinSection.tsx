import SocialButtons from "@/components/SocialButtons";

const JoinSection = () => {
  return (
    <div className="max-w-6xl 2xl:max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-8">
      <div>
        <h2 id="join-title" className="mb-4">Acompanhe a Caramelo</h2>
        <p className="text-xl text-muted-foreground max-w-[48ch]">
          Os projetos estão no GitHub, e as novidades saem no Instagram. Tem uma dúvida ou uma
          proposta?{" "}
          <a
            href="https://github.com/orgs/caramelotech/discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline underline-offset-4 hover:no-underline"
          >
            Abra uma conversa nas Discussions
          </a>
          .
        </p>
      </div>
      <SocialButtons />
    </div>
  );
};

export default JoinSection;
