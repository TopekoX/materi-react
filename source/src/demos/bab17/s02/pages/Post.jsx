import { useLoaderData } from '../../../rr';

import PostItem from '../components/PostItem';

function PostPage() {
  const post = useLoaderData();

  return <PostItem post={post} />;
}

export default PostPage;

export function loader({ params }) {
  const postId = params.id;
  return fetch('http://localhost:3002/posts/' + postId);
}
