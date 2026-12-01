
export const validURLConvert = (name) => {
  if (!name) {
    return "";
  }

  return (
    name
      .toString()
      .trim()
      .toLowerCase()
      .replace(/[\/\\]+/g, "-")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
};
