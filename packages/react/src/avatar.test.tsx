import { describe, expect, test, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Avatar } from "./avatar.js";

afterEach(cleanup);

/**
 * These are the first Sinhala and Tamil characters in this repository.
 *
 * They are here because the initials fallback was the one place where a
 * component made a claim about the *shape* of text rather than passing it
 * through, and it made that claim in a way that is only true of Latin: it
 * indexed a UTF-16 code unit. In both of Sri Lanka's official languages a
 * letter is a grapheme cluster, so the code unit is a different letter from
 * the one a reader sees — "පෙරේරා" begins with ප + the vowel sign ෙ, and
 * indexing yields a bare ප.
 *
 * A design system proposed for trilingual government use cannot show people a
 * different letter than the one their name starts with.
 */
describe("Avatar initials across scripts", () => {
  const cases: Array<{ script: string; name: string; expected: string }> = [
    // Latin — unchanged by the fix, which is the point of keeping it here.
    { script: "Latin", name: "Ada Hartley", expected: "AH" },
    { script: "Latin (one word)", name: "Prince", expected: "P" },
    // Sinhala — the consonant carries a vowel sign that must travel with it.
    { script: "Sinhala", name: "කමල් පෙරේරා", expected: "කපෙ" },
    // Sinhala — a conjunct formed with the ZWJ must not be severed.
    { script: "Sinhala (conjunct)", name: "ශ්‍රීමතී නිලන්ති", expected: "ශ්‍නි" },
    // Tamil — likewise a base consonant plus its vowel sign.
    { script: "Tamil", name: "தமிழ்ச்செல்வி ராஜா", expected: "தரா" },
  ];

  for (const { script, name, expected } of cases) {
    test(`${script}: initials keep whole grapheme clusters`, () => {
      render(<Avatar name={name} />);
      expect(screen.getByText(expected)).toBeTruthy();
    });
  }

  test("the accessible name is the full name, never the initials", () => {
    // The initials are decoration; severing them was a visual bug, not an
    // accessibility one, and this is why.
    render(<Avatar name="කමල් පෙරේරා" />);
    expect(screen.getByLabelText("කමල් පෙරේරා")).toBeTruthy();
  });

  test("indexing a code unit would have produced the wrong letter", () => {
    // Guards the regression directly: if someone reverts to `word[0]`, the
    // Sinhala case silently returns "කප" and this fails.
    const naive = "කමල් පෙරේරා".trim().split(/\s+/)[0]![0];
    expect(naive).toBe("ක");
    render(<Avatar name="කමල් පෙරේරා" />);
    expect(screen.queryByText("කප")).toBeNull();
  });
});
