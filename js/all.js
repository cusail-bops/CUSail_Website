// add and remove mobile navbar
const mobileNavbarLinksContainer = document.getElementById("mobile-navbar-links-container")
const mobileTopNavbar = document.getElementById("mobile-top-navbar")
let mobileIsDisplayed = false;
const hamburgerIcon = document.getElementById("hamburger-icon")
hamburgerIcon.addEventListener('click', function(event){
   if (mobileIsDisplayed){
      mobileTopNavbar.classList.add('navhidden')
      mobileNavbarLinksContainer.classList.remove('mobile-navbar-links-container')
      mobileIsDisplayed = false;
   }
   else{
       mobileTopNavbar.classList.remove('navhidden')
       mobileNavbarLinksContainer.classList.add('mobile-navbar-links-container')
       mobileIsDisplayed = true;
   }
})
;

// Make room for the footer on pages that use main's bottom padding for it
// (the footer is taller on phones, so a fixed padding can leave it covering content)
(function () {
   var main = document.querySelector("main");
   var footer = document.getElementById("bottom-navbar");
   if (!main || !footer) return;
   var base = null;
   function fit() {
      main.style.paddingBottom = "";
      var css = parseFloat(getComputedStyle(main).paddingBottom) || 0;
      if (base === null) base = css;
      if (base < 1) return; // this page sizes the footer space another way
      var need = footer.offsetHeight + 40;
      if (need > css) main.style.paddingBottom = need + "px";
   }
   window.addEventListener("load", fit);
   window.addEventListener("resize", fit);
   fit();
})();
