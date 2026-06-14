var navBar = document.querySelector("#navBar");

window.addEventListener("scroll",function(){
    if (window.scrollY > 0){
        navBar.style.width = "100%";
        navBar.style.left = "0%";
        navBar.style.top = "0%";
        navBar.style.borderRadius = "0px"
        

    }else{
        navBar.style.width = "97%";
        navBar.style.left = "1.5%";
        navBar.style.top = "6%";
         navBar.style.borderRadius = "10px"
    }
})

function pageSwiper(){
  var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints:{
        0:{
            slidesPerView:1,
        },
        768:{
            slidesPerView:2,
        },
        1024:{
            slidesPerView:3,
        }
      }
    });
}
pageSwiper();

function pageSwiper2(){
    var swiper = new Swiper(".myswiper2", {
      
      slidesPerView: 1,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
        clickable: true, 
      },
      breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
      },
    });
}
pageSwiper2();
function pageSwiper4(){
    var swiper = new Swiper(".myswiper4", {
      slidesPerView: 1,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
      },
    });
}
pageSwiper4();

 
var hard = document.querySelector("#hard");
var colors = ["#9F6429","#4A6808","#986300","#BA7E38","#135E27"]
function pageSwiper3(){

    var swiper = new Swiper(".mySwiper3", {
      speed:2000,
      slidesPerView: 1,
      spaceBetween: 30,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      on:{
        slideChange(){
         hard.style.backgroundColor = colors[this.activeIndex];
        }
      }
    });
} 
pageSwiper3();

function pageSwiper5(){
     var swiper = new Swiper(".mySwiper6", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      }
    });
}
pageSwiper5()
// function forMobile(){
//   const mobile = window.innerWidth <= 768;

// new Swiper(".mySwiper", {
//   slidesPerView: mobile ? 1 : 3,
//   spaceBetween: mobile ? 15 : 30,
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//   }
// });

// new Swiper(".myswiper2", {
//   slidesPerView: mobile ? 1 : 4,
//   spaceBetween: mobile ? 15 : 40,
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//   }
// });

// new Swiper(".mySwiper3", {
//   slidesPerView: 1,
//   speed: 2000,
//   navigation: {
//     nextEl: ".swiper-button-next",
//     prevEl: ".swiper-button-prev",
//   },
//   on: {
//     slideChange() {
//       hard.style.backgroundColor = colors[this.activeIndex];
//     }
//   }
// });
// }
// forMobile()