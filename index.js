function handleFormSubmit(event) {
  event.preventDefault();
  const userDetails = {
    username: event.target.username.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
  };
  axios
    .post(
      "https://crudcrud.com/api/bef71e07cc424a198ac16e274d176e2a/appointmentData",
      userDetails
    )
    .then((response) => displayUserOnScreen(response.data))
    .catch((error) => console.log(error));

  // Clearing the input fields
  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
}

function displayUserOnScreen(userDetails) {
  const userItem = document.createElement("li");
  userItem.appendChild(
    document.createTextNode(
      `${userDetails.username} - ${userDetails.email} - ${userDetails.phone}`
    )
  );

  const deleteBtn = document.createElement("button");
  deleteBtn.appendChild(document.createTextNode("Delete"));
  userItem.appendChild(deleteBtn);

  const editBtn = document.createElement("button");
  editBtn.appendChild(document.createTextNode("Edit"));
  userItem.appendChild(editBtn);

  const userList = document.querySelector("ul");
  userList.appendChild(userItem);

  deleteBtn.addEventListener("click", ()=>{
    axios.delete("https://crudcrud.com/api/bef71e07cc424a198ac16e274d176e2a/appointmentData/"+userDetails._id)
    .then(()=>{
      userItem.remove();
    })
    .catch((err)=>{
      console.log(error);
    })
  }
  );

  editBtn.addEventListener("click", () => {
    document.getElementById("username").value = userDetails.username;
    document.getElementById("email").value = userDetails.email;
    document.getElementById("phone").value = userDetails.phone;

    axios
        .delete(
            "https://crudcrud.com/api/bef71e07cc424a198ac16e274d176e2a/appointmentData/" +
            userDetails._id
        )
        .then(() => {
            userItem.remove();
        })
        .catch((error) => {
            console.log(error);
        });
  });
}

 function getUsers() {
  axios.get("https://crudcrud.com/api/bef71e07cc424a198ac16e274d176e2a/appointmentData")
    .then((res) => {
      res.data.forEach((user) => {
        displayUserOnScreen(user);
      });
    })
    .catch((err) => {
      console.log(err)
    });
};
window.addEventListener("DOMContentLoaded",getUsers);