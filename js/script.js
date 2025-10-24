document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("messageForm");
  const outName = document.getElementById("outName");
  const outEmail = document.getElementById("outEmail");
  const outPhone = document.getElementById("outPhone");
  const outBirthdate = document.getElementById("outBirthdate");
  const outGender = document.getElementById("outGender");
  const outMessage = document.getElementById("outMessage");
  const outTime = document.getElementById("outTime");
  const userNameSpan = document.getElementById("userName");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const birthdate = document.getElementById("birthdate").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById("messageInput").value.trim();

    const now = new Date();
    const currentTime = now.toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "medium"
    });

    outName.textContent = name || "-";
    outEmail.textContent = email || "-";
    outPhone.textContent = phone || "-";
    outBirthdate.textContent = birthdate || "-";
    outGender.textContent = gender || "-";
    outMessage.textContent = message || "-";
    outTime.textContent = currentTime;

    if (userNameSpan && name) {
      userNameSpan.textContent = name;
    }

    form.reset();
  });
});