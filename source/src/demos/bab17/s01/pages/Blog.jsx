import { useLoaderData } from '../../../rr';

import PostList from '../components/PostList';

function BlogPage() {
  const posts = useLoaderData();
  return <PostList posts={posts} />;
}

export default BlogPage;

export function loader() {
  return fetch('http://localhost:3002/posts');
}
