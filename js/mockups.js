/*
 * Hand-built phone screens for projects that need more than the generic
 * mockup. A project opts in with `mockup: "<key>"` in data.js.
 * phone() returns the main screen; phone(true) returns a second screen
 * shown in the case-study modal.
 */

window.OZ_MOCKUPS = {
  // dSpree (client: Pixlo AB), recreated in dark theme. Poster art is
  // illustrative; titles are placeholders, not real catalogue items.
  dspree: {
    posters: [
      { t: "Northern Lights", g: "linear-gradient(160deg,#0f766e,#1e1b4b 60%,#0b0b12)" },
      { t: "Fjord Run", g: "linear-gradient(160deg,#1d4ed8,#0f172a 70%)" },
      { t: "The Last Ferry", g: "linear-gradient(160deg,#b45309,#3f1d0b 70%)" },
      { t: "Midnight Sun", g: "linear-gradient(160deg,#f59e0b,#b91c1c 60%,#1c0a0a)" },
      { t: "Snowbound", g: "linear-gradient(160deg,#94a3b8,#1e293b 70%)" },
      { t: "Harbour Nights", g: "linear-gradient(160deg,#7c3aed,#1e1030 70%)" },
    ],

    phone(alt = false) {
      return `
      <div class="phone ds" style="--c1:#e11d2e;--c2:#f59e0b">
        <div class="phone__screen ds__screen">
          ${alt ? this.detail() : this.home()}
        </div>
      </div>`;
    },

    poster(p, cls = "") {
      return `<div class="ds__poster ${cls}" style="background:${p.g}"><span>${p.t}</span></div>`;
    },

    home() {
      const row = (items) => `<div class="ds__row">${items.map((p) => this.poster(p)).join("")}</div>`;
      return `
          <div class="ds__bar"><i class="ds__menu"></i><b class="ds__word">dspree</b><i class="ds__search"></i></div>
          <div class="ds__hero" style="background:${this.posters[0].g}">
            <small>NEW SEASON</small>
            <b>Northern Lights</b>
            <span>Drama · 8 episodes</span>
            <div class="ds__dots"><i class="on"></i><i></i><i></i></div>
          </div>
          <div class="ds__label">Continue watching <em>See all</em></div>
          ${row(this.posters.slice(1, 4))}
          <div class="ds__label">Popular in Norway <em>See all</em></div>
          ${row(this.posters.slice(3, 6))}
          <div class="ds__label">Documentaries <em>See all</em></div>
          ${row([this.posters[4], this.posters[0], this.posters[2]])}
          <div class="ds__label">New this week <em>See all</em></div>
          ${row([this.posters[5], this.posters[1], this.posters[3]])}`;
    },

    detail() {
      const p = this.posters[1];
      return `
          <div class="ds__bar"><i class="ds__back"></i><b>Fjord Run</b><span class="ds__lang">NB</span></div>
          <div class="ds__backdrop" style="background:${p.g}"></div>
          <div class="ds__info">
            ${this.poster(p, "ds__poster--lg")}
            <div>
              <b>Fjord Run</b>
              <small>Thriller / Drama</small>
              <small>2024 · 1h 48m</small>
              <small>Norsk (bokmål)</small>
              <span class="ds__stars">★★★★☆</span>
            </div>
          </div>
          <div class="ds__actions"><b>▶ Play</b><span>+ My List</span></div>
          <p class="ds__syn"><em>Synopsis:</em> A ferry pilot races the winter storm along the western fjords to bring her brother home before the roads close.</p>
          <p class="ds__credits"><em>Med:</em> Ingrid Solberg, Mats Haugen</p>
          <p class="ds__credits"><em>Produksjon:</em> Vestland Film</p>
          <div class="ds__label">More like this <em>See all</em></div>
          <div class="ds__row">${[this.posters[0], this.posters[5], this.posters[2]].map((q) => this.poster(q)).join("")}</div>`;
    },
  },

  // Filmbib (client: Pixlo AB), recreated in dark theme with the app's
  // Norwegian UI labels. Film titles and art are placeholders.
  filmbib: {
    films: [
      { t: "Vinterlys", d: "En ung fotograf følger lyset gjennom en lang vinter i Finnmark.", g: "linear-gradient(160deg,#9fd3dc,#1f4e5a 70%)" },
      { t: "Havet i oss", d: "Dokumentar om tre generasjoner fiskere på Lofoten.", g: "linear-gradient(160deg,#2563eb,#0c1a2e 70%)" },
      { t: "Nordavind", d: "To søsken møtes igjen etter ti år, på gården der alt startet.", g: "linear-gradient(160deg,#c2410c,#2b1208 70%)" },
      { t: "Byen sover", d: "Kortfilm om nattarbeidere i Oslo sentrum.", g: "linear-gradient(160deg,#7c3aed,#160d2b 70%)" },
      { t: "Siste tog", d: "En pendler og en konduktør på nattoget mot Bergen.", g: "linear-gradient(160deg,#eab308,#3a2a05 70%)" },
      { t: "Fjellet", d: "Arkitektur og natur møtes i en hytte over tregrensen.", g: "linear-gradient(160deg,#64748b,#111827 70%)" },
      { t: "Lysår", d: "En ungdomsskoleklasse lager sin første film sammen.", g: "linear-gradient(160deg,#db2777,#2a0a1a 70%)" },
      { t: "Stille vann", d: "Dokumentar om livet ved Mjøsa gjennom fire årstider.", g: "linear-gradient(160deg,#0d9488,#062421 70%)" },
    ],

    phone(alt = false) {
      return `
      <div class="phone fb" style="--c1:#2f8a9c;--c2:#9fd3dc">
        <div class="phone__screen fb__screen">
          ${alt ? this.search() : this.home()}
        </div>
      </div>`;
    },

    home() {
      const card = (f) => `
        <div class="fb__film"><div class="fb__art" style="background:${f.g}"><i class="fb__play"></i></div><span>${f.t}</span></div>`;
      return `
          <div class="fb__bar"><i class="fb__menu"></i><b class="fb__word"><img src="assets/filmbib/icon.png" alt="" />Filmbib</b><i class="fb__search"></i></div>
          <div class="fb__banner" style="background:${this.films[0].g}">
            <b>Vinterlys</b><span>Ny dokumentar · 2026</span>
          </div>
          <div class="fb__dots"><i></i><i></i><i class="on"></i><i></i><i></i><i></i></div>
          <div class="fb__label">NYHETER <em>Se alt</em></div>
          <div class="fb__row">${this.films.slice(1, 4).map(card).join("")}</div>
          <div class="fb__label">ARKITEKTER OG ARKITEKTUR <em>Se alt</em></div>
          <div class="fb__row">${this.films.slice(3, 6).map(card).join("")}</div>
          <div class="fb__label">KORTFILM <em>Se alt</em></div>
          <div class="fb__row">${[this.films[6], this.films[2], this.films[4]].map(card).join("")}</div>
          <div class="fb__label">DOKUMENTAR <em>Se alt</em></div>
          <div class="fb__row">${[this.films[7], this.films[1], this.films[0]].map(card).join("")}</div>`;
    },

    search() {
      const rows = this.films
        .map((f) => `<li><div class="fb__thumb" style="background:${f.g}"></div><div><b>${f.t}</b><small>${f.d}</small></div><i></i></li>`)
        .join("");
      return `
          <div class="fb__bar"><i class="fb__back"></i><div class="fb__field">Søk etter filmer</div></div>
          <div class="fb__count">${this.films.length} treff</div>
          <ul class="fb__results">${rows}</ul>`;
    },
  },
};
