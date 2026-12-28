import { packages } from "./data/packages.js";

export default function sitemap() {
    const baseUrl = "https://rideatvbali.com";
    const lastModified = new Date();

    const staticPages = [
        {
            url: baseUrl,
            lastModified,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${baseUrl}/packages`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms-and-conditions`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/refund-policy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.4,
        },
    ];

    const packagePages = packages.map((pkg) => ({
        url: `${baseUrl}/packages/${pkg.slug}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.85,
    }));

    return [...staticPages, ...packagePages];
}
