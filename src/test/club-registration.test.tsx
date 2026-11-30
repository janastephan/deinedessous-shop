import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ClubRegistrationForm } from "@/components/shop/ClubRegistration";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Club demo registration", () => {
  it("accepts only an email and submits without sending or storing it", () => {
    const network = vi.spyOn(globalThis, "fetch");
    const storage = vi.spyOn(Storage.prototype, "setItem");
    const { container, getByLabelText, getByRole } = render(<ClubRegistrationForm />);
    const email = getByLabelText("E-Mail-Adresse");
    fireEvent.change(email, { target: { value: "jana@example.com" } });
    fireEvent.click(getByRole("button", { name: "KOSTENLOS REGISTRIEREN" }));
    expect(email).toHaveValue("");
    expect(container.querySelectorAll("input")).toHaveLength(1);
    expect(network).not.toHaveBeenCalled();
    expect(storage).not.toHaveBeenCalled();
  });

  it("rejects an invalid email before submission", () => {
    const { getByLabelText, getByRole } = render(<ClubRegistrationForm />);
    const email = getByLabelText("E-Mail-Adresse");
    fireEvent.change(email, { target: { value: "keine-email" } });
    fireEvent.click(getByRole("button", { name: "KOSTENLOS REGISTRIEREN" }));
    expect(email).toBeInvalid();
    expect(email).toHaveValue("keine-email");
  });
});