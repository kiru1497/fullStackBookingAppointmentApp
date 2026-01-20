const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop page reload

  const formData = new FormData(form);

  const userData = {
    userName: formData.get("userName"),
    email: formData.get("email"),
    phoneNumber: formData.get("phoneNumber")
  };

  try {
    const response = await fetch("/add-user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });

    const user = await response.json();

    // remove "No appointments yet" if it exists
    if (userList.children.length === 1 && userList.children[0].innerText.includes("No appointments")) {
      userList.innerHTML = "";
    }

    // add new user to list
    const li = document.createElement("li");
    li.textContent = `${user.userName} | ${user.email} | ${user.phoneNumber}`;
    userList.appendChild(li);

    form.reset();
  } catch (error) {
    console.error("Error submitting form:", error);
  }
});
