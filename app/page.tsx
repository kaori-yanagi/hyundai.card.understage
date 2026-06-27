import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">

      {/* YouTube */}
      <div className="mx-auto w-full max-w-5xl px-4 py-10">

        <div className="aspect-video overflow-hidden rounded-xl shadow-xl">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/ypMUBLVzImQ?start=25"
            title="LØREN"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <h1 className="mt-8 text-center text-4xl font-bold text-white md:text-5xl">
          LØREN LIVE
        </h1>

      </div>

      {/* VENUE */}
      <section className="mx-auto max-w-6xl px-4 py-16">

        <h2 className="mb-8 text-center text-3xl font-bold tracking-widest text-white">
          VENUE
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          <Image src="/images/venue/venue01.jpg" alt="Venue 1" width={800} height={500} className="h-72 w-full rounded-xl object-cover" />

          <Image src="/images/venue/venue02.jpg" alt="Venue 2" width={800} height={500} className="h-72 w-full rounded-xl object-cover" />

          <Image src="/images/venue/venue03.jpg" alt="Venue 3" width={800} height={500} className="h-72 w-full rounded-xl object-cover" />

        </div>

      </section>

    </main>
  );
}