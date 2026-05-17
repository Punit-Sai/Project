function show(){

  let gender = document.querySelector('input[name="gender"]:checked');

  let hobby = document.querySelector('input[type="checkbox"]:checked');

  if(!gender){
    document.getElementById("result").innerText = "Select Gender";
    return;
  }

  let g = gender.value;
  let h = hobby ? hobby.value : "None";

  document.getElementById("result").innerText =
    `Gender: ${g}, Hobby: ${h}`;
}