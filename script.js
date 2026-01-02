function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

const foodData = {
    "Non-Veg Starters": ["Chicken 65", "Mutton Kebab", "Chicken Wings"],
    "Veg Starters": ["Paneer Tikka", "Veg Manchurian", "Spring Rolls"],
    "Main Course": ["Chicken Biryani", "Veg Fried Rice", "Butter Naan"],
    "Desserts": ["Chocolate Cake", "Ice Cream", "Brownie"]
};

function showFoodItems(category) {
    const section = document.getElementById("foodItemsSection");
    const title = document.getElementById("foodTitle");
    const container = document.getElementById("foodItemsContainer");

    title.innerText = category;
    container.innerHTML = "";

    foodData[category].forEach(item => {
        container.innerHTML += `
            <div class="col-md-4">
                <div class="food-card">${item}</div>
            </div>`;
    });

    section.classList.remove("d-none");
    section.scrollIntoView({ behavior: "smooth" });
}