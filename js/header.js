const open = document.querySelector("#open");
const close = document.querySelector("#close");
const closeList = document.querySelector("#closeList");
const menuList = document.querySelector("#menuList");
const menuLists = document.querySelectorAll("#menuLists");

open.addEventListener("click", () => {
  closeList.classList.add("show");
  open.style.display = "none";
  menuLists.forEach((menuLists, i) => {
    menuLists.animate(
      {
        opacity: [0, 1],
        translate: ["2rem", 0],
      },
      { duration: 2000, delay: 200 * i, easing: "ease", fill: "forwards" }
    );
  });
});

close.addEventListener("click", () => {
  closeList.classList.remove("show");
  open.style.display = "block";
});
