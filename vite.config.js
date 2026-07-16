import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["icon.svg", "apple-touch-icon.svg", "maskable-icon.svg"],
            manifest: {
                name: "HabitForge",
                short_name: "HabitForge",
                description: "Offline-first habit tracker for Telegram Mini App and PWA.",
                theme_color: "#f97316",
                background_color: "#0b1220",
                display: "standalone",
                start_url: "/",
                orientation: "portrait-primary",
                icons: [
                    {
                        src: "/icon.svg",
                        sizes: "512x512",
                        type: "image/svg+xml",
                        purpose: "any"
                    },
                    {
                        src: "/maskable-icon.svg",
                        sizes: "512x512",
                        type: "image/svg+xml",
                        purpose: "maskable"
                    }
                ]
            },
            workbox: {
                globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
                runtimeCaching: [
                    {
                        urlPattern: function (_a) {
                            var request = _a.request;
                            return request.destination === "document";
                        },
                        handler: "NetworkFirst",
                        options: {
                            cacheName: "pages"
                        }
                    },
                    {
                        urlPattern: function (_a) {
                            var request = _a.request;
                            return ["style", "script", "worker", "font"].includes(request.destination);
                        },
                        handler: "StaleWhileRevalidate",
                        options: {
                            cacheName: "assets"
                        }
                    }
                ]
            }
        })
    ],
    server: {
        host: true
    }
});
