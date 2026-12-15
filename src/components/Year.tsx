// Cached at build time so the footer stays static under Cache Components.
export async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
