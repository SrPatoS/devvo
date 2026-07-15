import {
  StoreItemType,
  StoreModuleModel,
} from "../modules/store-module/store-module.schema";

export const storeThemeItems = [
  {
    _id: "019cdb06-dde2-704e-9a4a-a41eb734d22d",
    title: "Tema Dracula",
    description:
      "O tema clássico para os amantes do dark mode e cores vibrantes.",
    price: 20,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#BD93F9",
      background: "#282A36",
      card: "#44475A",
      text: "#F8F8F2",
      border: "#6272A4",
      accent: "#F1FA8C",
      success: "#50FA7B",
      warning: "#F1FA8C",
      danger: "#FF5555",
      mutedText: "#C8C8BE",
      surface: "#343746",
      grid: "#44475A",
      glow: "#BD93F9",
    },
  },
  {
    _id: "019cdb06-dffa-758d-8e1a-a602a0ba27af",
    title: "Tema Monokai",
    description: "Um clássico das IDEs, focado em contraste e legibilidade.",
    price: 50,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#A6E22E",
      background: "#272822",
      card: "#3E3D32",
      text: "#F8F8F2",
      border: "#75715E",
      accent: "#E6DB74",
      success: "#A6E22E",
      warning: "#E6DB74",
      danger: "#F92672",
      mutedText: "#CFCFC2",
      surface: "#34352D",
      grid: "#3E3D32",
      glow: "#66D9EF",
    },
  },
  {
    _id: "019cdb06-dffa-758d-8e1a-88c0d0ba30ef",
    title: "Tema Nord",
    description: "Paleta fria, suave e confortável para sessões longas.",
    price: 40,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#88C0D0",
      background: "#2E3440",
      card: "#3B4252",
      text: "#ECEFF4",
      border: "#4C566A",
      accent: "#EBCB8B",
      success: "#A3BE8C",
      warning: "#EBCB8B",
      danger: "#BF616A",
      mutedText: "#D8DEE9",
      surface: "#343C4A",
      grid: "#4C566A",
      glow: "#5E81AC",
    },
  },
  {
    _id: "019cdb06-dffa-758d-8e1a-f92aadba31ab",
    title: "Tema SynthWave 84",
    description: "Neon retrô com energia de arcade e contraste forte.",
    price: 99,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#F92AAD",
      background: "#2B213A",
      card: "#34294F",
      text: "#FFFFFF",
      border: "#5B3F7A",
      accent: "#FDE047",
      success: "#00E5A8",
      warning: "#FDE047",
      danger: "#FF5C8A",
      mutedText: "#D9C7FF",
      surface: "#302644",
      grid: "#47345F",
      glow: "#7C3AED",
    },
  },
];

export async function storeThemeMetadataSeed() {
  console.log("🎨 Starting store theme metadata seed...");

  for (const item of storeThemeItems) {
    const { _id, ...themeData } = item;

    await StoreModuleModel.findOneAndUpdate(
      { title: item.title },
      {
        $set: themeData,
        $setOnInsert: { _id },
      },
      { upsert: true, new: true }
    );
    console.log(`✅ Theme seeded: ${item.title}`);
  }

  console.log("🎨 Store theme metadata seed completed.");
}
