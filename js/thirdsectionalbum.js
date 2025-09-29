const represent = document.querySelector("#represent");
const one = document.querySelector("#one");
const two = document.querySelector("#two");
const three = document.querySelector("#three");
const four = document.querySelector("#four");
const five = document.querySelector("#five");
const six = document.querySelector("#six");
const seven = document.querySelector("#seven");
const eight = document.querySelector("#eight");
const nine = document.querySelector("#nine");

const albums = [
  { img: one, src: "img/3-1.jpg" },
  { img: two, src: "img/3-2.jpg" },
  { img: three, src: "img/3-3.jpg" },
  { img: four, src: "img/3-4.jpg" },
  { img: five, src: "img/3-5.jpg" },
  { img: six, src: "img/3-6.jpg" },
  { img: seven, src: "img/3-7.jpg" },
  { img: eight, src: "img/3-8.jpg" },
  { img: nine, src: "img/3-9.jpg" },
];

albums.forEach((v) => {
  v.img.addEventListener("mousemove", () => {
    represent.src = v.src;
  });
});
