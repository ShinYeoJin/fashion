const first = document.querySelector("#first");
const second__title = document.querySelector("#second__title");
const third__album = document.querySelector("#third__album");
const fourth__box = document.querySelector("#fourth__box");

const keyframes = [
  { opacity: 0, transform: "translateY(30px)" },
  { opacity: 1, transform: "translateY(0px)" },
];

const option = {
  duration: 800,
  fill: "forwards",
};

// 감시할 내용 코드 작성
const ob = new IntersectionObserver(
  (entries, me) => {
    entries.forEach((v) => {
      if (v.isIntersecting) {
        v.target.animate(keyframes, option);
        me.unobserve(v.target);
      }
    });
  },
  { root: null, rootMargin: "0px 0px -20% 0px", threshold: 0 }
);

// 감시 구역 코드 작성
ob.observe(second__title);
ob.observe(third__album);
ob.observe(fourth__box);
