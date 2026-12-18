// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChristmasGiftExperience } from "./ChristmasGiftExperience";

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});

function openGift(number: number, gameName: string) {
  sessionStorage.setItem("mc_christmas_gifts_seen", "1");
  render(<ChristmasGiftExperience />);
  fireEvent.click(screen.getByRole("button", { name: "Christmas Gifts" }));
  fireEvent.click(screen.getByRole("button", { name: `Unwrap gift ${number}` }));
  expect(screen.getByText(`Gift ${number} is unwrapped!`)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: `Play ${gameName}` }));
}

function expectReward(percent: number) {
  expect(screen.getByText(`You won ${percent}% OFF`)).toBeTruthy();
  expect(screen.getByText(`MC-XMAS${percent}`)).toBeTruthy();
  const claim = screen.getByRole("link", { name: `Claim ${percent}% on WhatsApp` });
  expect(claim.getAttribute("href")).toContain(`MC-XMAS${percent}`);
  expect(claim.getAttribute("href")).toContain("wa.me");
}

describe("Visitors can open Santa's gift games and win 5%, 10%, 15% and 100% discounts", () => {
  it("A first-time visitor sees Santa and his reindeer bringing four gift games", () => {
    render(<ChristmasGiftExperience />);
    expect(screen.getByRole("dialog", { name: "Santa's Christmas gift games" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "Santa carrying gifts with his reindeer" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "See my gifts" }));
    expect(screen.getAllByRole("button", { name: /Unwrap gift [1-4]/ })).toHaveLength(4);
  });

  it("A visitor catches six snowflakes in the first gift and wins 5% off", () => {
    openGift(1, "Snowflake Sprint");
    for (let flake = 1; flake <= 6; flake += 1) {
      fireEvent.click(screen.getByRole("button", { name: `Catch snowflake ${flake}` }));
    }
    expectReward(5);
  });

  it("A visitor matches all four pairs in the second gift and wins 10% off", () => {
    openGift(2, "Gift Match");
    for (const [first, second] of [[1, 6], [3, 8], [2, 5], [4, 7]]) {
      fireEvent.click(screen.getByRole("button", { name: `Memory card ${first}` }));
      fireEvent.click(screen.getByRole("button", { name: `Memory card ${second}` }));
    }
    expectReward(10);
  });

  it("A visitor answers all three study questions in the third gift and wins 15% off", () => {
    openGift(3, "Santa's Study Quiz");
    fireEvent.click(screen.getByRole("button", { name: "SOP", exact: true }));
    fireEvent.click(screen.getByRole("button", { name: "IELTS", exact: true }));
    fireEvent.click(screen.getByRole("button", { name: "Offer letter", exact: true }));
    expectReward(15);
  });

  it("A visitor solves all three golden words in the fourth gift and wins 100% off", () => {
    openGift(4, "Golden Word Puzzle");
    for (const answer of ["SCHOLARSHIP", "ADMISSION", "VISA"]) {
      fireEvent.change(screen.getByLabelText("Your answer"), { target: { value: answer } });
      fireEvent.click(screen.getByRole("button", { name: "Unlock word" }));
    }
    expectReward(100);
  });
});
