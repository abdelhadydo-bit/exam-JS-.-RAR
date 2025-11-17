let sideMenu = document.getElementById("sideMenu");
let openMenu = document.getElementById("openMenu");
let closeMenu = document.getElementById("closeMenu");
let mainData = document.getElementById("mainData");

// ========== OPEN MENU ==========
// closeMenu.classList.add("hidden");
openMenu.onclick = () => {
  //   closeMenu.classList.add("show");
  //   openMenu.classList.add("hidden");
  console.log(sideMenu.clientWidth, "WIDTH");

  if (sideMenu.clientWidth == 250) {
    sideMenu.style.width = "0";
    document
      .querySelectorAll(".links li")
      .forEach((li) => li.classList.remove("show"));
  } else {
    sideMenu.style.width = "250px";

    document.querySelectorAll(".links li").forEach((li, i) => {
      setTimeout(() => li.classList.add("show"), i * 80);
    });
  }
};

// ========== CLOSE MENU ==========
// closeMenu.onclick = () => {
//   //   closeMenu.classList.add("hidden");
//   //   openMenu.classList.add("show");

//   sideMenu.style.width = "0";
//   document
//     .querySelectorAll(".links li")
//     .forEach((li) => li.classList.remove("show"));
// };

// ========== GET DEFAULT MEALS ==========
async function getDefault() {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=`
  );
  let data = await res.json();
  displayMeals(data.meals.slice(0, 20));
}
getDefault();

// ========== DISPLAY MEALS ==========
function displayMeals(arr) {
  let box = ``;

  arr.forEach((m) => {
    box += `
        <div class="col-md-3 p-2">
            <div class="meal" onclick="getMealDetails('${m.idMeal}')">
                <img src="${m.strMealThumb}" class="w-100 rounded">
                <h5 class="mt-2">${m.strMeal}</h5>
            </div>
        </div>`;
  });

  mainData.innerHTML = `<div class="row">${box}</div>`;
}

// ========== SEARCH ==========
function openSearch() {
  mainData.innerHTML = `
    <div class="row">
        <div class="col-md-6">
            <input onkeyup="searchByName(this.value)" type="text" class="form-control bg-dark text-white" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
            <input onkeyup="searchByFirst(this.value)" type="text" class="form-control bg-dark text-white" maxlength="1" placeholder="Search By First Letter">
        </div>
    </div>`;
}

async function searchByName(name) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
  );
  let data = await res.json();
  displayMeals(data.meals ? data.meals.slice(0, 20) : []);
}

async function searchByFirst(letter) {
  letter = letter || "a";
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  let data = await res.json();
  displayMeals(data.meals ? data.meals.slice(0, 20) : []);
}

// ========== CATEGORIES ==========
async function getCategories() {
  let res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  let data = await res.json();

  let box = "";
  data.categories.forEach((cat) => {
    box += `
        <div class="col-md-3 p-2" onclick="filterCategory('${cat.strCategory}')">
            <div class="meal text-center">
                <img src="${cat.strCategoryThumb}" class="w-100 rounded">
                <h5 class="mt-2">${cat.strCategory}</h5>
            </div>
        </div>`;
  });

  mainData.innerHTML = `<div class="row">${box}</div>`;
}

async function filterCategory(cat) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
  );
  let data = await res.json();
  displayMeals(data.meals.slice(0, 20));
}

// ========== AREA ==========
async function getAreas() {
  let res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  let data = await res.json();

  let box = "";
  data.meals.forEach((a) => {
    box += `
        <div class="col-md-3 p-2" onclick="filterArea('${a.strArea}')">
            <div class="meal text-center ">
                <i class="fa-solid fa-house-laptop fa-3x"></i>
                <h5>${a.strArea}</h5>
            </div>
        </div>`;
  });

  mainData.innerHTML = `<div class="row">${box}</div>`;
}

async function filterArea(area) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  let data = await res.json();
  displayMeals(data.meals.slice(0, 20));
}

// ========== INGREDIENTS ==========
async function getIngredients() {
  let res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  let data = await res.json();

  let box = "";
  data.meals.slice(0, 20).forEach((inG) => {
    box += `
        <div class="col-md-3 p-2" onclick="filterIngredient('${inG.strIngredient}')">
            <div class="meal text-center">
                <i class="fa-solid fa-bowl-food fa-3x text-success"></i>
                <h5>${inG.strIngredient}</h5>
            </div>
        </div>`;
  });

  mainData.innerHTML = `<div class="row">${box}</div>`;
}

async function filterIngredient(i) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${i}`
  );
  let data = await res.json();
  displayMeals(data.meals.slice(0, 20));
}

// ========== MEAL DETAILS ==========
async function getMealDetails(id) {
  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let data = await res.json();
  let m = data.meals[0];

  let ingredients = ``;
  for (let i = 1; i <= 20; i++) {
    if (m[`strIngredient${i}`])
      ingredients += `<li class="badge bg-info m-1">${
        m[`strIngredient${i}`]
      } - ${m[`strMeasure${i}`]}</li>`;
  }

  mainData.innerHTML = `
    <div class="row">
        <div class="col-md-4">
            <img src="${m.strMealThumb}" class="w-100 rounded">
            <h2>${m.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <h3>Instructions</h3>
            <p>${m.strInstructions}</p>
            <h4><span class="">Area:</span> ${m.strArea}</h4>
            <h4><span class="">Category:</span> ${m.strCategory}</h4>

            <h3>Recipes:</h3>
            <ul class="list-unstyled">${ingredients}</ul>

            <a class="btn btn-success" target="_blank" href="${m.strSource}">Source</a>
            <a class="btn btn-danger" target="_blank" href="${m.strYoutube}">YouTube</a>
        </div>
    </div>`;
}

// ========== CONTACT US ==========
function openContact() {
  mainData.innerHTML = `
    <div class="row g-3">

        <div class="col-md-6">
            <input id="name" type="text" class="form-control" placeholder="Name" onkeyup="validateForm()">
        </div>

        <div class="col-md-6">
            <input id="email" type="email" class="form-control" placeholder="Email" onkeyup="validateForm()">
        </div>

        <div class="col-md-6">
            <input id="phone" type="text" class="form-control" placeholder="Phone" onkeyup="validateForm()">
        </div>

        <div class="col-md-6">
            <input id="age" type="number" class="form-control" placeholder="Age" onkeyup="validateForm()">
        </div>

        <div class="col-md-6">
            <input id="password" type="password" class="form-control" placeholder="Password" onkeyup="validateForm()">
        </div>

        <div class="col-md-6">
            <input id="rePassword" type="password" class="form-control" placeholder="Re-password" onkeyup="validateForm()">
        </div>

        <div class="col-12">
            <button id="submitBtn" class="btn btn-danger w-100" disabled>Submit</button>
        </div>

    </div>`;
}

function validateForm() {
  let nameR = /^[A-Za-z ]{3,}$/;
  let emailR = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let phoneR = /^[0-9]{10,13}$/;
  let ageR = /^[1-9][0-9]?$/;
  let passR = /^.{6,}$/;

  let valid =
    nameR.test(name.value) &&
    emailR.test(email.value) &&
    phoneR.test(phone.value) &&
    ageR.test(age.value) &&
    passR.test(password.value) &&
    password.value === rePassword.value;

  document.getElementById("submitBtn").disabled = !valid;
}
