function applyNow() {
  alert("Admission form will be available soon. Please contact the school office.");
}

function subscribe() {
  const email = document.getElementById("email").value;
  const message = document.getElementById("message");

  if (email === "") {
    message.style.color = "red";
    message.innerText = "Please enter a valid email address.";
  } else {
    message.style.color = "green";
    message.innerText = "Thank you for subscribing to our newsletter!";
  }
}

