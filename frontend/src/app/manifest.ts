import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Porsche Studio - Evolution',
        short_name: 'Porsche',
        description: 'The immersive automotive configuration and historical evolution experience.',
        start_url: '/',
        display: 'standalone',
        background_color: '#1a1714',
        theme_color: '#e01535',
        icons: [
            {
                src: '/images/logo.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/images/logo.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    }
}
