"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { evaluateFormula } from "../lib/formula";

const rows = 20;
const cols = 10;

export default function Spreadsheet() {
  const [cells, setCells] = useState<any>({});
  const [saving, setSaving] = useState(false);

  const docRef = doc(db, "sheets", "demo");

  useEffect(() => {
    const unsub = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setCells(snapshot.data().cells || {});
      }
    });

    return () => unsub();
  }, []);

  const updateCell = async (id: string, value: string) => {
    setSaving(true);

    await updateDoc(docRef, {
      [`cells.${id}`]: value,
    });

    setSaving(false);
  };

  const getCellValue = (id: string) => {
    const value = cells[id];

    if (value?.startsWith("=")) {
      return evaluateFormula(value, cells);
    }

    return value || "";
  };

  const getColumnLetter = (i: number) =>
    String.fromCharCode(65 + i);

  return (
    <div>
      <p>{saving ? "Saving..." : "Saved ✓"}</p>

      <table border={1}>
        <thead>
          <tr>
            <th></th>
            {Array.from({ length: cols }).map((_, c) => (
              <th key={c}>{getColumnLetter(c)}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              <td>{r + 1}</td>

              {Array.from({ length: cols }).map((_, c) => {
                const id = `${getColumnLetter(c)}${r + 1}`;

                return (
                  <td key={id}>
                    <input
                      value={getCellValue(id)}
                      onChange={(e) =>
                        updateCell(id, e.target.value)
                      }
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}