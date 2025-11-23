import { Source_Sans_3, Plus_Jakarta_Sans, Roboto, Anton, Prompt } from "next/font/google";

export const SourceSans3 = Source_Sans_3({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export const PlusJakartaSans = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export const RobotoFont = Roboto({
  weight: ["300", "400", "500", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export const AntonFont = Anton({
  weight: ["400"],
  subsets: ["latin"],
});

export const PromptFont = Prompt({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});
