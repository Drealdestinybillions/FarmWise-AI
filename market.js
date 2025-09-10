// Search simulation
document.getElementById('searchBar').addEventListener('input', function() {
    let searchValue = this.value.toLowerCase();
    let cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(searchValue) ? 'block' : 'none';
    });
});

// Simulated interactions
function contactSeller(productName) {
    alert(`📩 Contact Seller: Request sent for "${productName}". This will be a chat in the real app.`);
}

function bookTransport(transportType) {
    alert(`🚚 Booking Request: "${transportType}" will be connected in the real app.`);
}
