import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import MemberCard from "@/components/MemberCard";
import { z } from "zod";
import membersData from "@/data/members.json";
import { cn } from "@/lib/utils";
import { MemberSchema } from "@/types/member";

// Shuffled on every visit so nobody is always at the end of the line.
const members = z
  .array(MemberSchema)
  .parse(membersData)
  .map((member) => ({ member, order: Math.random() }))
  .sort((a, b) => a.order - b.order)
  .map(({ member }) => member);

const arrowClass = "static translate-y-0 h-11 w-11";

const MembersSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [page, setPage] = useState({ current: 1, total: 1 });

  useEffect(() => {
    if (!api) return;
    const update = () =>
      setPage({ current: api.selectedScrollSnap() + 1, total: api.scrollSnapList().length });
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <div>
      <a
        href="#contribute"
        className="sr-only focus:not-sr-only focus:inline-block focus:mb-4 text-link underline"
      >
        Pular lista de membros
      </a>

      <Carousel
        id="members-carousel"
        aria-label="Membros da comunidade"
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: "auto",
          breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
        }}
      >
        <CarouselContent>
          {members.map((member) => (
            <CarouselItem
              key={member.name}
              aria-label={member.name}
              className="basis-[85%] sm:basis-1/2 lg:basis-1/3"
            >
              <MemberCard member={member} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* invisible instead of removed: the height stays the same when the carousel starts */}
        <div className={cn("mt-6 flex items-center gap-3", page.total === 1 && "invisible")}>
          <CarouselPrevious className={arrowClass} />
          <CarouselNext className={arrowClass} />
          <p aria-live="polite" aria-atomic="true" className="text-muted-foreground tabular-nums">
            <span className="sr-only">Página </span>
            {page.current} de {page.total}
          </p>
        </div>
      </Carousel>

      <p className="mt-8 text-muted-foreground">
        Já faz parte e não está aqui?{" "}
        <a
          href="https://github.com/caramelotech/caramelotech.github.io/blob/main/.github/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link underline underline-offset-4 hover:no-underline"
        >
          Adicione seu card
        </a>
      </p>
    </div>
  );
};

export default MembersSection;
