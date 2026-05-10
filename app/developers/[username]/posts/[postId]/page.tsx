export default async function DeveloperPostPage({
  params,
}: {
  params: Promise<{ username: string; postId: string }>;
}) {
  const { username, postId } = await params;

  return (
    <div>
      <h1>Developer Post</h1>

      <p>Developer Username: {username}</p>

      <p>Post ID: {postId}</p>

      <p>This is a sample post written by this developer.</p>
    </div>
  );
}