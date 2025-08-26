const seatsContainer = document.getElementById('seats-container');
const summary = document.getElementById('summary');
const selectedMovieText = document.getElementById('selected-movie');
const selectedSeatsText = document.getElementById('selected-seats');
const totalPriceText = document.getElementById('total-price');

// Generate seats (20 seats)
for (let i = 1; i <= 20; i++) {
  const seat = document.createElement('div');
  seat.classList.add('seat');
  seat.innerText = i;
  seat.addEventListener('click', () => seat.classList.toggle('selected'));
  seatsContainer.appendChild(seat);
}

function bookSeats() {
  const selectedSeats = Array.from(document.querySelectorAll('.seat.selected'))
                            .map(seat => seat.innerText);
  if(selectedSeats.length === 0) {
    alert('Please select at least one seat!');
    return;
  }
  const movieSelect = document.getElementById('movie');
  const moviePrice = parseInt(movieSelect.value);
  const total = selectedSeats.length * moviePrice;

  selectedMovieText.innerText = `Movie: ${movieSelect.options[movieSelect.selectedIndex].text}`;
  selectedSeatsText.innerText = `Seats: ${selectedSeats.join(', ')}`;
  totalPriceText.innerText = `Total Price: ₹${total}`;

  summary.style.display = 'block';
}