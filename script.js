const searchInput = document.getElementById("student-search");
const studentCards = document.querySelectorAll(".student-card");
const noResultsMessage = document.getElementById("no-results");

if (searchInput && noResultsMessage) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    studentCards.forEach((card) => {
      const name = card.querySelector(".student-name")?.textContent.toLowerCase() ?? "";
      const roll = card.querySelector(".student-roll")?.textContent.toLowerCase() ?? "";
      const matches = name.includes(query) || roll.includes(query);

      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    noResultsMessage.hidden = visibleCount > 0;
  });
}
