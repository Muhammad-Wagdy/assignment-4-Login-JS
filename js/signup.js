let username = document.getElementById('username')
let email = document.getElementById('email')
let password = document.getElementById('password')
let btnSignup = document.getElementById('btnSignup')

let users = []
if (JSON.parse(localStorage.getItem('users') != null)) {
  users = JSON.parse(localStorage.getItem('users'))
}
btnSignup.addEventListener('click',function (e) {
  e.preventDefault()
  addUser()
})

function addUser() {
if (!nameValidation()) {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Username must be 3–20 characters and contain only letters, numbers, or underscores.",
});
  return;
}
if (!emailValidation()) {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Please use a valid Email",
});
  return;
}
if (!passwordValidation()) {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "No Special Characters Please ",
});
  return;
}
if (emailAlreadyExists(email)) {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Email already used",
});
  return
}


  let user = {
    name:username.value,
    email:email.value,
    password:password.value
  }
  users.push(user)
  localStorage.setItem('users',JSON.stringify(users))
  Swal.fire({
  position: "center",
  icon: "success",
  title: "Your Account has been created",
  showConfirmButton: false,
  timer: 1500,
  });
  clearForm()
}

function clearForm() {
  username.value = ''
  email.value = ''
  password.value = ''
}

// same email used check 
function emailAlreadyExists(emailIndex) {
for (let i = 0; i < users.length; i++) {
  if (users[i].email.toLowerCase() === emailIndex.value.toLowerCase()){
    return true
  }
}
  return false
}
// validation
function nameValidation() {
  let regex = /^[a-zA-Z0-9_]{3,20}$/
  if (regex.test(username.value)) {
    username.classList.add("is-valid")
    username.classList.remove("is-invalid")
    return true
  }else{
    username.classList.add("is-invalid")
    username.classList.remove("is-valid")
    return false
  }
}
function emailValidation() {
  let regex = /^\S+@\S+\.\S+$/;
  if (regex.test(email.value)) {
  email.classList.add("is-valid")
  email.classList.remove("is-invalid")
  return true
  }else{
    email.classList.add("is-invalid")
    email.classList.remove("is-valid")
    return false
  }
}
function passwordValidation() {
  let regex =/^(?=.*[A-Za-z]).{6,}$/;
  if (regex.test(password.value)) {
  password.classList.add("is-valid")
  password.classList.remove("is-invalid")
  return true
}else{
  password.classList.add("is-invalid")
  password.classList.remove("is-valid")
  return false
}
}