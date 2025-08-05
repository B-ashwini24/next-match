'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";

import { FaRegSmile } from "react-icons/fa";

export default function Home() {
  const router = useRouter();
  return (
    <div>
      <h1 className="text-3xl">Hello App!</h1>
      <button
        onClick={() => router.push('/members')}
        style={{ color: 'red', border: '1px solid black', padding: '0.5rem 1rem' }}
      >
        Click me
      </button>
    </div>
  );
}
