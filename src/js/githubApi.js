export const getGitHubUser = async (username) => {
    const BASE_URL = "https://api.github.com/users/";
    const response = await fetch(`${BASE_URL}${encodeURIComponent(username)}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`GitHub API retornou o status ${response.status}.`);
    }

    return response.json();
};
