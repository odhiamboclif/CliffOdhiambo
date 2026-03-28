let meals = JSON.parse(localStorage.getItem("meals")) || [];

function addMeal() {
    let food = document.getElementById("food").value;
    let calories = document.getElementById("calories").value;

    if (food === "" || calories === "") {
        alert("Please fill all fields");
        return;
    }

    let meal = {
        food: food,
        calories: parseInt(calories)
    };

    meals.push(meal);

    localStorage.setItem("meals", JSON.stringify(meals));

    displayMeals();

    document.getElementById("food").value = "";
    document.getElementById("calories").value = "";
}

function displayMeals() {
    let list = document.getElementById("mealList");
    let total = 0;

    list.innerHTML = "";

    meals.forEach((meal, index) => {
        let li = document.createElement("li");
        li.innerText = meal.food + " - " + meal.calories + " kcal";

        list.appendChild(li);

        total += meal.calories;
    });

    document.getElementById("total").innerText = total;
}

displayMeals();