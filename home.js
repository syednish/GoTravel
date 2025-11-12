// GoTravel JS
$(document).ready(function(){

  // 🔐 Redirect check
  const user = localStorage.getItem('loggedInUser');
  if(!user){
    window.location.href = "index.html";
  }

  // 🏠 Welcome popup
  setTimeout(() => {
    alert(`🌞 Welcome back, ${user || "Traveler"}! Ready to explore?`);
  }, 500);

  // 🚪 Logout button
  $('.logout-btn').on('click', function(){
    localStorage.removeItem('loggedInUser');
    alert("👋 Logged out successfully!");
  });

});