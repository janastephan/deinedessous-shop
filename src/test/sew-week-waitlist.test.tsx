import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SewWeekWaitlist } from "@/components/shop/SewWeekWaitlist";
vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("SEW A WEEK Demo-Warteliste", () => {
  it("erfordert Vorname und gültige E-Mail", () => {
    const { container, getByLabelText } = render(<SewWeekWaitlist />);
    const form = container.querySelector("form");
    expect(form?.checkValidity()).toBe(false);
    fireEvent.change(getByLabelText("Vorname"), { target: { value: "Jana" } });
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "ungültig" } });
    expect(form?.checkValidity()).toBe(false);
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "jana@example.com" } });
    expect(form?.checkValidity()).toBe(true);
  });
  it("erlaubt den Wartelisteneintrag ohne BRAletter-Zustimmung", () => {
    const { container, getByLabelText, getByRole } = render(<SewWeekWaitlist />);
    fireEvent.change(getByLabelText("Vorname"), { target: { value: "Jana" } });
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "jana@example.com" } });
    expect(getByRole("checkbox")).not.toBeChecked();
    expect(container.querySelector("form")?.checkValidity()).toBe(true);
  });
  it("speichert und verschickt keine Daten und setzt das Formular zurück", () => {
    const network = vi.spyOn(globalThis, "fetch"); const storage = vi.spyOn(Storage.prototype, "setItem");
    const { getByLabelText, getByRole } = render(<SewWeekWaitlist />);
    fireEvent.change(getByLabelText("Vorname"), { target: { value: "Jana" } });
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "jana@example.com" } });
    fireEvent.click(getByRole("button"));
    expect(getByRole("status")).toBeVisible(); expect(getByLabelText("E-Mail")).toHaveValue("");
    expect(network).not.toHaveBeenCalled(); expect(storage).not.toHaveBeenCalled();
  });
});
