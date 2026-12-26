const dramas = [
  {
    name: "True Beauty",
    year: 2020,
    genre: ["Ռոմանտիկ"],
    image: "true-beauty.jpg",
    actors: "Moon Ga-young, Cha Eun-woo, Hwang In-youp",
    description:
      "Աղջիկը դիմահարդարման միջոցով փոխում է իր արտաքին տեսքը և սովորում ընդունել ինքն իրեն։",
  },
  {
    name: "Lovely Runner",
    year: 2024,
    genre: ["Ֆանտաստիկ", "Ռոմանտիկ"],
    image: "lovely-runner.jpg",
    actors: "Byeon Woo-seok, Kim Hye-yoon",
    description:
      "Աղջիկը ճանապարհորդում է ժամանակի միջով՝ նպատակ ունենալով փրկել իր սիրելի արտիստի կյանքը։",
  },
  {
    name: "My Demon",
    year: 2023,
    genre: ["Ֆանտաստիկ", "Ռոմանտիկ"],
    image: "my-demon.jpg",
    actors: "Song Kang, Kim Yoo-jung",
    description:
      "Գերբնական ուժեր ունեցող դևը կորցնում է իր կարողությունները և կապվում երիտասարդ գործարար կնոջ հետ։",
  },
  {
    name: "Weak Hero Class 1",
    year: 2022,
    genre: ["Թրիլեր", "Դրամա"],
    image: "weak-hero.jpg",
    actors: "Park Ji-hoon, Choi Hyun-wook, Hong Kyung",
    description:
      "Խելացի աշակերտը ռազմավարության և ընկերների օգնությամբ պայքարում է դպրոցական բռնության դեմ։",
  },
  {
    name: "Business Proposal",
    year: 2022,
    genre: ["Ռոմանտիկ"],
    image: "business-proposal.jpg",
    actors: "Ahn Hyo-seop, Kim Se-jeong, Kim Min-kyu, Seol In-ah",
    description:
      "Աղջիկը ընկերուհու փոխարեն գնում է ժամադրության և պարզում, որ դիմացինն իր ղեկավարն է։",
  },
  {
    name: "The Glory",
    year: 2022,
    genre: ["Թրիլեր", "Դրամա"],
    image: "the-glory.jpg",
    actors: "Song Hye-kyo, Lee Do-hyun, Lim Ji-yeon",
    description:
      "Դպրոցական տարիներին բռնության ենթարկված կինը տարիներ անց փորձում է իրականացնել իր վրեժի ծրագիրը։",
  },
  {
    name: "Queen of Tears",
    year: 2024,
    genre: ["Ռոմանտիկ", "Դրամա"],
    image: "queen-of-tears.jpg",
    actors: "Kim Soo-hyun, Kim Ji-won",
    description:
      "Ամուսնական ճգնաժամի միջով անցնող զույգը փորձում է վերագտնել իր սերը։",
  },
  {
    name: "Twinkling Watermelon",
    year: 2023,
    genre: ["Ֆանտաստիկ", "Ռոմանտիկ"],
    image: "twinkling-watermelon.jpg",
    actors: "Ryeoun, Choi Hyun-wook, Seol In-ah, Shin Eun-soo",
    description:
      "Երաժշտությամբ զբաղվող պատանին հայտնվում է անցյալում և հանդիպում իր երիտասարդ ծնողներին։",
  },
  {
    name: "All of Us Are Dead",
    year: 2022,
    genre: ["Թրիլեր", "Սարսափ"],
    image: "all-of-us-are-dead.jpg",
    actors: "Park Ji-hu, Yoon Chan-young, Cho Yi-hyun",
    description:
      "Աշակերտները փորձում են փրկվել դպրոցում տարածվող վտանգավոր վիրուսից։",
  },
  {
    name: "Vincenzo",
    year: 2021,
    genre: ["Թրիլեր", "Դրամա"],
    image: "vincenzo.jpg",
    actors: "Song Joong-ki, Jeon Yeo-been, Ok Taec-yeon",
    description:
      "Իտալիայից Կորեա վերադարձած փաստաբանը պայքարում է հզոր կոռումպացված ընկերության դեմ։",
  },
  {
    name: "Crash Landing on You",
    year: 2019,
    genre: ["Ռոմանտիկ", "Դրամա"],
    image: "crash-landing-on-you.jpg",
    actors: "Hyun Bin, Son Ye-jin",
    description:
      "Հարավկորեացի գործարար կինը պատահաբար հայտնվում է Հյուսիսային Կորեայում և հանդիպում մի զինվորականի։",
  },
  {
    name: "Extraordinary Attorney Woo",
    year: 2022,
    genre: ["Դրամա"],
    image: "attorney-woo.jpg",
    actors: "Park Eun-bin, Kang Tae-oh, Kang Ki-young",
    description:
      "Տաղանդավոր երիտասարդ փաստաբանը հաղթահարում է մասնագիտական և անձնական դժվարությունները։",
  },
];

// Տվյալների անվտանգ բեռնում
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Տվյալների պահպանում
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn("Տվյալները չեն պահպանվել");
  }
}

let favorites = load("favoriteDramas", []);
let watched = load("watchedDramas", []);
let ratings = load("dramaRatings", {});
let theme = load("dramaTheme", "dark");
let currentView = "all";

const container = document.getElementById("dramas");
const search = document.getElementById("search");
const genre = document.getElementById("genre");
const year = document.getElementById("year");
const modal = document.getElementById("modal");

// Որոնում և բոլոր ֆիլտրերը
function getFiltered() {
  const query = search.value.toLowerCase().trim();

  return dramas.filter((drama) => {
    const text = [drama.name, drama.actors, drama.genre.join(" "), drama.year]
      .join(" ")
      .toLowerCase();

    const matchesSearch = text.includes(query);

    const matchesGenre =
      genre.value === "all" || drama.genre.includes(genre.value);

    const matchesYear =
      year.value === "all" || String(drama.year) === year.value;

    const matchesView =
      currentView === "all" ||
      (currentView === "favorites" && favorites.includes(drama.name)) ||
      (currentView === "watched" && watched.includes(drama.name)) ||
      (currentView === "unwatched" && !watched.includes(drama.name));

    return matchesSearch && matchesGenre && matchesYear && matchesView;
  });
}

// Դորամաների ցուցադրում
function render() {
  const filtered = getFiltered();

  document.getElementById("counter").textContent =
    `Գտնվել է ${filtered.length} դորամա`;

  document.querySelectorAll("[data-view]").forEach((button) => {
    const active = button.dataset.view === currentView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });

  if (filtered.length === 0) {
    container.innerHTML = '<p class="empty">Դորամա չի գտնվել։</p>';
    return;
  }

  container.innerHTML = filtered
    .map((drama) => {
      const i = dramas.indexOf(drama);
      const isFavorite = favorites.includes(drama.name);
      const isWatched = watched.includes(drama.name);
      const rating = ratings[drama.name] || 0;

      return `
            <article class="card">
                <div class="poster">
                    <span>${drama.name}</span>
                    <img src="images/${drama.image}"
                         alt="${drama.name}"
                         onerror="this.style.display='none'">
                </div>

                <h2>${drama.name}</h2>

                <p>${drama.year} · ${drama.genre.join(" / ")}</p>

                <div class="rating">
                    <label for="rating-${i}">⭐ Իմ գնահատականը</label>
                    <select id="rating-${i}"
                            onchange="rateDrama(${i}, this.value)">
                        <option value="0">Չգնահատված</option>
                        ${[1, 2, 3, 4, 5]
                          .map(
                            (n) => `
                            <option value="${n}"
                                ${rating === n ? "selected" : ""}>
                                ${n}/5
                            </option>
                        `,
                          )
                          .join("")}
                    </select>
                </div>

                <div class="actions">
                    <button
                        class="${isFavorite ? "selected" : ""}"
                        aria-pressed="${isFavorite}"
                        onclick="toggleFavorite(${i})">
                        ${isFavorite ? "♥ Սիրելի" : "♡ Սիրելի"}
                    </button>

                    <button onclick="openDetails(${i})">
                        Մանրամասն
                    </button>

                    <button
                        class="${isWatched ? "watched" : ""}"
                        aria-pressed="${isWatched}"
                        onclick="toggleWatched(${i})">
                        ${isWatched ? "✓ Դիտած" : "Չդիտած"}
                    </button>
                </div>
            </article>
        `;
    })
    .join("");
}

// Բաժինների փոփոխում
function setView(view) {
  currentView = view;
  search.value = "";
  genre.value = "all";
  year.value = "all";
  render();
}

// Սիրելի դորամաներ
function toggleFavorite(i) {
  const name = dramas[i].name;

  if (favorites.includes(name)) {
    favorites = favorites.filter((item) => item !== name);
  } else {
    favorites.push(name);
  }

  save("favoriteDramas", favorites);
  render();
}

// Դիտած և չդիտած դորամաներ
function toggleWatched(i) {
  const name = dramas[i].name;

  if (watched.includes(name)) {
    watched = watched.filter((item) => item !== name);
  } else {
    watched.push(name);
  }

  save("watchedDramas", watched);
  render();
}

// Գնահատման համակարգ
function rateDrama(i, value) {
  ratings[dramas[i].name] = Number(value);
  save("dramaRatings", ratings);
}

// Մանրամասների պատուհան
function openDetails(i) {
  const drama = dramas[i];

  const trailer =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(drama.name + " Korean drama official trailer");

  document.getElementById("modalContent").innerHTML = `
        <h2>${drama.name}</h2>

        <p>${drama.year} · ${drama.genre.join(" / ")}</p>

        <h3>Գլխավոր դերասաններ</h3>
        <p>${drama.actors}</p>

        <h3>Նկարագրություն</h3>
        <p>${drama.description}</p>

        <a class="trailer"
           href="${trailer}"
           target="_blank"
           rel="noopener noreferrer">
           ▶ Գտնել թրեյլերը
        </a>
    `;

  modal.showModal();
}

// Պատուհանի փակում
function closeDetails() {
  modal.close();
}

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// Պատահական առաջարկ
function randomDrama() {
  const available = getFiltered();

  if (available.length === 0) {
    alert("Այս ֆիլտրերով դորամա չի գտնվել։");
    return;
  }

  const random = available[Math.floor(Math.random() * available.length)];

  openDetails(dramas.indexOf(random));
}

// Լուսավոր և մուգ ռեժիմներ
function applyTheme() {
  document.body.classList.toggle("light", theme === "light");

  document.getElementById("theme").textContent =
    theme === "light" ? "☾ Մուգ ռեժիմ" : "☀ Լուսավոր ռեժիմ";
}

function changeTheme() {
  theme = theme === "dark" ? "light" : "dark";

  save("dramaTheme", theme);
  applyTheme();
}

// Ֆիլտրերի ակտիվացում
search.addEventListener("input", render);
genre.addEventListener("change", render);
year.addEventListener("change", render);

// Կայքի սկզբնական բեռնում
applyTheme();
render();
