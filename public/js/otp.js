const queryParams = new URLSearchParams(location.search);
const email = queryParams.get("email");

if (!email) {
   window.location.pathname = "/";
}

const emailInput = document.querySelector("input[name=email]");
emailInput.value = email;
