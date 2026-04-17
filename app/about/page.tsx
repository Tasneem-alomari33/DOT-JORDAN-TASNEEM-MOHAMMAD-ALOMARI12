import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>My Next.js Project 🚀</h1>

      <ul>
        <li><Link href="/login">Login</Link></li>
        <li><Link href="/register">Register</Link></li>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/dashboard/settings">Settings</Link></li>
        <li><Link href="/blog/1">Blog 1</Link></li>
      </ul>
    </div>
  );
}