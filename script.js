const key = "6e0c9edf";
let search = document.getElementById("search");
let searchbtn = document.getElementById("searchbtn");
let results = document.getElementById("results");
let loader = document.getElementById("loader");

// Ajout de "async" ici pour pouvoir utiliser "await" à l'intérieur
let getmovie = async () => {
    let url = `https://www.omdbapi.com/?t=${search.value}&apikey=${key}`;

    if (search.value.length == 0) {
        results.innerHTML = `<h3 class="msg">S'il vous plaît entrez le nom d'un film</h3>`;
    } 
    results.innerHTML = "";
    loader.style.display = "block";

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.Response == "True") {
            // Fonction de traduction interne
            const translate = async (text) => {
                if(!text || text === "N/A") return text;
                let res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fr`);
                let json = await res.json();
                return json.responseData.translatedText;
            };

            // On attend les traductions
            let genreFr = await translate(data.Genre);
            let plotFr = await translate(data.Plot);
            let typeFr = data.Type === "movie" ? "Film" : (data.Type === "series" ? "Série" : data.Type);
            loader.style.display = "none";
            results.innerHTML = `
                <div class="movie">
                    <div class="movie-info">
                        <h1>${data.Title}</h1>
                        <ul>
                            <li class="flexcol">
                                <img src="assets/star-icon.png">
                                <span>${data.imdbRating}</span>
                            </li>
                            <li class="flex">
                                <h2>Durée</h2>
                                <span>${data.Runtime}</span>
                            </li>
                            <li class="flexd">
                                <span class="border">${data.Rated}</span>   
                                <span class="border">${data.Year}</span> 
                                <span class="border">${typeFr}</span>
                            </li>
                            <li class="flex">
                                <h2>Genre</h2>
                                <span>${genreFr}</span>
                            </li>
                            <li class="flex">
                                <h2>Acteurs</h2> 
                                <span>${data.Actors}</span>
                            </li>
                            <li class="flex">
                                <h2>Synopsis</h2>
                                <span>${plotFr}</span>
                            </li>
                        </ul>
                    </div>
                    <img src="${data.Poster}" alt="${data.Title}">
                </div>`;
        } else {
            loader.style.display = "none";
            results.innerHTML = `<h3 class="msg">Film non trouvé</h3>`;
        }
    } catch (error) {
        loader.style.display = "none";
        results.innerHTML = `<h3 class="msg">Erreur de connexion</h3>`;
    }
 
};

searchbtn.addEventListener("click", getmovie);
window.addEventListener("load", getmovie);
search.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getmovie();
    }
});