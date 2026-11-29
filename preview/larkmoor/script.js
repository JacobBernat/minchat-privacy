// Larkmoor site interactions
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  var count = 0;
  var status = document.getElementById("bag-status");
  var buttons = document.querySelectorAll(".add-btn");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      count += 1;
      if (status) {
        status.textContent = btn.getAttribute("data-name") + " added. You have " +
          count + (count === 1 ? " item" : " items") + " in your bag.";
      }
    });
  });

  var form = document.getElementById("signup");
  var message = document.getElementById("signup-message");
  if (form && message) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = document.getElementById("email").value;
      message.textContent = "Thank you! " + email + " is now on the Larkmoor list.";
      form.reset();
    });
  }
});
