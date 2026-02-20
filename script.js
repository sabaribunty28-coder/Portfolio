console.log("✅ script.js loaded successfully");

/* ================================
   STAGGERED REVEAL SYSTEM
   (UNCHANGED FROM YOUR ORIGINAL)
================================ */
document.addEventListener("DOMContentLoaded", () => {

  const groups = document.querySelectorAll(".reveal-group");

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const items = entry.target.querySelectorAll(".reveal-item");
          items.forEach((item, idx) => {
            item.style.transitionDelay = `${idx * 0.08}s`;
            item.classList.add("show");
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    groups.forEach(g => obs.observe(g));
  } else {
    document
      .querySelectorAll(".reveal-item")
      .forEach(i => i.classList.add("show"));
  }

  /* ================================
     PROFILE PHOTO FALLBACK
  ================================ */
  const profile = document.getElementById("profilePhoto");
  if (profile) {
    profile.onerror = () => {
      profile.src = "assets/profile-placeholder1.png";
    };
  }

  /* ================================
     PROJECT MODAL SYSTEM
     (ADDITIVE + SAFE)
  ================================ */

  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = modal ? modal.querySelector(".close") : null;

  /* ❗ Do NOT return / exit — keep page alive */
  if (!modal || !modalBody) {
    console.warn("⚠️ Modal container not found");
  }

  /* 🔑 Keys MUST match data-modal in HTML */
  const projectData = {
    UHF: `
      <h3>UHF – Fixed Reader (Wagon Tracking)</h3>
      <img src="assets/UHF-0.png" alt="UHF Reader">
      <p>
        Industrial UHF RFID fixed reader firmware designed for
        railway wagon tracking and logistics automation.
      </p>
      <p>
        <strong>Technologies:</strong>  UHF Reader, Embedded C, Industrial IoT
      </p>
    `,
    POD: `
      <h3>POD – Harvest POD Water Heating Controller</h3>
      <img src="assets/POD.png" alt="POD Controller">
      <p>
        Embedded controller firmware for intelligent water heating systems,
        handling sensor inputs, safety logic, and power control.
      </p>
    `,
    HFReader: `
      <h3>HF Tags Reader – I²C / Modbus</h3>
      <img src="assets/HFReader.png" alt="HF RFID Reader">
      <p>
        Compact HF RFID reader firmware with I²C and Modbus interfaces
        for industrial identification systems.
      </p>
    `,
    ev: `
      <h3>EV Charging Station Controller</h3>
      <img src="assets/ev-0.png" alt="EV Charging Controller">
      <p>
        Embedded controller firmware for EV charging stations,
        handling charging logic, safety monitoring, and backend communication.
        <br><strong>Technologies:</strong> Embedded C, Power Control, Quectel 4G, OCPP
      </p>
    `,
    kirby: `
      <h3>Indoor Air Quality Monitor</h3>
      <img src="assets/Kirby-0.png" alt="Indoor Air Quality Monitor">
      <p>
        Low-power indoor air quality monitoring device measuring
        CO₂, TVOC, temperature, and humidity with wireless connectivity.
      </p>
    `,
    Loadcell: `
      <h3>Digital Loadcell Interface – EtherCAT</h3>
      <img src="assets/Loadcell.png" alt="Digital Loadcell">
      <p>
        High-precision digital loadcell firmware implemented as
        an EtherCAT slave with deterministic real-time communication.
      </p>
    `,
    rail: `
      <h3>Automatic Coupling Controller</h3>
      <img src="assets/rail-1.png" alt="Automatic Coupling Controller">
      <p>
        Embedded control system for automatic coupling mechanisms used in
        train, tram, bus, and aircraft gangway applications.
      </p>
    `
  };

  /* ================================
     OPEN MODAL (EVENT DELEGATION)
  ================================ */
  document.addEventListener("click", e => {
    const card = e.target.closest(".project-card");
    if (!card || !modal || !modalBody) return;

    const key = card.dataset.modal;
    if (!projectData[key]) return;

    modalBody.innerHTML = projectData[key];
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  });

  /* ================================
     CLOSE MODAL
  ================================ */
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }

  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && modal.style.display === "flex") {
      closeModal();
    }
  });

  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

});
