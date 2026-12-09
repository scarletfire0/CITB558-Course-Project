const route = (event, path) => {
  console.log("Tuk")
  event.preventDefault();
  window.history.pushState({}, "", path);
};

const routes = {

  "/" : "/main_page/main_page.html",
  "/listing" : "/listing/listing.html",
  "/profile" : "/profile/profile.html",
}

const handleLocation = async() => {
  const path = window.location.pathname;
  const route = routes[path];
  const html = await fetch(route).then((data) => data.text());
  document.getElementById("")



};

window.route = route