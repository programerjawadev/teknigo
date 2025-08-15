const login1 = document.getElementById('login1');
const username = document.getElementById('username1');
const usernameErr = document.getElementById('errUsr');
const textUsr = document.getElementById('textErrUsr')
const password = document.getElementById('password1');
const passwordErr = document.getElementById('errPass');
const textPass = document.getElementById('textErrPass');

username.addEventListener('click',()=>{
  usernameErr.classList.remove('border');
  textUsr.classList.add('hidden');
});
password.addEventListener('click',()=>{
  passwordErr.classList.remove('border');
  textPass.classList.add('hidden');
});
login1.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  if (username.value.trim() === '') {
    usernameErr.classList.add('border');
    textUsr.classList.remove('hidden');
    valid = false;
  } if (password.value.trim() === ''){
    passwordErr.classList.add('border');
    textPass.classList.remove('hidden');
  }



  if(valid){
    console.log('status oke ');
  }
});


