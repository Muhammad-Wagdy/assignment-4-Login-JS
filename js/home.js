let btnLogout = document.getElementById('btnLogout')
let username = document.getElementById('username')

let user = JSON.parse(localStorage.getItem('userLogin'))

if (!user) {
  location.href = 'signin.html'
}else{
  username.innerHTML = user.name
}
btnLogout.addEventListener('click',function () {
  localStorage.removeItem('userLogin')
  location.href = 'index.html'
})