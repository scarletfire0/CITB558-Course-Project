const route = (event, path) => {
  console.log("Tuk")
  event.preventDefault();
  window.history.pushState({}, "", path);
  handleLocation();
};

const routes = {

  "/" : "/src/main_page/main_page.html",
  "/listing" : "/src/listing/listing.html",
  "/profile" : "/src/profile/profile.html",
}

const handleLocation = async() => {
  const path = window.location.pathname;
  const route = routes[path];
  const html = await fetch(route).then((data) => data.text());
  document.getElementById("page-injection").innerHTML=html;



};

window.onpopstate = handleLocation;
window.route = route

handleLocation();