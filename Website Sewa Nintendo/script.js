const scheduleContainer =
document.getElementById("schedule-list");

const adminContainer =
document.getElementById("adminScheduleList");

let bookings = JSON.parse(
  localStorage.getItem("bookings")
) || {};

function generateSchedules(){

  if(scheduleContainer){

    scheduleContainer.innerHTML = "";

    const today = new Date();

    for(let i = 0; i < 30; i++){

      const currentDate = new Date();

      currentDate.setDate(
        today.getDate() + i
      );

      const formatted =
        currentDate.toISOString().split("T")[0];

      const options = {
        day:"numeric",
        month:"long",
        year:"numeric",
      };

      const displayDate =
        currentDate.toLocaleDateString(
          "id-ID",
          options
        );

      const data = bookings[formatted] || {
        nintendo:"Ready",
        playbox:"Ready",
      };

      const card =
        document.createElement("div");

      card.classList.add("schedule-card");

      card.innerHTML = `
        <h3>${displayDate}</h3>

        <p>
          Nintendo OLED :
          <span class="${
            data.nintendo === "Ready"
            ? "available"
            : "booked"
          }">
            ${data.nintendo}
          </span>
        </p>

        <p>
          Playbox :
          <span class="${
            data.playbox === "Ready"
            ? "available"
            : "booked"
          }">
            ${data.playbox}
          </span>
        </p>
      `;

      scheduleContainer.appendChild(card);
    }
  }
}

function generateAdminSchedule(){

  if(adminContainer){

    adminContainer.innerHTML = "";

    const today = new Date();

    for(let i = 0; i < 30; i++){

      const currentDate = new Date();

      currentDate.setDate(
        today.getDate() + i
      );

      const formatted =
        currentDate.toISOString().split("T")[0];

      const options = {
        day:"numeric",
        month:"long",
        year:"numeric",
      };

      const displayDate =
        currentDate.toLocaleDateString(
          "id-ID",
          options
        );

      if(!bookings[formatted]){
        bookings[formatted] = {
          nintendo:"Ready",
          playbox:"Ready",
        };
      }

      const card =
        document.createElement("div");

      card.classList.add("schedule-card");

      card.innerHTML = `
        <h3>${displayDate}</h3>

        <p>Nintendo OLED</p>

        <button
          class="toggle-btn ${
          bookings[formatted].nintendo === "Ready"
          ? "ready"
          : "booked"
          }"
          onclick="toggleStatus(
            '${formatted}',
            'nintendo'
          )"
        >
          ${bookings[formatted].nintendo}
        </button>

        <br><br>

        <p>Playbox</p>

        <button
          class="toggle-btn ${
          bookings[formatted].playbox === "Ready"
          ? "ready"
          : "booked"
            }"
          onclick="toggleStatus(
            '${formatted}',
            'playbox'
          )"
        >
          ${bookings[formatted].playbox}
        </button>
      `;

      adminContainer.appendChild(card);
    }
  }
}

function toggleStatus(date, product){

  bookings[date][product] =
    bookings[date][product] === "Ready"
    ? "Booked"
    : "Ready";

  localStorage.setItem(
    "bookings",
    JSON.stringify(bookings)
  );

  generateSchedules();
  generateAdminSchedule();
}

generateSchedules();
generateAdminSchedule();

function sendWhatsApp(){

  const nama =
    document.getElementById("nama").value;

  const nomor =
    document.getElementById("nomor").value;

  const paket =
    document.getElementById("paket").value;

  const tanggal =
    document.getElementById("tanggal").value;

  const durasi =
    document.getElementById("durasi").value;

  const alamat =
    document.getElementById("alamat").value;

  if(
    nama === "" ||
    nomor === "" ||
    paket === "" ||
    tanggal === "" ||
    durasi === "" ||
    alamat === ""
  ){
    alert("Semua data wajib diisi!");
    return;
  }

  const message =
`Halo Admin Star Game

Saya ingin booking rental.

Nama : ${nama}
No WhatsApp : ${nomor}
Paket : ${paket}
Tanggal Sewa : ${tanggal}
Durasi : ${durasi}
Alamat : ${alamat}`;

  const url =
`https://wa.me/6287811030777?text=${encodeURIComponent(message)}`;

  window.open(url,"_blank");
}

// =========================
// WEBSITE SETTINGS
// =========================

function saveWebsiteData(){

  const logoFile =
    document.getElementById(
      "logoInput"
    ).files[0];

  const heroFile =
    document.getElementById(
      "heroInput"
    ).files[0];

  const nintendoFile =
    document.getElementById(
      "nintendoImage"
    ).files[0];

  const playboxFile =
    document.getElementById(
      "playboxImage"
    ).files[0];

  const data = JSON.parse(
    localStorage.getItem("websiteData")
  ) || {};

  // PRICE
  data.nintendoPrice =
    document.getElementById(
      "nintendoPrice"
    ).value;

  data.playboxPrice =
    document.getElementById(
      "playboxPrice"
    ).value;

  // LOGO
  if(logoFile){

    const reader = new FileReader();

    reader.onload = function(e){

      data.logo = e.target.result;

      localStorage.setItem(
        "websiteData",
        JSON.stringify(data)
      );
    };

    reader.readAsDataURL(logoFile);
  }

  // HERO
  if(heroFile){

    const reader = new FileReader();

    reader.onload = function(e){

      data.hero = e.target.result;

      localStorage.setItem(
        "websiteData",
        JSON.stringify(data)
      );
    };

    reader.readAsDataURL(heroFile);
  }

  // NINTENDO
  if(nintendoFile){

    const reader = new FileReader();

    reader.onload = function(e){

      data.nintendoImage =
        e.target.result;

      localStorage.setItem(
        "websiteData",
        JSON.stringify(data)
      );
    };

    reader.readAsDataURL(
      nintendoFile
    );
  }

 // PLAYBOX
if(playboxFile){

  if(playboxFile.size > 2000000){

    alert(
      "Gambar Playbox terlalu besar!"
    );

    return;
  }

  const reader = new FileReader();

  reader.onload = function(e){

    data.playboxImage =
      e.target.result;

    localStorage.setItem(
      "websiteData",
      JSON.stringify(data)
    );
  };

  reader.readAsDataURL(
    playboxFile
  );
}

  localStorage.setItem(
    "websiteData",
    JSON.stringify(data)
  );

  alert("Website berhasil diupdate!");
}

function loadWebsiteData(){

  const data = JSON.parse(
    localStorage.getItem("websiteData")
  );

  if(!data) return;

  // LOGO
  const logo =
    document.getElementById("websiteLogo");

  if(logo && data.logo){
    logo.src = data.logo;
  }

  // HERO
  const hero =
    document.getElementById("heroBanner");

  if(hero && data.hero){
    hero.src = data.hero;
  }

  // NINTENDO IMAGE
  const nintendoImg =
    document.getElementById("nintendoImg");

  if(nintendoImg && data.nintendoImage){
    nintendoImg.src =
      data.nintendoImage;
  }

  // PLAYBOX IMAGE
  const playboxImg =
  document.getElementById("playboxImg");

  if(playboxImg){
    playboxImg.src =
    "gambar/contoh playbox.png";
  }

  // NINTENDO PRICE
  const nintendoPrice =
    document.getElementById(
      "nintendoPriceText"
    );

  if(
    nintendoPrice &&
    data.nintendoPrice
  ){
    nintendoPrice.innerHTML =
      `Rp ${data.nintendoPrice} / hari`;
  }

  // PLAYBOX PRICE
  const playboxPrice =
    document.getElementById(
      "playboxPriceText"
    );

  if(
  playboxPrice &&
  data.playboxPrice
    ){
  playboxPrice.innerHTML =
    `Rp ${data.playboxPrice} / hari`;
    }

}

loadWebsiteData();



