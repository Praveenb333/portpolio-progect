const patientForm = document.getElementById("patientForm");
const consultForm = document.getElementById("consultForm");
const requestList = document.getElementById("requestList");

patientForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(patientForm);
  const patientName = formData.get("name").trim();
  document.getElementById("registrationMessage").textContent =
    `Demo registration completed for ${patientName}. No medical data was uploaded.`;
  patientForm.reset();
});

consultForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(consultForm);
  const patient = formData.get("patient").trim();
  const reason = formData.get("reason").trim();

  const emptyMessage = requestList.querySelector(".empty");
  if (emptyMessage) emptyMessage.remove();

  const item = document.createElement("li");
  const title = document.createElement("strong");
  title.textContent = `${patient}: `;
  const details = document.createTextNode(reason);
  item.append(title, details);
  requestList.appendChild(item);

  document.getElementById("consultMessage").textContent =
    "Demo consultation request added in this browser.";
  consultForm.reset();
});
