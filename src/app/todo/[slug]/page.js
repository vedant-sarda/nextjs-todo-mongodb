"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodoDetail({ params }) {
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch("/api/todos")
      .then(res => res.json())
      .then(data => {
        const found = data.find(t => t.slug === params.slug);
        setTask(found);
      });
  }, [params.slug]);

  if (!task) return <p>Loading...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>{task.title}</h1>
      <p>Slug: {task.slug}</p>
      <Link href="/">⬅ Back</Link>
    </div>
  );
}
