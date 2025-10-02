"use client";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🍽 Gourmet Delight</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/menu" className="hover:underline">Menu</Link>
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
