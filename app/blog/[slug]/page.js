import { readFile } from "fs/promises";
import path from "path";
import BlogDetailClient from "@/components/blog/BlogDetailClient";


const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";


const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const loadApiBlogParams = async () => {
  try {
    const resp = await fetch(`${API}/api/blog?limit=1000`, {
      cache: "force-cache",
    });
    if (!resp.ok) return [];

    const data = await resp.json();
    const blogs = data.blogs || data.data || [];

    return blogs
      .map((blog) => ({ slug: blog.slug || slugify(blog.title) }))
      .filter((item) => item.slug);
  } catch (error) {
    console.warn("Falling back to local blog list for static params", error);
    return [];
  }
};

const loadLocalBlogParams = async () => {
  try {
    const jsonPath = path.join(
      process.cwd(),
      "public",
      "extended_blogPosts.json",
    );
    const raw = await readFile(jsonPath, "utf8");
    const posts = JSON.parse(raw);

    return posts
      .map((post) => ({ slug: post.slug || slugify(post.title) }))
      .filter((item) => item.slug);
  } catch (error) {
    console.warn("Failed to load local blog list for static params", error);
    return [];
  }
};

export async function generateStaticParams() {
  const [fromApi, fromLocal] = await Promise.all([
    loadApiBlogParams(),
    loadLocalBlogParams(),
  ]);

  const seen = new Set();
  const params = [];
  for (const item of [...fromApi, ...fromLocal]) {
    if (item.slug && !seen.has(item.slug)) {
      seen.add(item.slug);
      params.push(item);
    }
  }

  return params.length > 0 ? params : [{ slug: "a2it-insights" }];
}

const titleFromSlug = (slug) =>
  String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const title = titleFromSlug(slug) || "Blog";

  return {
    title: `${title} | A2IT`,
    description: `Read ${title} from the A2IT blog.`,
    openGraph: {
      title: `${title} | A2IT`,
      description: `Read ${title} from the A2IT blog.`,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  return (
    <>
      <BlogDetailClient slug={slug} />
    </>
  );
}
