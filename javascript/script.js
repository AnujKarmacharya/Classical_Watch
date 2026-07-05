function change() {
    var banner = document.getElementById('banner-images');
    var currentImage = banner.querySelector('img').getAttribute('src');

    if (currentImage === './images/rolex.jpeg') {
        banner.innerHTML = '<img src="./images/Breguet_Type_XX.webp" alt="Omega Seawater" width="600px" height="500">';
    } else {
        banner.innerHTML = '<img src="./images/rolex.jpeg" alt="Rolex" width="600px" height="500">';
    }
}


function toggleSearch() {
    let searchQuery = prompt("Search our classical watch collection:");
    if (searchQuery) {
        alert("Searching for: \"" + searchQuery + "\"...\n");
    }
}

// Simple Cart Trigger
function openCart() {
    let currentCount = document.getElementById("cart-count").innerText;
    alert("You currently have " + currentCount + " watch(es) in your shopping cart.\nProceeding to checkout...");
}