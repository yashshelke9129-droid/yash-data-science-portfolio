import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://yashshelke.vercel.app"),
  title: {
    default: "Yash Shelke — Data Science Portfolio",
    template: "%s | Yash Shelke"
  },
  description:
    "I'm Yash Shelke, a Computer Science student in Mumbai interested in Data Science, Machine Learning and building applications around data. Explore my projects, resume and certificates.",
  applicationName: "Yash Shelke Portfolio",
  keywords: ["Yash Shelke", "Data Science", "Machine Learning", "Data Analytics", "Python", "SQL", "Mumbai"],
  openGraph: {
    title: "Yash Shelke — Data Science Portfolio",
    description: "Projects and learning in Data Science, Machine Learning and analytics.",
    url: "https://yashshelke.vercel.app",
    siteName: "Yash Shelke Portfolio",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}