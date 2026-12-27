import { GITHUB_PERSONAL_ACCESS_TOKEN } from 'astro:env/server';
import { selectedRepos } from '@/data/selected-repos';
import type { Repo } from '@/types/repo.types';

function githubHeaders(): HeadersInit {
  const token = GITHUB_PERSONAL_ACCESS_TOKEN;

  return {
    Accept: 'application/vnd.github+json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function getSelectedRepos(): Promise<Repo[]> {
  const sortedRepos = Object.entries(selectedRepos).sort(([, a], [, b]) => {
    if (a.isOnGoing !== b.isOnGoing) {
      return a.isOnGoing ? -1 : 1;
    }
    return b.date.started.localeCompare(a.date.started);
  });

  const results = await Promise.allSettled(
    sortedRepos.map(async ([repoId, project]) => {
      const response = await fetch(
        `https://api.github.com/repositories/${repoId}`,
        { headers: githubHeaders() },
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Repo ${repoId} gagal (${response.status}): ${text}`);
      }

      const repo = await response.json();
      return { ...repo, ...project } as Repo;
    }),
  );

  return results
    .filter((r): r is PromiseFulfilledResult<Repo> => {
      if (r.status === 'rejected') console.error(r.reason);
      return r.status === 'fulfilled';
    })
    .map((r) => r.value);
}

export async function getAllRepos(): Promise<Repo[]> {
  const response = await fetch(
    'https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator&page=1',
    {
      headers: githubHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error('Gagal mengambil repositories');
  }

  return response.json();
}
