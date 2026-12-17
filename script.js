
const search = document.getElementById("search");

if (search) {
  search.addEventListener("input", function() {
    let text = search.value.toLowerCase();

    document.querySelectorAll(".gallery-grid figure")
    .forEach(item => {
      item.hidden = !item.innerText.toLowerCase().includes(text);
    });
  });
}
