"use client"

import blogs from "@/data/blogs.json"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function BlogPost({ params }: { params: any }) {

  const router = useRouter()

  const blog = blogs.find((b: any) => b.slug === params.slug)

  if (!blog) return <div>Blog not found</div>

  return (
    <section style={{ padding: "140px 0" }}>

      <div className="container" style={{ maxWidth: 800 }}>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          style={{
            marginBottom: 30,
            background: "transparent",
            border: "1px solid var(--border)",
            padding: "8px 16px",
            borderRadius: 6,
            cursor: "pointer",
            color: "var(--muted)",
            fontSize: "0.85rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            transition: "all 0.3s"
          }}
          onMouseEnter={(e) => {
            const element = e.currentTarget as HTMLElement;
            element.style.color = "var(--gold)";
            element.style.border = "1px solid var(--gold)";
          }}
          onMouseLeave={(e) => {
            const element = e.currentTarget as HTMLElement;
            element.style.color = "var(--muted)";
            element.style.border = "1px solid var(--border)";
          }}
        >
          ← Back to Blogs
        </button>

        {/* Blog Title */}
        <h1 style={{ marginBottom: 10 }}>
          {blog.title}
        </h1>

        {/* Date */}
        <p style={{ color: "var(--gold)", marginBottom: 30 }}>
          {blog.date}
        </p>

        {/* Image */}
        <Image
          src={blog.image}
          alt={blog.title}
          width={800}
          height={400}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover",
            borderRadius: 10,
            marginBottom: 40
          }}
        />

        {/* Blog Content */}
        <p
          style={{
            color: "var(--muted)",
            lineHeight: 1.9,
            fontSize: "1rem"
          }}
        >
          {blog.content}
        </p>

      </div>
    </section>
  )
}
