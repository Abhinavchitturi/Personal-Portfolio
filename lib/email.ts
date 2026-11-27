const SUBJECT = "Hi Abhinav, saw your portfolio";

/** Gmail compose window with the address and subject filled in. Works without a desktop mail app. */
export function composeUrl(email: string) {
  const q = new URLSearchParams({ view: "cm", fs: "1", to: email, su: SUBJECT });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function mailtoUrl(email: string) {
  return `mailto:${email}?subject=${encodeURIComponent(SUBJECT)}`;
}
