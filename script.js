const submitBtn = document.getElementById("submit");
async function fetchMovieData() {
    const movieContainer = document.getElementById("movieContainer");
    const searchInput = document.getElementById("search").value;
    const reviewContainer = document.getElementById("reviewContainer");
    movieContainer.style.display = "flex";
    reviewContainer.style.display = "flex"
    //if empty string then display message
    if (searchInput =="") {
        movieContainer.innerHTML = `
        <h2>Please Enter a Movie Title<h2>`;
        return;
    }

    //grabbing data
    const url = `https://www.omdbapi.com/?t=${searchInput}&apikey=a87b94a`;
    const response = await fetch(url);
    if(!response.ok) {
        throw new Error("Error obtaining data");
    }
    const data = await response.json();

    if (data.Response === "False") {
        movieContainer.innerHTML = `
        <h2>Cannot Find the Movie</h2>`
        return;
    }

   function movieText() { 
    movieContainer.innerHTML = `
    <img id="movie-imd" src="${data.Poster}" width="200">
    
    <div class="text-box">
    <h2>${data.Title} (${data.Genre})</h2>
    <hr>
    <p>${data.Plot}</p>
    <h3>Creators</h3>
    <p>${data.Writer}</p>
    <h3>Actors</h3>
    <p>${data.Actors}
    <h3>Facts</h3>
    <p>${data.Awards}</p>`
   }

   function reviewText() {let ratingsHTML = "";
   for (let review of data.Ratings) {
       ratingsHTML += `
       <p>${review.Source}: ${review.Value}</p>`
    }
    reviewContainer.innerHTML = `
    <div class="text-box">
    <h3>Reviews</h3>
    ${ratingsHTML}
    </div>`
}
    


    movieText();
    reviewText();
}

submitBtn.addEventListener("click", async() => {
    fetchMovieData();
}) 
