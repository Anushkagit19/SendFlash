const form = document.getElementById("send-form");

const emailInput = document.getElementById("email");
const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const messageInput = document.getElementById("message");

const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("status");

function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
  statusEl.hidden = false;
}

function clearStatus() {
  statusEl.hidden = true;
  statusEl.textContent = "";
  statusEl.className = "status";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  clearStatus();

  const email = emailInput.value.trim();
  const name = nameInput.value.trim();
  const role = roleInput.value.trim();
  const message = messageInput.value.trim();

  if (!email) {
    showStatus(
      "Please enter an HR email address.",
      "error"
    );
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {

    const response = await fetch(
      API_BASE_URL,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email: email,
          name: name,
          role: role,
          message: message
        })
      }
    );

    const data =
      await response.json().catch(() => ({}));

    if (!response.ok) {

      showStatus(
        data.error ||
        "Something went wrong.",
        "error"
      );

      return;
    }

    if (data.success) {

      showStatus(
        "Resume sent successfully! 🚀",
        "success"
      );

      form.reset();

    } else {

      showStatus(
        data.error ||
        "Something went wrong.",
        "error"
      );

    }

  }

  catch (err) {

    showStatus(
      "Unable to connect to FlashSend.",
      "error"
    );

  }

  finally {

    submitBtn.disabled = false;

    submitBtn.textContent =
      "Send Resume";

  }

});