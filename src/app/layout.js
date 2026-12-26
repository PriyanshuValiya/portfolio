import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/context/theme";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
});

const title = "Priyanshu Valiya | Cloud & DevOps Engineer";
const description =
  "2x AWS Certified (SAA-C03, CLF-C02) final-year CS student building CI/CD pipelines, Terraform infrastructure and Docker/Kubernetes workloads. Open to Cloud, DevOps and SRE roles.";

// og:image comes from src/app/opengraph-image.png (file convention).
export const metadata = {
  metadataBase: new URL("https://priyanshuvaliya.dev"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Priyanshu Valiya",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }) {
  return (
    <ThemeProvider>
      <html lang="en" className="scroll-smooth ">
        <body
          className={`${outfit.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
        >
          {children}
          <Toaster />
        </body>
      </html>
    </ThemeProvider>
  );
}
