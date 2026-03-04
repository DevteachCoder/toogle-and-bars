const showMenu = (toggleId,navId) => {
  const toggle = document.getElementById(toggleId);
  const nav = document.getElementById(navId);

  if(toggle && nav) {
    toggle.addEventListener("click",() => {
        nav.classList.toggle('show-menu')
    })
  }
}
showMenu('nav-toggle','nav-menu');

const toggle = document.getElementById('change-mode');
toggle.addEventListener("click",() => {
    document.body.classList.toggle("show-light")
})