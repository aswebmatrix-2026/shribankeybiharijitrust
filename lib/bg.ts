// Image ho to image dikhegi; file missing ho to gradient fallback.
export const bg = (src: string, fallback: string, pos = "center") =>
  `url("${src}") ${pos} / cover no-repeat, ${fallback}`;
