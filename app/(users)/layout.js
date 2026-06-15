import { NavSlideProvider } from "@/contexts/navSlide";
import "../globals.css";

export const metadata = {
  title: {
    template: "%s | Multi Steps Form",
    default: "Multi Steps Form",
  },
  description: "A multi-step form built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-(--Blue-100)">
        <NavSlideProvider>
          {children}
        </NavSlideProvider>
      </body>
    </html>
  );
}
