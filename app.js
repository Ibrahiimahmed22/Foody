let rec = document.querySelector(".recipes")
function getRecipes(url) {
    let request = new XMLHttpRequest();
    rec.innerHTML = "";
    request.open('GET', url,true);
    request.onload = () => {
        if (request.status == 200 && request.readyState == 4) {
            let data = JSON.parse(request.responseText);
            let recipes = data.recipes;
            console.log(recipes);

            recipes.forEach(r => {
                rec.innerHTML+= 
            `<div class="recipe-card"> 
            <img src="${r.image}" alt="${r.name}">
             <div class="recipe-content">
              <p>${r.name}</p> 
              <strong>Ingredients:</strong> 
              ${r.ingredients} <br>
              <a href="#">View Recipe > </a>
               </div>
                </div> 
                <div style="background-color: #dc6917; height: 2px; margin: 10px auto; width: 90%;"></div>`;
           
            });
        }
    
    }
    request.send();
}

getRecipes('https://dummyjson.com/recipes');


let find = document.querySelector("input");
  find.addEventListener("input", () => {
  let value = `https://dummyjson.com/recipes/search?q=${find.value}`;
  getRecipes(value);
});