const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function validateImageFile(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return "Faqat JPG, PNG, WEBP yoki GIF rasm yuklang.";
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return "Rasm hajmi 10MB dan oshmasligi kerak.";
  }

  return null;
}
