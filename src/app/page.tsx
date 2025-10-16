import Image from "next/image";
import { Dashboard } from "@/features/dashboard/page";
export default function Home() {
  return (
    <main>
      {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        /> */}
      <Dashboard />
    </main>
  );
}
