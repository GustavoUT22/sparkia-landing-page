import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { Header } from "./Header";

afterEach(cleanup);

describe("Header mobile menu", () => {
  it("moves focus from the menu button to the first menu link", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const menuButton = screen.getByRole("button", { name: "Abrir menú" });

    menuButton.focus();
    await user.keyboard("{Enter}");
    await user.tab();

    expect(menuButton.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Kids" }));
  });

  it("closes with Escape and returns focus to the menu button", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    await user.tab();

    await user.keyboard("{Escape}");

    const menuButton = screen.getByRole("button", { name: "Abrir menú" });
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(menuButton);
  });
});
