import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col justify-center pt-32">
      <span className="label">404</span>
      <h1 className="display mt-6 text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-none tracking-[-0.04em]">
        This page <em className="text-accent">doesn&apos;t exist.</em>
      </h1>
      <Link href="/" className="btn btn-fill mt-10 w-fit">Back home ↗</Link>
    </section>
  );
}
