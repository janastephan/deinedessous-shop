import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BraletterForm } from "@/components/shop/BraletterForm";
import { GalleryUpload } from "@/components/shop/CommunityProjects";
import { LivestreamPlayer } from "@/components/shop/LivestreamPlayer";
import { broadcastSchedule } from "@/data/community";
vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("Community demo safeguards", () => {
  it("schedules Thursday at 19:00", () => {
    expect(broadcastSchedule.find(({ weekday }) => weekday === 4)?.time).toBe("19:00");
  });
  it("schedules Sunday at 10:00", () => {
    expect(broadcastSchedule.find(({ weekday }) => weekday === 0)?.time).toBe("10:00");
  });
  it("submits BRAletter without sending or storing personal data", () => {
    const network = vi.spyOn(globalThis, "fetch"); const storage = vi.spyOn(Storage.prototype, "setItem");
    const { getByLabelText, getByRole } = render(<BraletterForm buttonText="Anmelden" />);
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "jana@example.com" } });
    fireEvent.click(getByRole("checkbox")); fireEvent.click(getByRole("button", { name: "Anmelden" }));
    expect(getByRole("status")).toBeVisible(); expect(getByLabelText("E-Mail")).toHaveValue("");
    expect(network).not.toHaveBeenCalled(); expect(storage).not.toHaveBeenCalled();
  });
  it("requires valid email and consent but not a first name", () => {
    const { container, getByLabelText, getByRole } = render(<BraletterForm buttonText="Anmelden" />);
    const form = container.querySelector("form");
    expect(form?.checkValidity()).toBe(false);
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "jana@example.com" } });
    expect(form?.checkValidity()).toBe(false);
    fireEvent.click(getByRole("checkbox")); expect(form?.checkValidity()).toBe(true);
    fireEvent.change(getByLabelText("E-Mail"), { target: { value: "ungueltig" } }); expect(form?.checkValidity()).toBe(false);
  });
  it("submits project photos as a demo without uploading or storing them", () => {
    const network = vi.spyOn(globalThis, "fetch"); const storage = vi.spyOn(Storage.prototype, "setItem");
    const { getByLabelText, getByRole, container } = render(<GalleryUpload />);
    fireEvent.change(getByLabelText("Dein Name"), { target: { value: "Jana" } });
    fireEvent.change(getByLabelText("Welches Set / Projekt hast du genäht?"), { target: { value: "BH Rose" } });
    fireEvent.change(getByLabelText("Dein Feedback"), { target: { value: "Mein erster BH" } });
    fireEvent.change(getByLabelText("Dein Foto"), { target: { files: [new File(["photo"], "bh.jpg", { type: "image/jpeg" })] } });
    const form = container.querySelector("form"); if (!form) throw new Error("Missing form"); fireEvent.submit(form);
    expect(getByRole("status")).toBeVisible(); expect(network).not.toHaveBeenCalled(); expect(storage).not.toHaveBeenCalled();
  });
  it("does not load YouTube before explicit consent", () => {
    const { container, getByRole } = render(<LivestreamPlayer embedUrl="https://www.youtube-nocookie.com/embed/example" />);
    expect(container.querySelector("iframe")).toBeNull();
    fireEvent.click(getByRole("button", { name: "LIVESTREAM LADEN" }));
    expect(container.querySelector("iframe")?.getAttribute("src")).toBe("https://www.youtube-nocookie.com/embed/example");
  });
  it("never loads a fabricated stream when its destination is missing", () => {
    const { container, getByRole } = render(<LivestreamPlayer embedUrl={null} />);
    fireEvent.click(getByRole("button", { name: "LIVESTREAM LADEN" }));
    expect(container.querySelector("iframe")).toBeNull(); expect(getByRole("status")).toBeVisible();
  });
});
