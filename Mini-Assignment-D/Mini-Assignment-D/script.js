//TASK 40 (RESTAURANT MENU USING SWITCH)//
/*let food = prompt("Enter Food name: burger pizza biryani");
switch (food) {
    case "burger":
        alert("Burger Price is Rs. 450");
        break;

    case "pizza":
        alert("Pizza Price is Rs. 900");
        break;

    case "biryani":
        alert("Biryani Price is Rs. 350");
        break;

    default:
        alert("Sorry This item is not available.");
}*/

//TASK 41-- WHILE LOOP(PRINT 1 TO 20)//

/*let num = 1;

while (num <= 20) {
    console.log(num);
    num++;
}*/

//TASK 42 DO WHILE LOOP (PASSWORD CHECKING)//
/*let password;
do {
    password = prompt("Enter your password:");
} while (password !== "12345");
alert("Correct Password! Welcome.");*/

//TASK 43- ETERNAL JAVACRIPT FILE//
/*console.log("Welcome to my Javascript Assignment!");*/

//TASK 44 EVENTS: LINK//
/*var link =
document.getElementById("myLink");
link.onclick = function(event) {
    event.preventDefault();
    alert("You clicked the link!");
};*/

//TASK 45 EVENTS:BUTTON//
/*function changeMessage() {
  var text = document.getElementById("myText");
  text.innerHTML = "Hello! Welcome to JavaScript.";
  text.style.color = "red";
}

//MINI ASSIGNMENT(40-45)//

function orderFood() {
  var choice;
  var total = 0;

  while (choice != 4) {
    choice = Number(prompt("Enter food number: 1, 2, 3 or 4 to exit"));

    switch (choice) {
      case 1:
        total = total + 450;
        alert("Burger added!");
        break;

      case 2:
        total = total + 900;
        alert("Pizza added!");
        break;

      case 3:
        total = total + 350;
        alert("Biryani added!");
        break;

      case 4:
        alert("Your total bill is Rs. " + total);
        break;

      default:
        alert("Invalid choice!");
    }
  }
}*/

// TASK 46 EVENTS:MOUSE//
/*var box = document.getElementById("box");

box.style.width = "200px";
box.style.height = "100px";
box.style.backgroundColor = "lightblue";

box.onmouseover = function () {
  box.style.backgroundColor = "yellow";
};

box.onmouseout = function () {
  box.style.backgroundColor = "lightblue";
};*/

//TASK 47 EVENTS:FIELDS//

/*var input = document.getElementById("name");
var paragraph = document.getElementById("result");

input.oninput = function() {
    paragraph.innerHTML = input.value;
};*/

//TASK 48 EVENT: FIELDS(FOCUS & BLUR)//
/*var email = document.getElementById("email");
var error = document.getElementById("error");

email.onfocus = function() {
    email.style.backgroundColor = "lightgreen";
};

email.onblur = function() {

    if (email.value == "") {
        error.innerHTML = "Email is required!";
        email.style.backgroundColor = "pink";
    }
    else if (!email.value.includes("@")) {
        error.innerHTML = "Invalid Email!";
        email.style.backgroundColor = "pink";
    }
    else {
        error.innerHTML = "";
        email.style.backgroundColor = "white";
    }
};*/

//TASK 49 READING FIELD VALUES//
/*function checkEmail() {

    var email = document.getElementById("email").value;

    if (email == "") {
        alert("Email address required!");
    }
    else {
        alert("Your Email is: " + email);
    }

}*/

//TASK 50 SETTING FIELD VALUES//
/*function fillCity() {

    var zip = document.getElementById("zip").value;
    var cityName;

    switch (zip) {

        case "60608":
            cityName = "Chicago";
            break;

        case "68114":
            cityName = "Omaha";
            break;

        case "53212":
            cityName = "Milwaukee";
            break;
    }

    document.getElementById("city").value = cityName || "";
}*/

//TASK 50 MINI ASSIGNMENT//
/*function fieldFocus(field) {
    field.style.backgroundColor = "yellow";
}

function fieldBlur(field) {
    field.style.backgroundColor = "white";

    if (field.value === "") {
        field.style.border = "2px solid red";
    } else {
        field.style.border = "2px solid green";
    }
}

function showName() {
    var name = document.getElementById("userName").value;

    document.getElementById("namePreview").innerHTML =
    "Your Name: " + name;
}

function showSummary(event) {
    event.preventDefault();

    var name = document.getElementById("userName").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    document.getElementById("summary").innerHTML =
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Password: Entered";
}

function clearForm() {
    document.getElementById("namePreview").innerHTML =
    "Your name will appear here";

    document.getElementById("summary").innerHTML = "";
}*/

//TASK 51 (SETTING AND READING PARAGRAPH TEXT)//
/*function changeText() {
    document.getElementById("para").innerHTML = "Text Updated";
}*/

//TAST 52 (READING AND SETTING PARAGRAPH TEXT)//
/*function changeText() {
    document.getElementById("para").innerHTML = "Text Updated";
}*/

//TASK 53(THE DOM)//
/*function showData() {

    var heading = document.getElementById("heading");
    console.log(heading.innerHTML);

    var p = document.getElementsByTagName("p");
    console.log(p[0].innerHTML);
    console.log(p[1].innerHTML);

}*/

/*TASK 54 (FINDING CHILDREN)*/
/*function showChildren() {

    var parent = document.getElementById("parent");

    console.log(parent.children[0].innerHTML);
    console.log(parent.children[1].innerHTML);

}*/

/*TASK 55 (FINDING SIBLINGS)*/
/*function showSiblings() {

    var item = document.getElementById("item");

    console.log(item.previousElementSibling.innerHTML);

    console.log(item.nextElementSibling.innerHTML);

}*/

//TASK 56 (MINI ASSIGNMENT 51-55)//
/*var questions = document.querySelectorAll(".question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        var parent = question.parentElement;

        var answer = parent.querySelector(".answer");

        if (answer.style.display === "none") {
            answer.style.display = "block";
        } else {
            answer.style.display = "none";
        }

    });

});*/

/*TASK 56 (FINDING PARENTS)*/
/*var paragraph = document.getElementById("child");

var parent = paragraph.parentElement;

var grandparent = parent.parentElement;

console.log("Paragraph:", paragraph);
console.log("Parent:", parent);
console.log("Grandparent:", grandparent);*/

//TASK 57 (FINDING PARENTS)//
/*var button = document.getElementById("showBtn");

button.addEventListener("click", function() {

    var parent = button.parentElement;

    var title = parent.querySelector(".title").innerText;

    var price = parent.querySelector(".price").innerText;

    document.getElementById("result").innerText =
        title + " - " + price;

});*/

/*TASK 58(FINDING CHILDREN)*/

/*var list = document.getElementById("myList");

// First Child
console.log("First Child:");
console.log(list.firstChild);

// Last Child
console.log("Last Child:");
console.log(list.lastChild);

// All Child Nodes
console.log("All Child Nodes:");
console.log(list.childNodes);

// First Element Child
console.log("First Element Child:");
console.log(list.firstElementChild);

// Last Element Child
console.log("Last Element Child:");
console.log(list.lastElementChild);*/

//TASK 59 FINDING SIBLINGS//
/*var menuItems = document.querySelectorAll("#menu li");

menuItems.forEach(function(item) {

    item.addEventListener("click", function() {

        // Remove previous highlight
        menuItems.forEach(function(menu) {
            menu.classList.remove("active");
        });

        // Highlight selected item
        item.classList.add("active");

        // Access siblings
        var next = item.nextElementSibling;
        var previous = item.previousElementSibling;

        console.log("Selected:", item.innerText);
        console.log("Next Sibling:", next);
        console.log("Previous Sibling:", previous);

    });

});*/

//TASK 60 (SUMMARY PRACTICE)//
/*var parent = document.getElementById("parent");

// Finding children
var title = parent.firstElementChild;

var description = title.nextElementSibling;

var button = parent.lastElementChild;

// Finding parent
var mainParent = button.parentElement;

// Finding siblings
var nextSibling = title.nextElementSibling;

var previousSibling = button.previousElementSibling;

// Click event
button.addEventListener("click", function() {

    title.innerText = "Welcome to My Website";

    description.innerText = "DOM elements updated successfully!";

    console.log("Parent:", mainParent);
    console.log("Title:", title);
    console.log("Description:", description);
    console.log("Next Sibling:", nextSibling);
    console.log("Previous Sibling:", previousSibling);

});*/

//MINI ASSIGNMENT 56-60//
var buttons = document.querySelectorAll(".addBtn");

var cartList = document.getElementById("cartList");

var total = 0;

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Access parent element
    var parent = button.parentElement;

    // Access product children
    var name = parent.querySelector(".name").innerText;

    var priceText = parent.querySelector(".price").innerText;

    var price = Number(priceText.replace("Rs. ", ""));

    // Access siblings
    var productName = button.previousElementSibling;

    var productPrice = productName.nextElementSibling;

    console.log("Name:", productName.innerText);

    console.log("Price:", productPrice.innerText);

    // Add product to cart
    var item = document.createElement("li");

    item.innerText = name + " - " + priceText;

    cartList.appendChild(item);

    // Update total
    total = total + price;

    document.getElementById("total").innerText = "Total: Rs. " + total;
  });
});
