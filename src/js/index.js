const inputSearch = document.getElementById("input-search");
const btnSearch = document.getElementById("btn-search");
const profileResults = document.getElementById("profile-results")

const BASE_URL = "https://api.github.com/users/";
const MINIMUM_LOADING_TIME = 1000;

const waitForMinimumLoadingTime = async (startedAt) => {
    const remainingTime = MINIMUM_LOADING_TIME - (Date.now() - startedAt);

    if (remainingTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingTime));
    }
};

btnSearch.addEventListener("click", async () => {
    const searchValue = inputSearch.value.trim();

    if (searchValue) {
       const loadingStartedAt = Date.now();
       profileResults.innerHTML = `
            <div class="profile-card loading" role="status" aria-live="polite">
                <span class="loading-spinner" aria-hidden="true"></span>
                <span>Carregando perfil...</span>
            </div>
        `;

       try {
        const response = await fetch(`${BASE_URL}${searchValue}`);

        if (!response.ok) {
            await waitForMinimumLoadingTime(loadingStartedAt);
            profileResults.innerHTML = "";
            alert("Usuário não encontrado.");
            return;
        }
        const userData = await response.json();
        await waitForMinimumLoadingTime(loadingStartedAt);
        console.log(userData);

        profileResults.innerHTML = `
            <div class="profile-card">
                <img src="${userData.avatar_url}" alt="Avatar de ${userData.name}" class="profile-avatar">
                <div>
                    <h2>${userData.name}</h2>
                    <p>${userData.bio || "Não possui Bio cadastrada."}</p>
                </div>
            </div>

            <div class="profile-counter">
                <div class="followers card-counter">
                    <h4>👥Seguidores</h4>
                    <span>${userData.followers}</span>
                </div>
                <div class="following card-counter">
                    <h4>👥Seguindo</h4>
                    <span>${userData.following}</span>
                </div>
            </div>
        `
        
    } catch (error) {
        await waitForMinimumLoadingTime(loadingStartedAt);
        profileResults.innerHTML = "";
        console.error("Erro ao buscar o perfil do usuario:", error);
        alert("Erro ao buscar o perfil do usuário. Por favor, tente novamente mais tarde.");
    } 
    } else {
        alert("Por favor, digite o nome de usuário do GitHub.");
    }

});

inputSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        btnSearch.click();
    }
});