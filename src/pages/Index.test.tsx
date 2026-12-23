import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import Index from "./Index";
import NotFound from "./NotFound";

class FakeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", FakeObserver);
vi.stubGlobal("ResizeObserver", FakeObserver);

// O localStorage nativo do Node 25+ é undefined e encobre o do jsdom.
vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });

test("toda âncora do menu e da página 404 aponta para uma seção que existe", () => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
  const { container } = render(
    <MemoryRouter>
      <Index />
      <NotFound />
    </MemoryRouter>,
  );

  const ids = [...container.querySelectorAll("a[href*='#']")]
    .map((a) => a.getAttribute("href")!.split("#")[1])
    .filter(Boolean);

  expect(ids).toContain("projetos");
  ids.forEach((id) => expect(container.querySelector(`#${id}`), id).not.toBeNull());
});

test("abrir a página com uma âncora na URL rola até a seção", () => {
  const scrollIntoView = vi.fn();
  Element.prototype.scrollIntoView = scrollIntoView;
  window.location.hash = "#projetos";

  const { container } = render(<Index />);

  expect(scrollIntoView.mock.contexts[0]).toBe(container.querySelector("#projetos"));
});
