import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', padding: '120px 20px' }}>
      <div className="container">
        <span className="section-label">404</span>
        <h1>Page Not Found</h1>
        <p style={{ marginTop: '12px', marginBottom: '24px' }}>
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="btn btn-primary">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}
