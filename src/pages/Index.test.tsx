import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import membersData from "@/data/members.json";
import Index from "./Index";
import NotFound from "./NotFound";

class FakeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", FakeObserver);
vi.stubGlobal("ResizeObserver", FakeObserver);

// Node 25+ has a native localStorage that is undefined and shadows the jsdom one.
vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });

test("every menu and 404 page anchor points to an existing section", () => {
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

  expect(ids).toEqual(expect.arrayContaining(["projects", "labs"]));
  ids.forEach((id) => expect(container.querySelector(`#${id}`), id).not.toBeNull());
});

test("opening the page with a URL hash scrolls to the section", () => {
  const scrollIntoView = vi.fn();
  Element.prototype.scrollIntoView = scrollIntoView;
  window.location.hash = "#projects";

  const { container } = render(<Index />);

  expect(scrollIntoView.mock.contexts[0]).toBe(container.querySelector("#projects"));
});

test("every section has an id, a title that exists, and no id is repeated", () => {
  const { container } = render(<Index />);

  container.querySelectorAll("section").forEach((section) => {
    expect(section.id).not.toBe("");
    expect(container.querySelector(`#${section.getAttribute("aria-labelledby")}`), section.id).not.toBeNull();
  });

  const ids = [...container.querySelectorAll("[id]")].map((element) => element.id);
  expect(ids).toEqual([...new Set(ids)]);
});

test("choosing a face shows only that member's card", () => {
  const { container } = render(<Index />);
  const faces = [...container.querySelectorAll<HTMLButtonElement>("#members-faces button")];
  const visibleCards = () =>
    [...container.querySelectorAll("#members-cards > :not(.invisible) h3")].map((title) => title.textContent);

  expect(faces).toHaveLength(membersData.length);
  faces.forEach((face) => {
    fireEvent.click(face);
    expect(visibleCards()).toEqual([face.getAttribute("aria-label")]);
  });
});

test("the mobile menu closes with Escape and returns focus to its button", () => {
  const { container } = render(<Index />);
  const button = container.querySelector<HTMLButtonElement>("#menu-toggle")!;

  fireEvent.click(button);
  expect(container.querySelector("#mobile-menu")).not.toBeNull();

  fireEvent.keyDown(document, { key: "Escape" });
  expect(container.querySelector("#mobile-menu")).toBeNull();
  expect(document.activeElement).toBe(button);
});
