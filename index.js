// //Javascript DOM//
// //ClassLists such as add, remove and toggle //

//  const h1 = document.querySelector("h1") 



// // h1.classList.add("styles")

// // h1.classList.remove("styles")

// h1.classList.toggle("styles")


//Getting and Setting Attributes//


// const anchorTag = document.querySelector('a')

// console.log(anchorTag.href = "https://facebook.com")

// const input = document.querySelector("input")

// console.log(input.type)

// input.value = "Hello Patrick"

// input.setAttribute("placeholder","fill your phone num")

// console.log(input.getAttribute("placeholder"))

// console.log(input.getAttribute("type"))

// input.setAttribute("type","number")

// console.log(input.getAttribute("type"))


// /// Excercises//


// const inputTag2 = document.querySelector(".input")

// console.log(inputTag2.getAttribute("type"))

// const anchorTag2 = document.querySelector(".a-two")

// console.log(anchorTag2.href = "https://chidChat.com")

// anchorTag2.setAttribute("src","https://media.istockphoto.com/id/1146536318/photo/pepperoni-pizza-closeup.webp?a=1&b=1&s=612x612&w=0&k=20&c=c1pKEM3CyvhdNGTndpnrIxoUzc631QiEQ8jOIwMPusY=")

// console.log(anchorTag2.getAttribute("src"))

//Siblings Elements//

// let firstLi = document.querySelector("li")

// console.log(firstLi)

// console.log(firstLi.parentElement)

// console.log(firstLi.parentElement.parentElement)
// console.log(firstLi.parentElement.parentElement.parentElement)

// console.log(firstLi.parentElement.parentElement.parentElement.parentElement)

// let ul = document.querySelector("ul")

// console.log(ul.children[0])

// console.log(ul.children[1])

// console.log(ul.children[1].innerText)


// const first_Li = document.querySelector("#firstLi")


// console.log(firstLi.nextElementSibling.textContent)

// console.log(firstLi.nextElementSibling.nextElementSibling.textContent)
// console.log(firstLi.nextElementSibling.nextElementSibling.nextElementSibling.textContent)

// const fourthChild = document.querySelector(".fourth")

// console.log(fourthChild.previousElementSibling.textContent)
// console.log(fourthChild.previousElementSibling.previousElementSibling.textContent)
 
//Styling in Javascript///


// const h1 = document.querySelector("#headingOne")

// h1.style.color = "red"

// h1.style.backgroundColor = "yellow"
// h1.style.height="100vh"

// h1.style.textAlign = "center"

// console.log(h1.style)



//  All about Creating Elements//


// const h1 = document.createElement("h1")

// document.body.appendChild(h1)

// h1.textContent = "Hello World i believe in myself"

// console.log(h1)

// console.log(h1.textContent)

// h1.classList.add("heading-one","title")

// console.log(h1)

// h1.style.color = "red"

// h1.classList.toggle("title")

// console.log(h1)
// console.log(h1.style)


// const ul = document.createElement("ul")

// document.body.appendChild(ul)

// const newLi = document.createElement('li')

// ul.appendChild(newLi)

// newLi.textContent = "Hello  i love jesus"

// newLi.style.backgroundColor = "red"

// newLi.style.padding = "50px"

// newLi.style.color = "white"

// const firstLi = document.querySelector("li")

// ul.appendChild(firstLi)

// ul.insertBefore(firstLi,newLi)

// firstLi.textContent = "Hello Patrick"

// Select DOM elements
const body = document.querySelector("body");
const img = document.querySelector(".imgs");
const button = document.querySelector("button");
const h1 = document.querySelector("h1");
const p = document.querySelector("p");

let isHidden = false;

// Create nav and link structure
const nav = document.createElement("nav");
document.body.appendChild(nav);

const ul = document.createElement("ul");
nav.appendChild(ul);

const firstLi = document.createElement("li");
ul.appendChild(firstLi);

// Create and store links
const links = ["HOME", "PRODUCTS", "NEWS", "ABOUT", "CONTACT"];
const anchorElements = [];

links.forEach((text) => {
  const anchor = document.createElement("a");
  anchor.textContent = text;
  anchor.href = "#";
  anchor.style.backgroundColor = "green";
  anchor.style.transition = "all 3s ease";
  anchor.style.textDecoration = "none";
  anchor.style.padding = "10px 20px";
  anchor.style.color = "white";
  firstLi.appendChild(anchor);
  anchorElements.push(anchor);
});

// Style nav container but HIDE it initially
firstLi.style.display = "none"; // Hide initially
firstLi.style.flexDirection = "column";
firstLi.style.alignItems = "center";
firstLi.style.height = "100vh";
firstLi.style.overflow = "hidden";
firstLi.style.gap = "20px";
firstLi.style.fontSize = "25px";
firstLi.style.cursor = "pointer";

// Toggle visibility and styles on button click
button.addEventListener("click", () => {
  isHidden = !isHidden;

  button.classList.toggle("btn");

  img.style.display = isHidden ? "none" : "flex";
  h1.style.display = isHidden ? "none" : "block";
  p.style.display = isHidden ? "none" : "block";
  body.style.backgroundColor = isHidden ? "blue" : "white";

  firstLi.style.display = isHidden ? "flex" : "none";
});

// Optional hover effect
firstLi.addEventListener("mouseover", () => {
  anchorElements.forEach(anchor => {
    anchor.style.backgroundColor = "white";
    anchor.style.color = "black";
  });
});

firstLi.addEventListener("mouseleave", () => {
  anchorElements.forEach(anchor => {
    anchor.style.backgroundColor = "green";
    anchor.style.color = "white";
  });
});
