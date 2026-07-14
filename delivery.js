const tracking = document.querySelector(".track-container");
const searchInput = document.querySelector(".search-input");
const searchbtn = document.querySelector(".searchBtn");

searchbtn.addEventListener('click', () => {
  if (searchbtn) {
    tracking.style.display = 'block';
  }
});