import { Redis } from '@upstash/redis';

let client: Redis | null = null;

function getRedisClient(): Redis {
    client ??= new Redis({
        url: process.env.KV_REST_API_URL ?? '',
        token: process.env.KV_REST_API_TOKEN ?? '',
    });
    return client;
}

export { getRedisClient };
