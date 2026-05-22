import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

let echoInstance: Echo<any> | null = null;

/**
 * Returns a lazily-created, singleton Echo instance.
 * Safe to call from useEffect — always runs client-side only.
 */
export function getEcho(): Echo<any> | null {
    if (typeof window === 'undefined') return null;

    if (!echoInstance) {
        (window as any).Pusher = Pusher;

        echoInstance = new Echo({
            broadcaster: 'reverb',
            key: process.env.NEXT_PUBLIC_REVERB_APP_KEY,
            wsHost: process.env.NEXT_PUBLIC_REVERB_HOST ?? 'localhost',
            wsPort: process.env.NEXT_PUBLIC_REVERB_PORT
                ? parseInt(process.env.NEXT_PUBLIC_REVERB_PORT, 10)
                : 8080,
            wssPort: process.env.NEXT_PUBLIC_REVERB_PORT
                ? parseInt(process.env.NEXT_PUBLIC_REVERB_PORT, 10)
                : 8080,
            forceTLS: (process.env.NEXT_PUBLIC_REVERB_SCHEME ?? 'http') === 'https',
            enabledTransports: ['ws', 'wss'],
        });
    }

    return echoInstance;
}
