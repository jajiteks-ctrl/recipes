
let itemContainerE1 = document.getElementById("itemContainer")
let allRecipe = []


async function getAllRecipes() {
    try {

        let res = await fetch("https://dummyjson.com/recipes")
        let data = await res.json()
        console.log(data)
        allRecipe = data.recipes
        displayallRecipes(allRecipe)

    }
    catch (err) {
        console.log("something went to wrong")
    }

}
getAllRecipes()


async function searcItem() {
    let searchValueE1 = document.getElementById("searchValue").value

    try {

        if (!searchValueE1) {
            displayallRecipes(data.recipes)

        }
        let res = await fetch(`https://dummyjson.com/recipes/search?q=${searchValueE1}`)
        let data = await res.json()
        displayallRecipes(data.recipes)


    }
    catch (err) {
        console.log("something wen tto wrong")

    }

}


async function filterByMeat() {

    try {
        let mealFilterE1 = document.getElementById("mealFilter").value

        if (!mealFilterE1) {
            displayallRecipes(data.recipes)

        }
        let res = await fetch(`https://dummyjson.com/recipes/meal-type/${mealFilterE1}`)
        let data = await res.json()
        displayallRecipes(data.recipes)



    }
    catch (err) {
        console.log("something wen tto wrong")

    }

}

function filterBycusine() {
    let cusineFilterE1 = document.getElementById("cusineFilter").value

    if (!cusineFilterE1) {
        displayallRecipes(allRecipe)

    }

    let filterRecipe = allRecipe.filter(items => {
        return items.cuisine.toLowerCase() === cusineFilterE1.toLowerCase()
    })
    displayallRecipes(filterRecipe)

}

function displayallRecipes(recipes) {
    itemContainerE1.innerHTML = ""

    if (!recipes || recipes.length === 0) {
        itemContainerE1.innerHTML = "<h2>No items Found 😕</h2>"

    }

    recipes.forEach(item => {
        let divE1 = document.createElement("div")
        divE1.classList.add("card")
        itemContainerE1.appendChild(divE1)

        let h3E1 = document.createElement("h3")
        h3E1.textContent = item.name
        divE1.appendChild(h3E1)

        let imgE1 = document.createElement("img")
        imgE1.src = item.image
        imgE1.onclick = function () {
            getSingleRecipe(item.id)
        }

        imgE1.classList.add("item-img")
        divE1.appendChild(imgE1)

        let h3E2 = document.createElement("p")
        h3E2.textContent = "Cusine type  :" + item.cuisine
        divE1.appendChild(h3E2)

        let p1E1 = document.createElement("p")
        p1E1.textContent = "Rating : ⭐" + item.rating
        divE1.appendChild(p1E1)

        let p2E1 = document.createElement("p")
        p2E1.textContent = "Cooking Time : " + item.cookTimeMinutes
        divE1.appendChild(p2E1)

    })



}

async function getSingleRecipe(id) {
    try {
        let res = await fetch(`https://dummyjson.com/recipes/${id}`)
        let data = await res.json()
        displaySingleItem(data)


    }
    catch (err) {
        console.log("something went to wrong")
    }
}

function displaySingleItem(item) {

    itemContainerE1.innerHTML = ""

    let container = document.createElement("div")
    container.classList.add("single-container")
    itemContainerE1.appendChild(container)

    // ✅ LEFT SIDE (Image + Basic Info)
    let leftDiv = document.createElement("div")
    leftDiv.classList.add("left-side")
    container.appendChild(leftDiv)

    let h3 = document.createElement("h3")
    h3.textContent = item.name
    leftDiv.appendChild(h3)

    let img = document.createElement("img")
    img.src = item.image
    img.onclick = function () {
        getSingleRecipe(item.id)
    }
    img.classList.add("item-img")
    leftDiv.appendChild(img)

    let cuisine = document.createElement("p")
    cuisine.textContent = "Cuisine: " + item.cuisine
    leftDiv.appendChild(cuisine)

    let rating = document.createElement("p")
    rating.textContent = "Rating: ⭐ " + item.rating
    leftDiv.appendChild(rating)

    let time = document.createElement("p")
    time.textContent = "Cooking Time: " + item.cookTimeMinutes + " mins"
    leftDiv.appendChild(time)

    // ✅ RIGHT SIDE (Ingredients + Instructions)
    let rightDiv = document.createElement("div")
    rightDiv.classList.add("right-side")
    container.appendChild(rightDiv)

    let ingTitle = document.createElement("h2")
    ingTitle.textContent = "Ingredients"
    rightDiv.appendChild(ingTitle)

    let ul = document.createElement("ul")
    rightDiv.appendChild(ul)

    item.ingredients.forEach(ing => {
        let li = document.createElement("li")
        li.textContent = ing
        ul.appendChild(li)
    })

    let stepTitle = document.createElement("h2")
    stepTitle.textContent = "Instructions"
    rightDiv.appendChild(stepTitle)

    let ol = document.createElement("ol")
    rightDiv.appendChild(ol)

    item.instructions.forEach(step => {
        let li = document.createElement("li")
        li.textContent = step
        ol.appendChild(li)
    })
}



