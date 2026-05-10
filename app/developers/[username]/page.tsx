import Link from "next/link";
import { developers } from "@/data/developers";

export default async function DeveloperProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const developer = developers.find(
    (item) => item.username.toLowerCase() === username.toLowerCase()
  );

  const postId =
    username === "abed"
      ? "1"
      : username === "sara"
      ? "2"
      : "3";

  return (
    <div className="page-container">
      <div className="profile-box">
        <h1>{developer ? developer.name : username}</h1>

        <p>
          <strong>Username:</strong> {username}
        </p>

        <p>
          <strong>Role:</strong> {developer ? developer.role : "Developer"}
        </p>

        <p>
          This developer is passionate about programming, modern technologies,
          and building creative applications.
        </p>

        <Link href={`/developers/${username}/posts/${postId}`}>
          <button>View Latest Post</button>
        </Link>

        <br />
        <br />

        <Link href="/developers">
          <button className="secondary-btn">Back to Developers</button>
        </Link>
      </div>
    </div>
  );
}