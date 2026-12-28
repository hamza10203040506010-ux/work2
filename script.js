
console.log("Welcome to JavaScript Assignment");

// TASK 40 - Switch Statement
function showPrice() {
    let choice = Number(document.getElementById("food").value);
    let price;

    switch(choice) {
        case 1:
            price = "Burger Rs. 500";
            break;
        case 2:
            price = "Pizza Rs. 1200";
            break;
        case 3:
            price = "Sandwich Rs. 350";
            break;
        default:
            price = "Invalid Selection";
    }

    document.getElementById("price").innerText = price;
}

// TASK 41 - While Loop
function printNumbers() {
    let i = 1;
    let result = "";

    while(i <= 20) {
        result += i + " ";
        i++;
    }

    document.getElementById("numbers").innerText = result;
}

// TASK 42 - Do While Loop
function checkPassword() {
    let password;

    do {
        password = prompt("Enter Password (1234)");
        if(password === null) return;
    } while(password !== "1234");

    document.getElementById("passwordResult").innerText =
        "Correct Password!";
}

// TASK 44 - Link Event
document.getElementById("myLink").addEventListener("click", function(event) {
    event.preventDefault();
    document.getElementById("linkMessage").innerText =
        "Link Clicked Successfully!";
});

// TASK 45 - Button Event
function changeText() {
    document.getElementById("myPara").innerText =
        "Paragraph Text Changed!";
}

// MINI ASSIGNMENT A
function restaurantOrder() {
    let total = 0;
    let order = "";
    let choice;

    while(true) {
        choice = prompt(
            "1 Burger Rs.500\n2 Pizza Rs.1200\n3 Sandwich Rs.350\nCancel to finish"
        );

        if(choice === null) break;

        switch(Number(choice)) {
            case 1:
                total += 500;
                order += "Burger, ";
                break;
            case 2:
                total += 1200;
                order += "Pizza, ";
                break;
            case 3:
                total += 350;
                order += "Sandwich, ";
                break;
            default:
                alert("Invalid Selection");
                continue;
        }

        if(!confirm("Add another item?")) break;
    }

    document.getElementById("orderResult").innerText =
        "Items: " + order + " Total: Rs. " + total;
}

// TASK 46 - Mouse Events
function mouseOver() {
    document.getElementById("box").style.backgroundColor = "yellow";
}

function mouseOut() {
    document.getElementById("box").style.backgroundColor = "white";
}

// TASK 47 - Live Input
function showInput() {
    let value = document.getElementById("liveInput").value;
    document.getElementById("liveText").innerText = value;
}

// TASK 48 - Focus and Blur
function focusEvent() {
    document.getElementById("focusInput").style.border = "2px solid green";
}

function blurEvent() {
    let value = document.getElementById("focusInput").value;

    if(value === "") {
        document.getElementById("error").innerText =
            "Field cannot be empty!";
    } else {
        document.getElementById("error").innerText = "";
    }
}

// TASK 49 - Reading Form Values
document.getElementById("simpleForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    document.getElementById("formResult").innerText =
        "Name: " + name + " Email: " + email;

    console.log("Name:", name, "Email:", email);
});

// TASK 50 - Setting Field Values
function setValue() {
    document.getElementById("profile").value = "Ali";
}

// MINI ASSIGNMENT B
let regName = document.getElementById("regName");
let regEmail = document.getElementById("regEmail");
let regPass = document.getElementById("regPass");

regName.addEventListener("input", function() {
    document.getElementById("preview").innerText =
        "Name: " + regName.value;
});

regName.addEventListener("focus", function() {
    this.style.border = "2px solid green";
});

regName.addEventListener("blur", function() {
    document.getElementById("nameError").innerText =
        this.value.trim() === "" ? "Name required!" : "";
});

regEmail.addEventListener("blur", function() {
    document.getElementById("emailError").innerText =
        this.validity.valid && this.value !== "" ? "" : "Enter valid email!";
});

regPass.addEventListener("blur", function() {
    document.getElementById("passError").innerText =
        this.value.length >= 4 ? "" : "Password must be 4 characters!";
});

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if(regName.value.trim() === "" ||
       !regEmail.validity.valid ||
       regEmail.value === "" ||
       regPass.value.length < 4) {
        document.getElementById("registerResult").innerText =
            "Please enter valid details!";
        return;
    }

    document.getElementById("registerResult").innerText =
        "Registration Successful! Name: " + regName.value +
        " Email: " + regEmail.value;
});

document.getElementById("registerForm").addEventListener("reset", function() {
    setTimeout(function() {
        document.getElementById("preview").innerText = "Name Preview";
        document.getElementById("registerResult").innerText = "";
        document.getElementById("nameError").innerText = "";
        document.getElementById("emailError").innerText = "";
        document.getElementById("passError").innerText = "";
    }, 0);
});

// TASK 51 - Paragraph Update
function updatePara() {
    let para = document.getElementById("p51");
    console.log("Old Text:", para.innerText);
    para.innerText = "New Paragraph Text!";
}

// TASK 52 - Multiple Paragraphs
function updateSecond() {
    let paragraphs = document.getElementsByClassName("para52");
    paragraphs[1].innerText = "Second Paragraph Updated!";
}

// TASK 53 - DOM Selection
function domSelection() {
    let para = document.getElementById("domPara");
    let allParagraphs = document.getElementsByTagName("p");

    console.log(para.innerText);
    console.log("Total paragraphs:", allParagraphs.length);
}

// TASK 54 - Finding Children
function findChildren() {
    let parent = document.getElementById("parent54");
    let children = parent.children;
    let result = "";

    for(let i = 0; i < children.length; i++) {
        result += children[i].innerText + " ";
    }

    document.getElementById("childResult").innerText = result;
}

// TASK 55 - Finding Siblings
function findSiblings() {
    let item = document.getElementById("banana");

    document.getElementById("siblingResult").innerText =
        "Previous: " + item.previousElementSibling.innerText +
        " Next: " + item.nextElementSibling.innerText;
}

// MINI ASSIGNMENT C - FAQ
function toggleFAQ(button) {
    let answer = button.nextElementSibling;
    let parent = button.parentElement;

    answer.hidden = !answer.hidden;

    console.log("Parent:", parent);
    console.log("Answer:", answer.innerText);
}

// TASK 56 - Finding Parents
function findParents() {
    let child = document.getElementById("child56");

    let parent = child.parentElement;
    let grandparent = parent.parentElement;

    document.getElementById("parentResult").innerText =
        "Parent: " + parent.tagName +
        " Grandparent: " + grandparent.tagName;
}

// TASK 57 - Product Card
function showProduct(button) {
    let card = button.parentElement;

    let title = card.children[0].innerText;
    let price = card.children[1].innerText;

    document.getElementById("productResult").innerText =
        title + " " + price;
}

// TASK 58 - Child Nodes
function showNodes() {
    let list = document.getElementById("list58");

    let first = list.firstChild;
    let last = list.lastChild;
    let nodes = list.childNodes;

    document.getElementById("nodeResult").innerText =
        "First Node Type: " + first.nodeType +
        " Last Node Type: " + last.nodeType +
        " Total Nodes: " + nodes.length;

    console.log("Child Nodes:", nodes);
    console.log("Element Children:", list.children);
}

// TASK 59 - Navigation Siblings
function highlightNav() {
    let selected = document.getElementById("about");

    selected.style.backgroundColor = "yellow";

    let siblings = selected.parentElement.children;
    let result = "";

    for(let i = 0; i < siblings.length; i++) {
        if(siblings[i] !== selected) {
            result += siblings[i].innerText + " ";
        }
    }

    document.getElementById("navResult").innerText =
        "Other Items: " + result;
}

// TASK 60 - DOM Traversal
function updateDOM() {
    let middle = document.getElementById("middle");

    middle.innerText = "Middle Updated!";
    middle.previousElementSibling.innerText = "First Updated!";
    middle.nextElementSibling.innerText = "Last Updated!";
}

// MINI ASSIGNMENT D - Product Listing
function addToCart(button) {
    let card = button.parentElement;

    let name = card.children[0].innerText;
    let price = card.children[1].innerText;

    let cartItem = document.createElement("li");

    cartItem.innerText = name + " - " + price;

    document.getElementById("cart").appendChild(cartItem);

    console.log("Product Card:", card);
    console.log("Children:", card.children);
    console.log("Sibling:", button.previousElementSibling);

    button.disabled = true;
    button.innerText = "Added";
}
