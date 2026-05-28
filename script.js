let registeredUser = "";
let registeredPass = "";

function register() {
  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;

  if (username === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  registeredUser = username;
  registeredPass = password;

  alert("Registration Successful");
}
function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  if (username === registeredUser && password === registeredPass) {
    document.getElementById("portal").style.display = "block";
    alert("Login Successful");
  } else {
    alert("Invalid Credentials");
  }
}

function postItem() {
  let itemName = document.getElementById("itemName").value;
  let itemType = document.getElementById("itemType").value;
  let itemDescription = document.getElementById("itemDescription").value;

  if (itemName === "" || itemDescription === "") {
    alert("Please fill all fields");
    return;
  }

  let itemDiv = document.createElement("div");
  itemDiv.className = "item";

    itemDiv.innerHTML = `
    <h4>${itemName}</h4>
    <p><strong>Type:</strong> ${itemType}</p>
    <p>${itemDescription}</p>
    <button class="claim-btn" onclick="claimItem()">Claim Request</button>
  `;

  document.getElementById("itemsContainer").appendChild(itemDiv);

  document.getElementById("itemName").value = "";
  document.getElementById("itemDescription").value = "";
}

function claimItem() {
  alert("Claim Request Sent Successfully");
}

function searchItems() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let items = document.getElementsByClassName("item");

  for (let i = 0; i < items.length; i++) {
    let itemText = items[i].innerText.toLowerCase();

    if (itemText.includes(input)) {
      items[i].style.display = "block";  } else {
      items[i].style.display = "none";
    }
  }
}

function clearAllItems() {
  document.getElementById("itemsContainer").innerHTML = "";
  alert("All Items Deleted");
}