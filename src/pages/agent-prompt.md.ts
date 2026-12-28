import type { APIRoute } from 'astro';
import { agentTutorPrompt } from '../data/agentPrompt';

export const GET: APIRoute = () => {
  return new Response(agentTutorPrompt, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
