const search = document.getElementById("searchBtn");
const box = document.getElementById("box");
const input = document.getElementById("username");
const tect = document.getElementById("text");
const display = document.getElementById("display");

search.addEventListener("click",()=>{
    const username = input.value;


    if(username){
        typinginput(username);

    }
    else{
        display.innerHTML = `<p class=error-message> Please Enter a Github User Name </p>`
    }
});


function typinginput(username){
    display.innerHTML = '<p>searching Your Request Please Have Some Patience we are Loading... </p>';


fetch('https://api.github.com/users/'+ username)
.then(function(response){

    if(!response.ok){
        throw new Error("Github user" + username + "is Not Found..");
    }

    return response.json();



}).then(function(data){

    showprofile(data);
}).catch(function(error){
  display.innerHTML =  `<p style="color:red;">Error: ${error.message}</p>`

});

}

function showprofile(profile){
    let showname = profile.name;
    if(!showname){
        showname = profile.login;
    }

    let biotext = profile.bio;
    if(!biotext) {
        biotext = 'Bio Is Not avaialable.';
    }


    let profilecard = '<div class ="profile-card">' + '<img src="' + profile.avatar_url + '" alt="' + showname + '\'s avatar">'
'\'s avatar">' + '<div class="info">' + '<h2>' + showname + '</h2>' + '<p>' + biotext +  '</p>';



    if(profile.location){
        profilecard += '<p> <b> Website </b> <a href="' + profile.blog + '"target="_blank">' + profile.blog + '</a> </p>';


    }

    profilecard += '<p> <b> Public repos: </b>' + profile.public_repos + '</p>' + '<p> <b> Followers: </b>' + profile.followers + '</p>' + '<p> <b> Followings: </b>' + profile.following + '</p>' + 

    '<p> <a href =" ' + profile.html_url+"?s=200" + ' " target="_blank" class="github"> View Profile on Github </a></p>' 

    + '</div> '  + '</div>';


    display.innerHTML = profilecard;
}




