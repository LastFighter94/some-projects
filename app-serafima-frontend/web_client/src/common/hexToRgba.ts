export const hexToRgba = (hex = '', alpha = 1) => {
  const value = hex.match(/\w\w/g);

  if (!value) {
    return `rgba(0, 0, 0, ${alpha})`;
  }

  const [r, g, b] = value.map((x) => parseInt(x, 16));

  return `rgba(${r},${g},${b},${alpha})`;
};
