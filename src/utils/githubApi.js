export async function fetchGitHubUserData(username) {
  if (!username || username.trim() === '') {
    return { error: 'Please enter a valid GitHub username.' };
  }

  const cleanUser = username.trim().replace('@', '');

  try {
    const userRes = await fetch(`https://api.github.com/users/${cleanUser}`);
    if (!userRes.ok) {
      if (userRes.status === 404) {
        return { error: `GitHub user "${cleanUser}" was not found.` };
      }
      return { error: 'Unable to connect to GitHub API right now.' };
    }

    const userData = await userRes.json();

    // Fetch public repos
    const repoRes = await fetch(`https://api.github.com/users/${cleanUser}/repos?sort=updated&per_page=30`);
    let repos = [];
    if (repoRes.ok) {
      repos = await repoRes.json();
    }

    // Process languages and stars
    const languageCounts = {};
    let totalStars = 0;
    const repoList = [];

    repos.forEach(repo => {
      if (!repo.fork) {
        totalStars += repo.stargazers_count || 0;
        if (repo.language) {
          languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
        }
        repoList.push({
          id: repo.id,
          name: repo.name,
          language: repo.language || 'Documentation/Other',
          stars: repo.stargazers_count || 0,
          url: repo.html_url,
          updatedAt: new Date(repo.updated_at).toLocaleDateString()
        });
      }
    });

    // Top languages array
    const sortedLanguages = Object.entries(languageCounts)
      .map(([lang, count]) => ({ language: lang, count }))
      .sort((a, b) => b.count - a.count);

    return {
      success: true,
      username: userData.login,
      name: userData.name || userData.login,
      avatarUrl: userData.avatar_url,
      bio: userData.bio || 'Public Developer Profile',
      publicRepos: userData.public_repos,
      totalStars,
      topLanguages: sortedLanguages,
      repos: repoList.slice(0, 5),
      verified: true
    };
  } catch (err) {
    console.error('GitHub API Fetch Error:', err);
    return { error: 'Network error while reaching GitHub API.' };
  }
}
