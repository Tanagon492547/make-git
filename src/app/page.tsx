import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>
        Hello, Next.js 14 with Turbopack!
      </h1>
      <p>
        This is a minimal starter template to get you up and running with Next.js 14 and Turbopack.
        <br />
        Edit <code>src/app/page.tsx</code> to get started.
      </p>
    </div>
  );
}
