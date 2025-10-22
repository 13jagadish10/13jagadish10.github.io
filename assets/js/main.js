/**
 * Template Name: iPortfolio
 * Updated: Jan 29 2024 with Bootstrap v5.3.2
 * Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */

// Helper function for loading certificates data
function loadCertificates() {
  const certificatesContainer = document.getElementById("certificates");
  if (certificatesContainer && certificatesData) {
    certificatesContainer.innerHTML = "";
    certificatesData.forEach((cert) => {
      const certItem = document.createElement("div");
      certItem.classList.add("card", `text-${cert.text}`, `bg-${cert.bg}`, "mb-3");
      certItem.style.maxWidth = "15rem";
      certItem.style.display = "inline-block";
      certItem.style.margin = "10px";

      certItem.innerHTML = `
        <div class="card-header">${cert.title}</div>
        <div class="card-body">
          <h5 class="card-title">${cert.subTitle}</h5>
          <p class="card-text">${cert.description}</p>
        </div>
        ${
          cert.certificateURL
            ? `<a href="${cert.certificateURL}" data-gallery="certificateGallery" class="certificate-lightbox text-${cert.text}" title="View Certificate">
                 <i class="bx bx-show"></i>
               </a>`
            : ""
        }
      `;

      certificatesContainer.appendChild(certItem);
    });
  }
}

loadCertificates();


(function () {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim();
    if (all) {
      return [...document.querySelectorAll(el)];
    } else {
      return document.querySelector(el);
    }
  };

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all);
    if (selectEl) {
      if (all) {
        selectEl.forEach((e) => e.addEventListener(type, listener));
      } else {
        selectEl.addEventListener(type, listener);
      }
    }
  };

  /**
   * Easy on scroll event listener
   */
  const onscroll = (el, listener) => {
    el.addEventListener("scroll", listener);
  };

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select("#navbar .scrollto", true);
  const navbarlinksActive = () => {
    let position = window.scrollY + 200;
    navbarlinks.forEach((navbarlink) => {
      if (!navbarlink.hash) return;
      let section = select(navbarlink.hash);
      if (!section) return;
      if (
        position >= section.offsetTop &&
        position <= section.offsetTop + section.offsetHeight
      ) {
        navbarlink.classList.add("active");
      } else {
        navbarlink.classList.remove("active");
      }
    });
  };
  window.addEventListener("load", navbarlinksActive);
  onscroll(document, navbarlinksActive);

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop;
    window.scrollTo({
      top: elementPos,
      behavior: "smooth",
    });
  };

  /**
   * Back to top button
   */
  let backtotop = select(".back-to-top");
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add("active");
      } else {
        backtotop.classList.remove("active");
      }
    };
    window.addEventListener("load", toggleBacktotop);
    onscroll(document, toggleBacktotop);
  }

  /**
   * Mobile nav toggle
   */
  on("click", ".mobile-nav-toggle", function (e) {
    select("body").classList.toggle("mobile-nav-active");
    this.classList.toggle("bi-list");
    this.classList.toggle("bi-x");
  });

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on(
    "click",
    ".scrollto",
    function (e) {
      if (select(this.hash)) {
        e.preventDefault();

        let body = select("body");
        if (body.classList.contains("mobile-nav-active")) {
          body.classList.remove("mobile-nav-active");
          let navbarToggle = select(".mobile-nav-toggle");
          navbarToggle.classList.toggle("bi-list");
          navbarToggle.classList.toggle("bi-x");
        }
        scrollto(this.hash);
      }
    },
    true
  );

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener("load", () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash);
      }
    }
  });

  /**
   * Hero type effect
   */
  const typed = select(".typed");
  if (typed) {
    let typed_strings = typed.getAttribute("data-typed-items");
    typed_strings = typed_strings.split(",");
    new Typed(".typed", {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
    });
  }

  /**
   * Skills animation
   */
  let skilsContent = select(".skills-content");
  if (skilsContent) {
    new Waypoint({
      element: skilsContent,
      offset: "80%",
      handler: function (direction) {
        let progress = select(".progress .progress-bar", true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute("aria-valuenow") + "%";
        });
      },
    });
  }

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener("load", () => {
    let portfolioContainer = select(".portfolio-container");
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: ".portfolio-item",
      });

      let portfolioFilters = select("#portfolio-flters li", true);

      on(
        "click",
        "#portfolio-flters li",
        function (e) {
          e.preventDefault();
          portfolioFilters.forEach(function (el) {
            el.classList.remove("filter-active");
          });
          this.classList.add("filter-active");

          portfolioIsotope.arrange({
            filter: this.getAttribute("data-filter"),
          });
          portfolioIsotope.on("arrangeComplete", function () {
            AOS.refresh();
          });
        },
        true
      );
    }
  });

  /**
   * Initiate portfolio lightbox
   */
  const portfolioLightbox = GLightbox({
    selector: ".portfolio-lightbox",
  });

  /**
   * Initiate cetificate lightbox
   */
  const certificateLightbox = GLightbox({
    selector: ".certificate-lightbox",
  });

  /**
   * Portfolio details slider
   */
  new Swiper(".portfolio-details-slider", {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
  });

  /**
   * Testimonials slider
   */
  new Swiper(".testimonials-slider", {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    slidesPerView: "auto",
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20,
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });

  /**
   * Animation on scroll
   */
  window.addEventListener("load", () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();
})();

// Helper function to handle contact form submission
const handleContactFormSubmit = async (e) => {
  e.preventDefault();

  const form = e.target;
  const WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbwR5vCeTMlwMCg9JztYb9jvrPp2_F4h2NOcuMkv71K8tZD7xpYee-DMTjTsvYchfAH6mA/exec";
  const SECRET_TOKEN = "the_random_secret_here_1234567";

  // Show loader and hide messages
  form.querySelector(".loading")?.classList.add("d-block");
  form.querySelector(".error-message")?.classList.remove("d-block");
  form.querySelector(".sent-message")?.classList.remove("d-block");

  const fd = new FormData(form);
  const payload = Object.fromEntries(fd.entries());
  payload.token = SECRET_TOKEN;

  // Convert to x-www-form-urlencoded
  const body = new URLSearchParams(payload).toString();

  try {
    const res = await fetch(WEB_APP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body,
    });

    const json = await res.json();

    // Hide loader
    form.querySelector(".loading")?.classList.remove("d-block");

    if (json.status === "success") {
      form.querySelector(".sent-message")?.classList.add("d-block");
      form.reset();
    } else {
      displayError(form, json.message || "Submission failed!");
    }
  } catch (err) {
    form.querySelector(".loading")?.classList.remove("d-block");
    displayError(form, "Network error: " + err.message);
  }
};

// Helper function for showing errors
function displayError(form, message) {
  const errorBox = form.querySelector(".error-message");
  if (errorBox) {
    errorBox.innerHTML = message;
    errorBox.classList.add("d-block");
  } else {
    alert(message); // fallback if no error-message div exists
  }
}


