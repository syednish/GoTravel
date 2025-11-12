// GoTravel Login Logic
$(document).ready(function(){

  // Handle login form
  $('#loginForm').on('submit', function(e){
    e.preventDefault();

    const username = $('#username').val().trim();
    const password = $('#password').val().trim();

    if(username === "" || password === ""){
      alert("⚠️ Please enter both username and password!");
      return;
    }

    // Simulate login success
    localStorage.setItem('loggedInUser', username);

    // Animate before redirect
    $('.login-card').fadeOut(400, function(){
      window.location.href = "home.html"; // Navigate to home page
    });
  });

});