let email = document.getElementById('email')
let password = document.getElementById('password')
let btnLogin = document.getElementById('btnLogin')

let users = []
if (JSON.parse(localStorage.getItem('users') != null)) {
  users = JSON.parse(localStorage.getItem('users'))
}

btnLogin.addEventListener('click',function (e) {
  e.preventDefault()
  userLogin()
})

// check and send the login info to the local storage
function userLogin() {
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email.value && users[i].password === password.value) {
      Swal.fire({
      icon: "success",
      title: "Welcome",
      text: `Hello ${users[i].name}`,
      showConfirmButton: false,
      timer: 1500,
    });
    localStorage.setItem('userLogin',JSON.stringify(users[i]))
    setTimeout(function () {
      location.href = 'home.html'
    },1500)
    return
  }    
  }
  Swal.fire({
    icon: "error",
    title: "Invalid login",
    text: "Email or password is incorrect",
  });
}