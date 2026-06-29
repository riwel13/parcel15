import { alert, success, error, info } from "@pnotify/core";

import "@pnotify/core/dist/PNotify.css";

import "@pnotify/core/dist/BrightTheme.css";

import debounce from "debounce";

const formRef = document.querySelector(".form");
const inputRef = document.querySelector(".input");
const htmlRef = document.querySelector(".Ourcountry");



let sourche = "";

inputRef.addEventListener(
  "input",
  debounce((e) => {
    let search = e.target.value;

    fetch(`https://restcountries.com/v2/name/${search}`)
      .then((res) => res.json())
      .then((res) => countryInfo(res));
  }, 500),
);

function countryInfo(arr) {

  if (arr.length > 10) {
    info({
      text: "Будь ласка, введіть більш докладний запит"
    });
    return;
  }


  if (arr.length == 1) {
    const items = arr
      .map((country) => {
        // const languagesList = country.languages
        //   .map((lang) => `<li>${lang}</li>`)
        //   .join("");

        const languagesList = country.languages
          .map((lang) => `<li>${lang.name}</li>`)
          .join("");

        return `
      <div class="country-card">
        <h2>${country.name}</h2>
        
        <div class="country-content">
          <div class="country-info">
            <p>Capital: ${country.capital}</p>
            <p>Population: ${country.population}</p>
            <p>Languages:</p>
            <ul>
              ${languagesList}
            </ul>
          </div>
          
          <div class="country-flag">
            <img src="${country.flag}">
          </div>
        </div>
      </div>
    `;
      })
      .join("");

    htmlRef.innerHTML = items;
  } else {
    const items = arr
      .map((country) => {
        return `
      <ul class="country-card">
        <li>${country.name}</li>
      </ul>
    `;
      })
      .join("");

    htmlRef.innerHTML = items;
  }
}

//   getItem(search).then((res) => console.log(res.hits)
//   );

// function getItem(name) {
//   return fetch(
//           `https://restcountries.com/v2/name/${name}`
//         ).then((res) => res.json());

// }

// function uploadImage(arr) {
//     console.log(arr);

// }

// function uploadImage(arr) {
//   const items = arr.map((elem) => {
//     return `
//        <li>
//         <img src="${elem.previewURL}" alt="${elem.tags}">
//         <ul>
//             <li>${elem.downloads}</li>
//             <li>${elem.likes}</li>
//             <li>${elem.views}</li>
//         </ul>
//     </li>
//     `;
//   }).join("")
//   listEl.innerHTML = items
// }
