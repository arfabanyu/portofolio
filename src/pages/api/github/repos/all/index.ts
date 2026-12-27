export async function GET() {
  const token = import.meta.env.GITHUB_PERSONAL_ACCESS_TOKEN;

  try {
    const repositories = [];

    for (let page = 1; ; page++) {
      const headers: HeadersInit = {
        Accept: 'application/vnd.github+json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };

      const response = await fetch(
        `https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator&page=${page}`,
        { headers },
      );

      if (!response.ok) {
        throw new Error(`Gagal mengambil repository: ${response.status}`);
      }

      const pageRepositories = await response.json();
      repositories.push(...pageRepositories);

      if (pageRepositories.length < 100) break;
    }

    return Response.json(
      repositories.map(
        (repository: { id: number; name: string; private: boolean }) => ({
          id: repository.id,
          name: repository.name,
          private: repository.private,
        }),
      ),
    );
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : 'Gagal mengambil project',
      },
      { status: 502 },
    );
  }
}
