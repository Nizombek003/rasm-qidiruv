export type ColorHint = "qora" | "oq" | "kulrang" | "ko'k" | "qizil" | "yashil" | "sariq" | "jigarrang" | "neytral";

export async function detectDominantColor(file: File): Promise<ColorHint> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  const size = 80;
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) return "neytral";

  context.drawImage(bitmap, 0, 0, size, size);
  const { data } = context.getImageData(0, 0, size, size);
  let red = 0;
  let green = 0;
  let blue = 0;
  let count = 0;

  for (let index = 0; index < data.length; index += 4) {
    const r = data[index];
    const g = data[index + 1];
    const b = data[index + 2];
    const alpha = data[index + 3];

    if (alpha < 180) continue;

    const brightness = (r + g + b) / 3;
    const saturation = Math.max(r, g, b) - Math.min(r, g, b);

    // White product-photo backgrounds should not dominate the detected product color.
    if (brightness > 235 && saturation < 24) continue;

    red += r;
    green += g;
    blue += b;
    count += 1;
  }

  if (count === 0) return "oq";

  red /= count;
  green /= count;
  blue /= count;

  const brightness = (red + green + blue) / 3;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const saturation = max - min;

  if (brightness < 85) return "qora";
  if (brightness > 205 && saturation < 28) return "oq";
  if (saturation < 30) return "kulrang";
  if (red > green * 1.25 && red > blue * 1.25) return "qizil";
  if (green > red * 1.18 && green > blue * 1.12) return "yashil";
  if (blue > red * 1.15 && blue > green * 1.1) return "ko'k";
  if (red > 150 && green > 120 && blue < 90) return "sariq";
  if (red > green && green > blue && brightness < 150) return "jigarrang";

  return "neytral";
}
