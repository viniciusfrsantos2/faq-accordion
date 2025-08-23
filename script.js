"use strict";

const labelContent = document.querySelectorAll(".content");
const textContent = document.querySelectorAll(".text-content");
const buttonImg = document.querySelectorAll(".title-image");

labelContent.forEach((label, idx) => {
  const changeImage = () => {
    textContent[idx].classList.contains("shrinked")
      ? `${buttonImg[idx].setAttribute("src", "assets/images/icon-plus.svg")}`
      : `${buttonImg[idx].setAttribute("src", "assets/images/icon-minus.svg")}`;
  };

  label.addEventListener("click", function () {
    textContent[idx].classList.toggle("shrinked");
    changeImage();
  });

  label.addEventListener("keydown", (el) => {
    if (el.key === "Enter") {
      textContent[idx].classList.toggle("shrinked");
      1;
    } else if (el.key === "ArrowUp") {
      textContent[idx].classList.add("shrinked");
    } else if (el.key === "ArrowDown") {
      textContent[idx].classList.remove("shrinked");
    }
    changeImage();
  });
});