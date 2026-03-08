"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Presence() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "presence"),
      (snapshot) => {
        setUsers(
          snapshot.docs.map((doc) => doc.data())
        );
      }
    );

    return () => unsub();
  }, []);

  return (
    <div>
      <h4>Active Users</h4>

      {users.map((u, i) => (
        <div key={i}>
          🟢 {u.name}
        </div>
      ))}
    </div>
  );
}