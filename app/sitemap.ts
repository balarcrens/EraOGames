import { MetadataRoute } from "next";
import { games, categories } from "@/data/games";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://eraogames.vercel.app";

  // Core static routes
  const routes = [
    "",
    "/games",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/dmca",
    "/disclaimer",
    "/editorial-policy",
    "/how-we-review-games",
    "/content-policy",
    "/faq",
    "/support",
    "/blog",
    "/category/all",
  ].map((route) => ({
    url: route ? `${baseUrl}${route}` : `${baseUrl}/`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Game category landing pages
  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.name.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Blog posts
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Include every game page; the current catalogue remains below the sitemap URL limit.
  const gameRoutes = games.map((game) => ({
    url: `${baseUrl}/game/${game.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...routes, ...categoryRoutes, ...blogRoutes, ...gameRoutes];
}
