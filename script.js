let breakfast = ["Dosa 🥞", "Idli 🍚", "Omelette 🍳"];
let lunch = ["Biryani 🍛", "Meals 🍱", "Fried Rice 🍜"];
let dinner = ["Pizza 🍕", "Pasta 🍝", "Burger 🍔"];

function decideFood() {

    let b = breakfast[Math.floor(Math.random() * breakfast.length)];
    let l = lunch[Math.floor(Math.random() * lunch.length)];
    let d = dinner[Math.floor(Math.random() * dinner.length)];

    document.getElementById("breakfast").textContent = "Breakfast: " + b;
    document.getElementById("lunch").textContent = "Lunch: " + l;
    document.getElementById("dinner").textContent = "Dinner: " + d;
}