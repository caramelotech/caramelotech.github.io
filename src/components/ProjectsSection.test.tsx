import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import ProjectsSection from "./ProjectsSection";

// jsdom has no layout engine, so these tests check the classes that define the grid.
const renderLabs = () => render(<ProjectsSection />).container.querySelector("#labs ul")!;

test("labs use one column on small screens and two from lg up", () => {
  const columns = [...renderLabs().classList].filter((name) => name.includes("grid-cols-"));

  expect(columns).toEqual(["lg:grid-cols-2"]);
});

test("no lab is placed or sized differently, so an odd last one stays in the first column", () => {
  const items = [...renderLabs().children];

  expect(items.length).toBeGreaterThan(1);
  items.forEach((item) => {
    expect(item.className, item.id).toBe(items[0].className);
    expect(item.className, item.id).not.toMatch(/(first|last|odd|even|nth-|only)[^ ]*:|(^|[ :])(col-|justify-self-)/);
  });
});
