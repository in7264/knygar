/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Header() {
  return (
    <header className="h-2xl px-md flex justify-between bg-background border-b border-b-border">
      <Link href="/" className="h-full">
        <img className="h-full" src="/logo.webp" alt="Logo" />
      </Link>
      <nav className="h-full flex gap-lg items-center">
        <Link href="/">Home</Link>
        <Link href="/books">Books</Link>
        <Link href="/profile">Profile</Link>
      </nav>
    </header>
  );
}
