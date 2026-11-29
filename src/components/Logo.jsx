import Link from "next/link";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
});

const Logo = ({ light = false }) => {
  return (
    <Link
      href="/"
      className="inline-flex flex-col items-center gap-1 select-none no-underline group"
      aria-label="krishokSheba Home"
    >
      <div className="flex items-center gap-2">
        <Image
          src="/fasal.jpg"
          alt=""
          width={42}
          height={42}
          className="h-10 w-10 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={cormorant.className}
          style={{
            fontSize: "1.45rem",
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "0.2px",
            color: light ? "#ffffff" : "var(--foreground)",
          }}
        >
          krishokSheba
        </span>
      </div>
    </Link>
  );
};

export default Logo;