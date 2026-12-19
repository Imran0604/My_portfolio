import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <p className="eyebrow">404</p>
      <h1 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-[60ch] text-muted">The link may be out of date. Everything is reachable from the homepage.</p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/">Go to homepage</Link>
        <Link className="btn" href="/projects/">View projects</Link>
      </p>
    </div>
  );
}
