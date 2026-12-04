import { userStars } from '$lib/server/stars.js';

export async function load({ fetch }) {
  return { githubStars: await userStars(fetch) };
}
