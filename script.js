// task 1

let heading = document.getElementsByTagName("h1")[0];

heading.innerText= "Welcome to Java Script DOM "

// task 2

let para = document.getElementById("para");
let button = document.getElementById("btn");

button.addEventListener("click",() => {
    para.innerText= "paragraph text changed!"
});

// task 3

let buton = document.getElementById("bgclr");
let body = document.getElementsByTagName("body")[0];

buton.addEventListener("click",() => {
    body.style.backgroundColor= "lightBlue"
});

//  task 4

let alertBox = document.getElementById("alert");

alertBox.addEventListener("click", () => {
    alert("DOM is working")
});


//  task 5

let input = document.getElementById("input");
let text_update = document.getElementById("update_text");
let p = document.getElementById("input_text");

text_update.addEventListener("click", () => {
    p.innerText = input.value;
    input.value= "";
})