document.addEventListener("DOMContentLoaded", function() {
    const path = window.location.pathname;
    
    const isHomePage = path.endsWith("index.html") || path.endsWith("/");
    
    const savedUser = localStorage.getItem("user");

    console.log("Current Path:", path); 
    
    if (isHomePage && !savedUser) {
        alert("Welcome to Booking My Ticket! Please Login to book your seats.");
    }
});

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault(); 

        const email = document.getElementById("signup-email").value;
        const password = document.getElementById("signup-password").value;
        const confirmPassword = document.getElementById("signup-confirm-password").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const userData = {
            email: email,
            password: password
        };

        
        localStorage.setItem("user", JSON.stringify(userData));

        alert("Signup Successful! Now you can Login.");
        signupForm.reset(); 
        });
}

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const emailInput = document.getElementById("login-email").value;
        const passwordInput = document.getElementById("login-password").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (savedUser && savedUser.email === emailInput && savedUser.password === passwordInput) {
            alert("Login Successful! Welcome Home.");
            window.location.href = "booking.html"; 
        } else {
            alert("Invalid Email or password. Please Signup first.");
        }
    });
}

const seats = document.querySelectorAll(".seat");
const seatDisplay = document.getElementById("selectedSeat");
const ticketPrice = 750;

let selectedSeats = [];
let bookedSeats = JSON.parse(localStorage.getItem("bookedSeats")) || [];

/* Mark already booked seats
  seats.forEach(seat => {
    if (bookedSeats.includes(seat.innerText.trim())) {
        seat.classList.add("booked");
    }
});*/

seats.forEach(seat => {
    seat.addEventListener("click", () => {
        console.log("Clicked seat:", seat.innerText);

        if (seat.classList.contains("booked")) return;

        const seatNo = seat.innerText.trim();

        if (seat.classList.contains("selected")) {
            seat.classList.remove("selected");
            selectedSeats = selectedSeats.filter(s => s !== seatNo);
        } else {
            seat.classList.add("selected");
            selectedSeats.push(seatNo);
        }

        updateUI();
    });
});

function updateUI() {
    seatDisplay.innerText = selectedSeats.length > 0 
        ? selectedSeats.join(", ") 
        : "None";

    const errorMsg = document.getElementById("seat-error");
    if(errorMsg) errorMsg.innerText = "";

    document.getElementById("totalPrice").innerText = 
        "₹ " + (selectedSeats.length * ticketPrice);
}
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const formcity = document.getElementById("formcity").value;
    const tocity = document.getElementById("tocity").value;
    const name = document.getElementById("name").value;

    if(selectedSeats.length === 0){
        document.getElementById("seat-error").innerText = "Please select at least one seat";
        return;
    }

    localStorage.setItem("fromCity", formcity);
    localStorage.setItem("toCity", tocity);
    localStorage.setItem("passengerName", name);
    localStorage.setItem("seats", JSON.stringify(selectedSeats));
    localStorage.setItem("price", selectedSeats.length * ticketPrice);

    bookedSeats = [...bookedSeats, ...selectedSeats];
    localStorage.setItem("bookedSeats", JSON.stringify(bookedSeats));

    alert("Booking Successful");

    window.location.href = "success.html";
});

