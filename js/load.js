// load 화면
const load = document.querySelector("#load");
// 파란색 화면
const loadingalert = document.querySelector("#loadingalert");

window.addEventListener("load", () => {
  load.animate(
    {
      opacity: [1, 0],
      visibility: "hidden",
    },
    {
      duration: 2000,
      delay: 1200,
      fill: "forwards",
    }
  );

  loadingalert.animate(
    {
      transform: "translateY(0vh)",
      transform: "translateY(-100vh)",
    },
    { duration: 2000, delay: 900, fill: "forwards" }
  );

  first.animate(
    {
      opacity: [0, 1],
    },
    {
      duration: 2000,
      delay: 1000,
      fill: "forwards",
    }
  );
});
