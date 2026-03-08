"use client";

import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../lib/firebase";
import Link from "next/link";

export default function Home() {

  const login = async () => {
    try {
      await signInWithPopup(auth, provider);
      alert("Login successful");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Realtime Spreadsheet</h1>

      <button onClick={login}>
        Sign in with Google
      </button>

      <br /><br />

      <Link href="/sheet/demo">
        <button>Open Spreadsheet</button>
      </Link>
    </div>
  );
}