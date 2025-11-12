// 📸 Gallery Lightbox Function
$(document).ready(function(){

  // Klik gambar -> buka lightbox
  $('.gallery-img').on('click', function(){
    const src = $(this).attr('src');
    $('#lightbox-img').attr('src', src);
    $('#lightbox').fadeIn();
  });

  // Tutup lightbox bila tekan 'X' atau luar gambar
  $('.close, #lightbox').on('click', function(e){
    if (e.target !== $('#lightbox-img')[0]) {
      $('#lightbox').fadeOut();
    }
  });

  // Cek login supaya tak boleh masuk terus
  const user = localStorage.getItem('loggedInUser');
  if(!user){
    window.location.href = "index.html";
  }
});