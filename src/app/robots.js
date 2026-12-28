export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/booking", "/booking/"],
            },
        ],
        sitemap: "https://rideatvbali.com/sitemap.xml",
    };
}
