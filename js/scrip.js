// alert("onomichiがんばろう")

$("#js-drawer-icon").on("click",function(e){
    e.preventDefault();
    $("#js-drawer-icon").toggleClass("is-checked");
    $("#js-drawer-content").toggleClass("is-checked");
})


//モーダル
$(".js-prize__modal-open").on("click",function(e){
    const modalId = $(this).data("modal");
    const modal = $("#" + modalId)[0];

    modal.showModal();
})

// $(".js-prize-modal-close").on("click",function(e){
//     e.preventDefault();
//     $("#js-prize-modal")[0].close();
// })

$(".js-prize__modal-close").on("click",function(e){
    const modal = $(this).closest("dialog")[0];
    modal.close();
});

//QAセクションのアコーディオン

// $(".js-accordion").on("click",function(e){
//     e.preventDefault();
//     $(".js-accordion").toggleClass("is-open");
//     $(".js-accordion").toggleClass("is-open");
// })


$(".js-accordion").on("click", function(e){
    e.preventDefault();

    const $this = $(this)
    const $body = $(this).find(".qa-box__body");
    const $button = $(this).find(".qa-box__head-button");

    if($(this).hasClass("is-open")){
        $this.removeClass("is-open");
        $button.removeClass("is-checked");
        $body.slideUp();
    } else {
        $this.addClass("is-open");
        $button.addClass("is-checked");
        $body.slideDown();
    }
});

  //about　swiper
  const about__swiper = new Swiper('#js-about__swiper', {

  // Optional parameters
  loop: true,
   spaceBetween:5,
   slidesPerView:3,
   speed:5000,

   breakpoints: {
        480: {
        slidesPerView: 4,
        },

        768: {
        slidesOffsetBefore: -48,
        },

        1024: {
        slidesPerView: 5,
        },

        1280: {
        slidesPerView: 6,
        },
    },

  

    autoplay: {
      delay: 0,
      disableOnInteraction: false,
  },


//   // If we need pagination
//   pagination: {
//     el: '.swiper-pagination',
//   },

  // Navigation arrows
  // navigation: {
  //   nextEl: '.swiper-button-next',
  //   prevEl: '.swiper-button-prev',
  // },

//   // And if we need scrollbar
//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },
});





 
  //spot　swiper
  const spot__swiper = new Swiper('#js-spot__swiper', {

  // Optional parameters
  loop: true,
  slidesPerView: 1.5,


   speed:800,
   spaceBetween:20,

   breakpoints: {
        480: {
        slidesPerView: 1.5,
        
        },

        768: {
        slidesPerView: 2,
        },

        1024: {
        slidesPerView: 3,
        },

        1280: {
        slidesPerView: 3.2,


        },
    },

  
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
  },




//   // If we need pagination
//   pagination: {
//     el: '.swiper-pagination',
//   },

  // Navigation arrows
  navigation: {
    nextEl: '.spot__swiper-next',
    prevEl: '.spot__swiper-prev',
  },

//   // And if we need scrollbar
//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },

});





// 「ページ上部から300pxスクロールすると、既定で非表示になっている「トップに戻るアイコン」を表示する。


$(window).on("scroll", function(){
  const scrollYnow = 300;
  if ($(window).scrollTop() > scrollYnow){
    $("#js-footer__pagetop").addClass("is-show");
  } else{
    $("#js-footer__pagetop").removeClass("is-show");
  }
  });

//   フワっと表示するアニメーション
const intersectionObserver = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
  if (entry.isIntersecting){
    entry.target.classList.add("is-in-view");
  } else{
    entry.target.classList.remove("is-in-view");
  }
  })
});

//スクロールアニメーション
const inViewItems = document.querySelectorAll(".js-in-view");
inViewItems.forEach(function (inViewItem){
  intersectionObserver.observe(inViewItem);
});

$('#js-drawer-content a[href^="#"]').on("click",function(e){
    e.preventDefault();
    $("#js-drawer-icon").removeClass("is-checked");
    $("#js-drawer-content").removeClass("is-checked");
})

jQuery('a[href^="#"]').on("click", function (e) {
  const speed = 300;
  const id = jQuery(this).attr("href");
  const target = jQuery("#" == id ? "html" : id);
  const position = jQuery(target).offset().top;
  jQuery("html, body").animate(
    {
      scrollTop: position,
    },
    speed,
    "linear" // swing or linear
  );
});


//バリデーション

const form = document.querySelector(".contact__form");

const nameinput = document.querySelector("#your-name");
const emailinput = document.querySelector("#your-email");
const messageinput = document.querySelector("#your-message");
const selectbody = document.querySelector(".form-field__body--select");
const selectinput = document.querySelector("#question-type");
const privacylabel = document.querySelector(".contact__privacy");
const privacyinput = document.querySelector(".contact__checkbox");

    nameinput.addEventListener("input", function() {
          if(!nameinput.checkValidity()){
            nameinput.classList.add("is-error");
            nameinput.closest(".form-field").classList.add("is-error");
          }else{
            nameinput.classList.remove("is-error");
            nameinput.closest(".form-field").classList.remove("is-error");
          }});
    

    emailinput.addEventListener("input", function() {
          if(!emailinput.checkValidity()){
            emailinput.classList.add("is-error");
            emailinput.closest(".form-field").classList.add("is-error");
          }else{
            emailinput.classList.remove("is-error");
            emailinput.closest(".form-field").classList.remove("is-error");
          }});

    // selectinput.addEventListener("change", function() {
    //       if(!selectinput.checkValidity()){
    //         selectinput.classList.add("is-error");
    //       }else{
    //         selectinput.classList.remove("is-error");
    //       }});

    selectinput.addEventListener("change", function() {
          if(!selectinput.checkValidity()){
            selectbody.classList.add("is-error");
            selectinput.closest(".form-field").classList.add("is-error");
          }else{
            selectbody.classList.remove("is-error");
            selectinput.closest(".form-field").classList.remove("is-error");
          }});

    messageinput.addEventListener("input", function() {
          if(!messageinput.checkValidity()){
            messageinput.classList.add("is-error");
            messageinput.closest(".form-field").classList.add("is-error");
          }else{
            messageinput.classList.remove("is-error");
            messageinput.closest(".form-field").classList.remove("is-error");
          }});
    
    privacyinput.addEventListener("change", function() {
          if(!privacyinput.checkValidity()){
            privacylabel.classList.add("is-error");
            privacyinput.closest(".form-field").classList.add("is-error");
          }else{
            privacylabel.classList.remove("is-error");
            privacyinput.closest(".form-field").classList.remove("is-error");
          }});
          
    
    

   // エラー用class追加

    // if(!nameinput.checkValidity()){
    //   nameinput.classList.add("is-error");
    // }

    // nameinput.addEventListener("input", function() {
    //   if(nameinput.checkValidity()){
    //     nameinput.classList.remove("is-error");
    //   }
    // });

    // if(!messageinput.checkValidity()){
    //   messageinput.classList.add("is-error");
    // }

    // messageinput.addEventListener("input", function() {
    //   if(messageinput.checkValidity()){
    //     messageinput.classList.remove("is-error");
    //   }
    // });



    // if(!privacyinput.checkValidity()){
    //   privacylabel.classList.add("is-error");
    // }

    // privacyinput.addEventListener("change", function() {
    //   if(privacyinput.checkValidity()){
    //     privacylabel.classList.remove("is-error");
    //   }
    // });


form.addEventListener("submit", function(e){
  e.preventDefault();

   console.log("submitされました");

    if(!form.checkValidity()){
        e.preventDefault();

        console.log("入力エラーがあります");

        const firsterror = document.querySelector(".is-error")

        console.log(firsterror);

        firsterror.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

    }

    else{
      console.log("送信成功。デイトラにジャンプします")
      
      window.location.href = "https://daily-trial.com/";
    }

});

