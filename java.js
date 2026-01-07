let lastScrollTop = 0;

const navbar = document.querySelector(".navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  // Navbar hide / show
  if (navbar) {
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.top = "-70px";
    } else {
      navbar.style.top = "0";
    }
  }

  // Back to top button
  if (backToTop) {
    backToTop.style.display = scrollTop > 300 ? "block" : "none";
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
