let italic = document.getElementById("italic");
let bold = document.getElementById("bold");
let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");

let input = document.getElementById("inputVal");
console.log(input);

italic.onclick = () => {
  if (input.style.fontStyle === "italic") {
    input.style.fontStyle = "normal";
  } else {
    input.style.fontStyle = "italic";
  }
};
bold.onclick = () => {
  if (input.style.fontWeight === "bold") {
    input.style.fontWeight = "normal";
  } else {
    input.style.fontWeight = "bold";
  }
};

uppercase.onclick = () => {
  if (input.style.textTransform === "uppercase") {
    input.style.textTransform = "none";
  } else {
    input.style.textTransform = "uppercase";
  }
};

lowercase.onclick = () => {
  if (input.style.textTransform === "lowercase") {
    input.style.textTransform = "none";
  } else {
    input.style.textTransform = "lowercase";
  }
};
