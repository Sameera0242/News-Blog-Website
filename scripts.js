
// Read More Function
function readMore(button) {

    let extraText = button.nextElementSibling;

    if (extraText.style.display === "block") {

        extraText.style.display = "none";
        button.innerHTML = "Read More";

    } else {

        extraText.style.display = "block";
        button.innerHTML = "Read Less";

    }
}


// Search News Function
function searchNews() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let items = document.getElementsByClassName("item");

    for (let i = 0; i < items.length; i++) {

        let title = items[i].getElementsByTagName("h3")[0]
            .innerText.toLowerCase();

        let description = items[i].getElementsByTagName("p")[1]
            .innerText.toLowerCase();

        if (title.includes(input) ||
            description.includes(input)) {

            items[i].style.display = "block";

        } else {

            items[i].style.display = "none";

        }
    }
}
