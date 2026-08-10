if (localStorage.getItem("loggedIn") !== "true") {
//    window.location.href = "login.html"; //This checks if the user is not logged in by checking the value of "loggedIn" in localStorage. If it is not set to "true", it redirects the user to the login.html page, preventing them from accessing the index.html or dashboard page without logging in.
//
}



console.log("Movie.js file is connected properly.");
//- A message to confirm that the JavaScript file is linked correctly.

const searchBtn = document.getElementById('searchBtn');
//- Brings in the search button element from HTML

const movieContainer = document.getElementById('moviesContainer');
//- Brings in the movie container element from HTML

const searchInput = document.getElementById('searchInput');
//- Brings in the search input element from HTML

const loader = document.getElementById('loader');
//- Brings in the loader element from HTML

const movieModal = document.getElementById('movieModal'); //- Brings in the movie modal element from HTML

const modalBody = document.getElementById('modalBody');//- Brings in the modal body element from HTML

const closeModal= document.getElementById('closeModal');//- Brings in the close modal button element from HTML

const loadMoreBtn = document.getElementById('loadMoreBtn'); //- Brings in the load more button element from HTML

let page = 1; //- This variable will be used to keep track of the current page of results when fetching movies from the API.

let currentSearchTerm = ""; //- This variable will store the current search term entered by the user, allowing it to be used for fetching movies and loading more results when the "Load More" button is clicked. The current search term is blanlk initially and will be updated when the user performs a search.









// This listens for a click event on the search button to fetch and display movies based on the search term entered by the user.

searchBtn.addEventListener("click" , () => {
   

  const searchTerm = searchInput.value;
    //- When the search button is clicked, this variable stores the value entered in the search input box, which will be used as the search term for fetching movies from the API.

    if (searchTerm.trim()==="") {
        alert("Please enter a movie name.");
        return;
    } 
    // When the search button is clicked, this checks if the search term is empty or only contains whitespace. If it is, an alert is shown to the user prompting them to enter a movie name, and the function exits without making an API call.

    page = 1; 
    //- This resets the page number to 1 whenever a new search is initiated, ensuring that the results start from the first page.

    currentSearchTerm = searchTerm; 
    //- When the search button is clicked, this line updates the currentSearchTerm variable with the new search term entered by the user, allowing it to be used for fetching movies and loading more results when the "Load More" button is clicked.

    movieContainer.innerHTML = ""; 
    //-When the search button is clicked, this line clears the existing content in the movie container element on the webpage, ensuring that only the new search results will be displayed after fetching movies from the API.

    fetchMovies(searchTerm);
    //- When the search button is clicked, this line calls the function to fetch movies based on the search term entered by the user, initiating the process of retrieving movie data from the API and displaying it on the webpage.
});









searchInput.addEventListener("keydown", (event) => {
        //- When a key is pressed while the search input box is focused, this event listener checks for the "Enter" key to trigger the search functionality without needing to click the search button.

    if (event.key === "Enter") {
        //- When the "Enter" key is pressed while the search input box is focused, this condition checks for that specific key press to execute the search functionality.
        
        const searchTerm = searchInput.value;
        //- When the "Enter" key is pressed, the searched input value is stored in the variable 'searchTerm', which will be used as the search term for fetching movies from the API. 

        if (searchTerm.trim() === "") {
            alert("Please enter a movie name.");
            return;
        //- When the "Enter" key is pressed, this checks if the search term is empty or only contains whitespace. If it is, an alert is shown to the user prompting them to enter a movie name, and the function exits without making an API call.
        }

        page = 1;
        //- This resets the page number to 1 whenever a new search is initiated, ensuring that the results start from the first page.

        currentSearchTerm = searchTerm;
        //- When the "Enter" key is pressed, this line updates the currentSearchTerm variable with the new search term entered by the user, allowing it to be used for fetching movies and loading more results when the "Load More" button is clicked.

        fetchMovies(searchTerm);
        //- When the "Enter" key is pressed, this line calls the function to fetch movies based on the search term entered by the user, initiating the process of retrieving movie data from the API and displaying it on the webpage.
    }
});








//Below is a function that gets movies from the internet based on a searched word and page number.”

async function fetchMovies(searchTerm) {
//- This function is defined as asynchronous (async) because it will be making asynchronous API calls to fetch movie data based on the search term and page number.

    loader.classList.remove('hidden');
    //- When the fetchMovies function is called, this line shows the (loader) element on the webpage by removing the 'hidden' class from the CSS file, indicating to the user that a search is in progress and movie data is being fetched from the API.

    const res = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&page=${page}&apikey=thewdb`);
    //-When the fetchMovies function is called, this line makes an asynchronous API call to the OMDB API using the fetch function, passing the search term and API key as parameters to retrieve movie data based on the search term. The response from the API is stored in the variable 'res'.

     const data = await res.json();
    //- This waits for the response from the API to be converted to JSON format and stores the resulting data in the variable 'data' for further processing.

    loader.classList.add('hidden');
    //- This hides the loader element on the webpage by adding the 'hidden' class from the CSS file, indicating to the user that the search is complete and the movie data has been fetched from the API.

    if (data.Response === "False") {
        movieContainer.innerHTML = "<p>No movies found. Please try a different name.</p>";
        return;
    }  //- This checks if the API response indicates that no movies were found (Response is "False"). If so, it updates the movie container element on the webpage to display a message indicating that no movies were found and prompts the user to try a different name, then exits the function without attempting to display any movies.

    displayMovies(data.Search);
    //- This calls the function to display movies on the webpage, passing the array of movies (data.Search) retrieved from the API as an argument to be processed and displayed in the movie container element.

    if(data.totalResults > page * 10) {
        loadMoreBtn.classList.remove('hidden');
    } // This checks if the total number of results returned by the API is greater than the number of results currently displayed (page * 10). If it is, it shows the "Load More" button by removing the 'hidden' class from the CSS file, allowing the user to load more movies if there are additional results available.

}







//Below is a function that gets detailed information about a specific movie based on its IMDB ID.

async function getMovieDetails(imbID) {
    const res = await fetch(`https://www.omdbapi.com/?i=${imbID}&apikey=thewdb`);
    //-When the getMovieDetails function is called, this line makes an asynchronous API call to the OMDB API using the fetch function, passing the IMDB ID and API key as parameters to retrieve detailed information about a specific movie. The response from the API is stored in the variable 'res'.

    const movie = await res.json();
    //- When the getMovieDetails function is called, this line waits for the response from the API to be converted to JSON format and stores the resulting movie data in the variable 'movie' for further processing.


modalBody.innerHTML = `

    <div class="modal-grid">

    <div>

    <img
    src="${movie.Poster}"
    alt="${movie.Title}"
    class="modalPoster">

    </div>

    <div class="modalInfo">

    <h2>${movie.Title}</h2>

    <p class="rating">

    ⭐ IMDb Rating:
    <strong>${movie.imdbRating}</strong>

    </p>

    <p>

    🎭 <strong>Genre</strong><br>

    ${movie.Genre}

    </p>

    <p>

    🎬 <strong>Director</strong><br>

    ${movie.Director}

    </p>

    <p>

    👥 <strong>Actors</strong><br>

    ${movie.Actors}

    </p>

    <p>

    ⏱ <strong>Runtime</strong><br>

    ${movie.Runtime}

    </p>

    <p>

    📅 <strong>Released</strong><br>

    ${movie.Released}

    </p>

    <p>

    ${movie.Plot}

    </p>

    <div class="modalButtons">

    <button class="favoriteBtn">

    ❤️ Favorite

    </button>

    <button class="trailerBtn"
            data-trailer="${movie.Title}">

    ▶ Trailer

    </button>

    

    </div>

    </div>

    </div>

`;

    movieModal.classList.add('show'); 
    //In short, this line shows the modal element on the webpage by removing the 'hidden' class from the CSS file, allowing the user to view detailed information about a specific movie in a pop-up modal window after clicking on the movie card.
    
    const trailerBtn = modalBody.querySelector('.trailerBtn');
    //- This line selects the "Trailer" button within the modal body and assigns it to the variable 'trailerBtn', allowing the script to add functionality to the trailer button for fetching and displaying the movie trailer when clicked.

    trailerBtn.addEventListener('click', () => {
        const search =
          `${movie.Title} Official Trailer`; 
              //- This line creates a search query string by combining the movie title with the phrase "Official Trailer", which will be used to search for the official trailer of the movie on YouTube.

        const youtubeSearchUrl =
           `https://www.youtube.com/results?search_query=${encodeURIComponent(search)}`;
              //- This line constructs a YouTube search URL using the search query string created earlier. The encodeURIComponent function is used to ensure that the search query is properly formatted for use in a URL.
        
        window.open(youtubeSearchUrl, '_blank');
        //- This line opens the constructed YouTube search URL in a new browser tab, allowing the user to view the search results for the official trailer of the movie on YouTube when the "Trailer" button is clicked.

    });


}




// This listens for a click event on the close button of the modal to hide the modal when clicked.
closeModal.addEventListener("click", () => {
    movieModal.classList.remove('show'); 
    //- This line hides the modal element on the webpage by adding the 'hidden' class from the CSS file, allowing the user to close the pop-up modal window displaying detailed information about a specific movie when the close button is clicked.
})







//This function is responsible for displaying the movies on the webpage by creating movie cards with details and styling for each movie in the movies array passed as an argument.

function displayMovies(movies) {

   movies.forEach(movie => { 
    // When the displayMovies function is called, it takes an array of movies as an argument and iterates through each movie in the array using the forEach method to create and display a movie card for each movie on the webpage.

    const movieCard = document.createElement('div');
    //- This creates a new div element for each movie card that will be used to display the movie's poster, title, and release year on the webpage.

    movieCard.addEventListener("click", () => {
    getMovieDetails(movie.imdbID);
    //- When a movie card is clicked, this event listener triggers the getMovieDetails function, passing the IMDB ID of the clicked movie as an argument to fetch and display detailed information about that specific movie in a modal window.
    
});
  
    movieCard.classList.add('movie-card');
    //When the displayMovies function is called, this line adds the 'movie-card' class to each created movie card element, applying the corresponding CSS styles defined for the 'movie-card' class to ensure a consistent and visually appealing layout for each movie card displayed on the webpage.

   
    movieCard.innerHTML = `

    <img src="${movie.Poster}" alt="${movie.Title}">

    <div class="movie-info">

    <h3>${movie.Title}</h3>

    <p>
    <i class="fa-solid fa-calendar"></i>
    ${movie.Year}
    </p>

    <button class="detailsBtn">

    <i class="fa-solid fa-circle-info"></i>

    View Details

    </button>

    </div>
 `; //This sets the inner HTML of each created movie card element to include the movie's poster image, title, release year, and a "View Details" button. The HTML structure is designed to display the movie information in a visually appealing way, with appropriate styling and icons for better user experience.
    
   
      movieContainer.appendChild(movieCard);
    //- When a movie card is clicked, this line adds the created movie card element to the movie container element on the webpage, allowing the user to see the movie details in a pop-up modal window after clicking on the movie card.


  });
}






// This listens for a click event on the "Load More" button to fetch and display more movies based on the current search term and page number.
loadMoreBtn.addEventListener("click", () => {

    page++; //When the "Load More" button is clicked, this line increases the page number by 1 to fetch the next set of results from the API for the current search term.

    fetchMovies(currentSearchTerm)//- When the "Load More" button is clicked, this line calls the fetchMovies function with the current search term and updated page number to retrieve and display more movies.
})

const logoutButton = document.getElementById("logoutButton"); //- This line retrieves the logout button element from the HTML document and assigns it to the variable 'logoutButton', allowing the script to add functionality to the logout button for logging out the user when clicked.

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("loggedIn"); //- When the logout button is clicked, this line removes the "loggedIn" item from localStorage, effectively logging the user out of the application.

    window.location.href = "index.html"; // This redirects the user to the login page after logging out.
});
