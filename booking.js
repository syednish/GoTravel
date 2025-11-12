// 🧳 Booking Form Function
$(document).ready(function(){

  $('#bookingForm').on('submit', function(e){
    e.preventDefault();

    const name = $('#fullname').val();
    const dest = $('#destination').val();
    const date = $('#date').val();

    if(name && dest && date){
      alert(`🎉 Thank you ${name}! Your trip to ${dest} on ${date} has been booked successfully! ✈️`);
      $(this)[0].reset();
    } else {
      alert("⚠️ Please complete all required fields before booking.");
    }
  });

  // Cek login
  const user = localStorage.getItem('loggedInUser');
  if(!user){
    window.location.href = "index.html";
  }
});
