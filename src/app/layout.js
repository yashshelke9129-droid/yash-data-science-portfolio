import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://yashshelke.vercel.app"),
  title: {
    default: "Yash Shelke | Data Science & Analytics Portfolio",
    template: "%s | Yash Shelke"
  },
  description:
    "Portfolio of Yash Harish Shelke — TY B.Sc. Computer Science student building data science, machine learning and analytics projects with Python, SQL and modern web technologies.",
  applicationName: "Yash Shelke Portfolio",
  keywords: [
    "Yash Shelke",
    "Data Science",
    "Machine Learning",
    "Data Analytics",
    "Python",
    "SQL",
    "Mumbai"
  ],
  openGraph: {
    title: "Yash Shelke | Data Science & Analytics Portfolio",
    description: "Explore data science projects, analytics dashboards, machine learning work and professional credentials.",
    url: "https://yashshelke.vercel.app",
    siteName: "Yash Shelke Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Yash Shelke | Data Science & Analytics Portfolio",
    description: "Data Science, Machine Learning and analytics projects."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}