import "./globals.css";
export const metadata = { title: "HashNotes", description: "A personal knowledge tracker for documenting and organizing offline password cracking techniques, wordlists, and hashcat command recipes." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
