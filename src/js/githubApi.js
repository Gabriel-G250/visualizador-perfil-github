const BASE_URL = "https://api.github.com/users/";

export const getGitHubUser = async (username) => {
    const response = await fetch(`${BASE_URL}${encodeURIComponent(username)}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`GitHub API retornou o status ${response.status}.`);
    }

    return await response.json();
};

export const fetchGithubUserRepos = async (username) => {
    const response = await fetch(`${BASE_URL}${username}/repos?per_page=10&sort=created`)

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`GitHub API retornou o status ${response.status}.`);
    }

    return await response.json();
};