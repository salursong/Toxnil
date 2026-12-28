(function () {
  var contact = window.TOXNIL_CONTACT || {};
  var email = (contact.email || "").trim();
  var whatsapp = (contact.whatsapp || "").replace(/\D/g, "");
  var form = document.getElementById("enquiry-form");
  var status = document.getElementById("form-status");
  var byWhatsapp = document.getElementById("send-whatsapp");
  var byEmail = document.getElementById("send-email");

  byWhatsapp.hidden = !whatsapp;
  byEmail.hidden = !email;
  document.getElementById("contact-missing").hidden = Boolean(whatsapp || email);
  form.hidden = !(whatsapp || email);

  // Show the same details as plain links, for people who prefer not to use the form.
  var direct = document.getElementById("contact-direct");
  function addLink(label, href, text) {
    var line = document.createElement("p");
    var link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    line.append(label + ": ", link);
    direct.append(line);
  }
  if (whatsapp) addLink("WhatsApp", "https://wa.me/" + whatsapp, "+" + whatsapp.replace(/^91(\d{5})(\d{5})$/, "91 $1 $2"));
  if (email) addLink("Email", "mailto:" + email, email);

  // "Ask about this product" links choose that product in the form.
  document.querySelectorAll("[data-product]").forEach(function (link) {
    link.addEventListener("click", function () {
      form.elements.product.value = link.dataset.product;
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim();
    var message = f.message.value.trim();
    var text = [
      "Hello TOXNIL,",
      "",
      message,
      "",
      "Enquiry type: " + f.type.value,
      "Product: " + f.product.value,
      "Name: " + name,
      "City and country: " + (f.place.value.trim() || "not given")
    ].join("\n");

    // Pressing Enter in a field submits with the first visible button.
    var useEmail = event.submitter ? event.submitter === byEmail : !whatsapp;
    if (useEmail) {
      window.location.href = "mailto:" + email +
        "?subject=" + encodeURIComponent("TOXNIL enquiry: " + f.product.value) +
        "&body=" + encodeURIComponent(text);
      status.textContent = "Your email app should open with the enquiry filled in. Press send there to finish.";
    } else {
      window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      status.textContent = "WhatsApp should open with the enquiry filled in. Press send there to finish.";
    }
  });
})();
