import { render, screen } from "@testing-library/react";

test("RTL and Jest setup works", () => {
  render(<h1>Hungryyy App</h1>);
  expect(screen.getByRole("heading")).toHaveTextContent("Hungryyy App");
});
