import type { APIRoute } from 'astro';
import { journalFeed } from '../../lib/rss';

export const GET: APIRoute = ({ site }) => journalFeed('es', site!);
