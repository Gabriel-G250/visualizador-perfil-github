import { getGitHubUser, fetchGithubUserRepos } from "./githubApi.js";
import { renderProfile, showLoading } from "./profileView.js";

const inputSearch = document.getElementById("input-search");
const btnSearch = document.getElementById("btn-search");
const profileResults = document.getElementById("profile-results");

const MINIMUM_LOADING_TIME = 1000;

const waitForMinimumLoadingTime = async (startedAt) => {
    const remainingTime = MINIMUM_LOADING_TIME - (Date.now() - startedAt);

    if (remainingTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingTime));
    }
};

const searchProfile = async () => {
    const userName = inputSearch.value.trim();

    if (!userName) {
        alert("Por favor, digite o nome de usuário do GitHub.");
        return;
    }

    const loadingStartedAt = Date.now();
    showLoading(profileResults);

    try {
        const userData = await getGitHubUser(userName);
        const userRepos = await fetchGithubUserRepos(userName);
        await waitForMinimumLoadingTime(loadingStartedAt);

        if (!userData) {
            profileResults.innerHTML = "";
            alert("Usuário não encontrado.");
            return;
        }

        renderProfile(profileResults, userData, userRepos);
    } catch (error) {
        await waitForMinimumLoadingTime(loadingStartedAt);
        profileResults.innerHTML = "";
        console.error("Erro ao buscar o perfil do usuário:", error);
        alert("Erro ao buscar o perfil do usuário. Por favor, tente novamente mais tarde.");
    }
};

btnSearch.addEventListener("click", searchProfile);

inputSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchProfile();
    }
});
