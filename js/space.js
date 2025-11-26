const searchButton = document.getElementById('btnBuscar');
const searchInput = document.getElementById('inputBuscar');

const NASAAPIURL = 'https://images-api.nasa.gov/search?q='

function resultNASAInfo() {
  const search = searchInput.value.trim();
  const resultInfo = `${NASAAPIURL}${search}`;

  console.log(resultInfo);

  if (!search) {
    searchInput.placeholder = 'Por favor, ingrese un término de búsqueda';
  }

  fetch(resultInfo)
    .then(response => response.json())
    .then(data => {

      data.collection.items.forEach(item => {
        
        const cardContainer = document.getElementById('contenedor');
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
          <img class="card-img-top" src="${item.links[1].href}" alt="${item.data.nasa_id}">
          <div class="card-body overflow-scroll">
            <h5 class="card-title"> ${item.data[0].title} </h5>
            <h6 class="card-subtitle mb-2 text-muted"> ${item.data[0].date_created.slice(0, 10)} </h6>
            <p class="card-text"> ${item.data[0].description} </p>
            <p class="muted-text">  </p>
          </div>
        `

        cardContainer.appendChild(card);
      });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  searchButton.addEventListener('click', resultNASAInfo);
});