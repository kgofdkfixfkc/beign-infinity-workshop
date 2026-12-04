var users =[
    {
        "name": "Satheesh",
        "gender": "Male",
        "image": "john.png" 

    },
    {
        "name": "shailaja",
        "gender": "Female",
        "image": "jane.png"

    }

]
var cuId=0;
function toggleUser(){
    cuId= (cuId + 1) % users.length;
    var userImage =  document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");     

    userImage.src = users[cuId].image;
    userName.innerHTML = users[cuId].name;
    userGender.innerHTML = users[cuId].gender;  

}
function randomUser(){
    fetch('https://randomuser.me/api/') //api path
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage =  document.getElementById("user-image");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender"); 
        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;  
    })
    .catch(function(err){
        console.log(err);
    })
}