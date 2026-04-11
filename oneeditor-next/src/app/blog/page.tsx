import blogs from "@/data/blogs.json"
import Image from "next/image"
import Link from "next/link"

export const metadata = {
  title: "Marketing & SEO Blogs | OneEditor",
  description:
    "Learn website development, video editing, SEO strategies, and social media marketing tips to grow your business."
}

export default function BlogPage() {
  return (
    <section style={{ padding: "140px 0" }}>
      <div className="container">

        {/* Page Heading */}
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <h1 style={{ fontSize: "3rem", marginBottom: 16 }}>
            Growth & Marketing Insights
          </h1>

          <p
            style={{
              color: "var(--muted)",
              maxWidth: 600,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Learn website creation, SEO, video editing strategies and social media
            marketing techniques used by fast growing brands.
          </p>
        </div>

        {/* Blog Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: 40,
          }}
        >
          {blogs.map((blog: any, i: number) => (
            <article
              key={i}
              style={{
                background: "var(--card)",
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid var(--border)",
                transition: "all 0.35s",
              }}
            >

              {/* Blog Image */}
              <Link href={`/blog/${blog.slug}`}>
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={600}
                  height={340}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                  }}
                />
              </Link>

              {/* Blog Content */}
              <div style={{ padding: "20px" }}>
                
                {/* Date */}
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--gold)",
                    marginBottom: 10,
                  }}
                >
                  {blog.date}
                </p>

                {/* Title */}
                <Link href={`/blog/${blog.slug}`}>
                  <h2
                    style={{
                      fontSize: "1.45rem",
                      lineHeight: 1.35,
                      marginBottom: 10,
                      color: "var(--white)",

                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {blog.title}
                  </h2>
                </Link>

                {/* Excerpt */}
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    marginBottom: 18,

                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {blog.excerpt}
                </p>

                {/* Read Button */}
                <Link
                  href={`/blog/${blog.slug}`}
                  style={{
                    fontSize: "0.85rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    fontWeight: 600,
                  }}
                >
                  Read Article →
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}