 
 // tabbing

// Show the first tab and hide the rest
$('.tabs ul li:first-child').addClass('active');
$('.tab-contend').hide();
$('.tab-contend:first').show();

// Click function
$('.tabs ul li').click(function(){
  $('.tabs ul li').removeClass('active');
  $(this).addClass('active');
  $('.tab-contend').hide();
  
  var activeTab = $(this).find('a').attr('href');
  $(activeTab).fadeIn();
  return false;
});

// menu

document.addEventListener(
                "DOMContentLoaded", () => {
                    new Mmenu( "#menu", {
                       "offCanvas": {
                          "position": "left"
                       },
                       "theme": "light"
                    });
                }
            );




