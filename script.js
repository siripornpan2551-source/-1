function searchCafe() {
    const input = document.getElementById("search").value.toLowerCase().trim();
    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        const name = card.querySelector("h3").innerText.toLowerCase();
        const desc = card.querySelector("p").innerText.toLowerCase();

        if (name.includes(input) || desc.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

document.getElementById("search").addEventListener("keyup", searchCafe);
