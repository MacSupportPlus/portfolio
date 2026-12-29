jQuery(function($){
  var i=0,s=$('.slide');
  setInterval(function(){s.eq(i).removeClass('on');i=(i+1)%s.length;s.eq(i).addClass('on');},5000);
  setTimeout(function(){
    $('body').prepend('<div class="promo">WINTER SPECIAL: $50 OFF ANY WATER HEATER INSTALL! CALL TODAY!</div>');
  },1500);
});
