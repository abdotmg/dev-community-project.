import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">DevConnect</div>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/communities">Communities</Link>
        <Link href="/topics">Topics</Link>
        <Link href="/developers">Developers</Link>
      </div>
    </nav>
  );
}