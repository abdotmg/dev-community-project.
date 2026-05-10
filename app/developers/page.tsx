import Link from "next/link";

export default function DevelopersPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Top Developers</h1>

      <p className="page-description">
        Meet talented developers from different programming fields and explore
        their profiles, skills, and projects.
      </p>

      <div className="developer-grid">
        <div className="developer-card">
          <h2>Abed Osman</h2>

          <p>
            Frontend developer passionate about React, Next.js, and modern UI
            design.
          </p>

          <Link href="/developers/abed">
            <button>View Profile</button>
          </Link>
        </div>

        <div className="developer-card">
          <h2>Sara Khaled</h2>

          <p>
            UI UX designer focused on clean interfaces and user-friendly
            experiences.
          </p>

          <Link href="/developers/sara">
            <button>View Profile</button>
          </Link>
        </div>

        <div className="developer-card">
          <h2>Omar Hassan</h2>

          <p>
            Backend developer interested in APIs, databases, and server-side
            technologies.
          </p>

          <Link href="/developers/omar">
            <button>View Profile</button>
          </Link>
        </div>
      </div>

      <br />
      <br />

      <div className="developer-grid">
        <div className="developer-card">
          <h2>Top Rated Developers</h2>

          <p>
            Explore the highest-rated developers on the platform with amazing
            community contributions.
          </p>

          <Link href="/developers/top-rated">
            <button>Explore</button>
          </Link>
        </div>

        <div className="developer-card">
          <h2>New Members</h2>

          <p>
            Discover developers who recently joined the community platform.
          </p>

          <Link href="/developers/new-members">
            <button>Explore</button>
          </Link>
        </div>
      </div>
    </div>
  );
}