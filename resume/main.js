/* =========================================================
   K S Vandana — Portfolio Interactions
   Uses jQuery for smooth scroll, menu, reveal & validation
   ========================================================= */

$(function () {
  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Mobile hamburger ---------- */
  const $hamburger = $("#hamburger");
  const $navLinks = $("#navLinks");

  $hamburger.on("click", function () {
    $(this).toggleClass("open");
    $navLinks.toggleClass("open");
    const expanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!expanded));
  });

  /* Close mobile menu after clicking a link */
  $(".nav-link").on("click", function () {
    $hamburger.removeClass("open").attr("aria-expanded", "false");
    $navLinks.removeClass("open");
  });

  /* ---------- Smooth scroll (jQuery) ---------- */
  $('a[href^="#"]').on("click", function (e) {
    const target = $(this.hash);
    if (target.length) {
      e.preventDefault();
      $("html, body").animate(
        { scrollTop: target.offset().top - 70 },
        600
      );
    }
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = $("section[id]");
  function setActive() {
    const scrollPos = $(window).scrollTop() + 120;
    sections.each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr("id");
      if (scrollPos >= top && scrollPos < bottom) {
        $(".nav-link").removeClass("active");
        $('.nav-link[href="#' + id + '"]').addClass("active");
      }
    });
  }
  $(window).on("scroll", setActive);
  setActive();

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            setTimeout(() => el.classList.add("in"), i * 60);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Print / Download Resume ---------- */
  $("#printBtn").on("click", function () {
    window.print();
  });

  /* ---------- Contact form validation ---------- */
  const $form = $("#contactForm");
  $form.on("submit", function (e) {
    e.preventDefault();
    let valid = true;

    const $name = $("#cName");
    const $email = $("#cEmail");
    const $msg = $("#cMsg");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Name
    if ($name.val().trim().length < 2) {
      $name.siblings(".err").text("Please enter your name.");
      valid = false;
    } else {
      $name.siblings(".err").text("");
    }

    // Email
    if (!emailRegex.test($email.val().trim())) {
      $email.siblings(".err").text("Enter a valid email address.");
      valid = false;
    } else {
      $email.siblings(".err").text("");
    }

    // Message
    if ($msg.val().trim().length < 10) {
      $msg.siblings(".err").text("Message should be at least 10 characters.");
      valid = false;
    } else {
      $msg.siblings(".err").text("");
    }

    if (valid) {
      $("#formNote").text("✅ Thanks! Your message has been validated. (Connect a backend or Formspree to actually send it.)");
      $form.trigger("reset");
    } else {
      $("#formNote").text("");
    }
  });
});