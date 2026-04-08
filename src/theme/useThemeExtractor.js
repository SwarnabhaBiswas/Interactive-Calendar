import { FastAverageColor } from "fast-average-color";
import { useStore } from "../store/useStore";

const fac = new FastAverageColor();

export const extractTheme = async (img) => {
  try {
    const color = await fac.getColorAsync(img);
    useStore.getState().setAccent(color.hex);
  } catch (e) {
    console.log("theme extraction failed");
  }
};