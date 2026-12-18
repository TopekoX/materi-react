export default async function BlogPostPage({ params }) {
  // Next.js 15+: params adalah Promise (di video, Next 14: params.slug langsung)
  const { slug } = await params;
  return (
    <main>
      <h1>Blog Post</h1>
      <p>{slug}</p>
    </main>
  );
}
