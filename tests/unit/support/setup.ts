import { vi } from "vitest";

/* next/font only works inside the Next compiler: each face becomes its CSS variable. */
vi.mock("next/font/google", () => {
  const face = (options: { variable: string }) => ({
    variable: `font${options.variable}`,
  });
  return Object.fromEntries(
    [
      "Abril_Fatface",
      "Anton",
      "Archivo",
      "Archivo_Black",
      "Bungee",
      "Courier_Prime",
      "DM_Serif_Display",
      "Instrument_Sans",
      "Instrument_Serif",
      "JetBrains_Mono",
      "Permanent_Marker",
      "Rubik_Mono_One",
      "Special_Elite",
    ].map((name) => [name, face]),
  );
});
