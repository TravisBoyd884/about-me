import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="relative h-screen w-screen">
        <Image
          className="relative h-screen w-screen"
          src="/id-bg.webp"
          alt="Background"
          width={1372}
          height={840}
          priority
        />
      </div>
      <div className="flex flex-col items-center bg-[var(--color-poop)] h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I'm an RA at OakView</h1>
        <Image
          className="w-100 rounded-2xl"
          src="/ra.jpg"
          alt="Background"
          width={2476}
          height={3024}
          priority
        />
        <a
          href="https://gx.games/games/7q3sr0/oak-view-hall/tracks/cce087cb-3329-4ebb-9b35-bd7590e5b121/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg px-4 py-2 border hover:bg-amber-300"
        >
          Play Oak View Hall
        </a>
      </div>
      <div className="flex flex-col items-center bg-black h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Costco</h1>
        <div className="flex gap-20">
          <Image
            className="w-100 rounded-2xl"
            src="/costco.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-100 rounded-2xl"
            src="/costco2.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-[var(--color-poop)] h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Microcenter</h1>
        <div className="flex gap-20">
          <Image
            className="w-120 rounded-2xl"
            src="/Shaq.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-200 rounded-2xl"
            src="/microcenter.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-black h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Counter Strike</h1>
        <div className="flex gap-20">
          <Image
            className="w-200 h-100 rounded-2xl"
            src="/cshours.png"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-200 rounded-2xl"
            src="/csmarket.png"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-[var(--color-poop)] h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Bananas</h1>
        <div className="flex gap-20">
          <Image
            className="w-60 h-100 rounded-2xl"
            src="/Banana.webp"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-100 h-100 rounded-2xl"
            src="/IMG_6545.png"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-black h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Family</h1>
        <div className="flex gap-20">
          <Image
            className="w-100 h-100 rounded-2xl"
            src="/fam1.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-200 h-100 rounded-2xl"
            src="/fam2.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-[var(--color-poop)] h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I Don't Like Marine Corps</h1>
        <div className="flex gap-20">
          <Image
            className="w-100 h-100 rounded-2xl"
            src="/marine1.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-60 h-100 rounded-2xl"
            src="/marine2.png"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-black h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">I &lt;3 Gym</h1>
        <div className="flex gap-20">
          <Image
            className="w-100 h-150 rounded-2xl"
            src="/gym1.jpg"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
          <Image
            className="w-100 h-150 rounded-4xl"
            src="/gym2.png"
            alt="Background"
            width={2476}
            height={3024}
            priority
          />
        </div>
      </div>
      <div className="flex flex-col items-center bg-[var(--color-poop)] h-screen w-screen gap-20">
        <h1 className="text-9xl pt-20 ">Thanks!</h1>
        <div className="flex gap-20">
          <video
            src="/idk.mov"
            controls
            autoPlay
            loop
            muted
            className="w-80 h-auto rounded-lg"
          />
        </div>
      </div>
    </>
  );
}
