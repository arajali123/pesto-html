/***************************************************
==================== JS INDEX ======================
****************************************************

****************************************************/
document.addEventListener("DOMContentLoaded", function () {
	const carousel = document.querySelector(".banner-carousel");

	if (!carousel) return;

	// Hide carousel initially
	carousel.style.visibility = "hidden";

	imagesLoaded(carousel, function () {
		const flkty = new Flickity(carousel, {
			autoPlay: 6000,
			cellAlign: "left",
			contain: true,
			wrapAround: true,
			pageDots: true,
			prevNextButtons: false,
		});

		// Show carousel after Flickity is ready
		carousel.style.visibility = "visible";

		// --- Focus/Blur logic same as before ---
		function findParent(el, className) {
			while (el && !el.classList.contains(className)) {
				el = el.parentElement;
			}
			return el;
		}

		function handleFocus(e) {
			const link = e.target;
			const item = findParent(link, "banner-item");
			if (!item) return;

			const slider = findParent(item, "flickity-slider");
			if (slider) slider.classList.add("disable-transform");

			const index = Array.from(item.parentNode.children).indexOf(item);

			Array.from(item.parentNode.children).forEach(sibling => {
				sibling.classList.remove("is-focus");
				if (sibling !== item) sibling.classList.add("focusItem");
			});

			item.classList.add("is-focus");
			flkty.select(index);
		}

		function handleBlur(e) {
			const link = e.target;
			const item = findParent(link, "banner-item");
			if (!item) return;

			const slider = findParent(item, "flickity-slider");
			if (slider) slider.classList.remove("disable-transform");

			Array.from(item.parentNode.children).forEach(sibling => {
				sibling.classList.remove("is-focus", "focusItem");
			});
		}

		const links = carousel.querySelectorAll("a");
		links.forEach(link => {
			link.addEventListener("focus", handleFocus);
			link.addEventListener("blur", handleBlur);
		});
	});
});

// Mobile Menu Js
$(".mobile-bar").on("click", function () {
  $(".mobile-menu-area").addClass("opened");
  $(".body-overlay").addClass("opened");
});
$(".close-btn").on("click", function () {
  $(".mobile-menu-area").removeClass("opened");
  $(".body-overlay").removeClass("opened");
  $(".mobile-bar").removeClass("on");
});
$(".body-overlay").on("click", function () {
  $(".mobile-menu-area").removeClass("opened");
  $(".body-overlay").removeClass("opened");
  $(".mobile-bar").removeClass("on");
});

// Tabs Js
document.addEventListener("DOMContentLoaded", function () {
  document.body.addEventListener("click", function (e) {
    const clickedBtn = e.target.closest("button.tab");
    if (!clickedBtn) return;

    const tabs = document.querySelectorAll(".tab");
    const tabIndex = Array.from(tabs).indexOf(clickedBtn);

    const thumbs = document.querySelectorAll(".tab-thumb");
    const logos = document.querySelectorAll(".tab-logo");
    const descs = document.querySelectorAll(".tabs-desc");
    const titles = document.querySelectorAll(".tabs-title");
    const btns = document.querySelectorAll(".tabs-btn");

    // Remove all active classes
    tabs.forEach(tab => tab.classList.remove("active"));
    thumbs.forEach(thumb => thumb.classList.remove("activeThumb"));
    logos.forEach(logo => logo.classList.remove("activeLogo"));
    descs.forEach(desc => desc.classList.remove("desc-active"));
    titles.forEach(desc => desc.classList.remove("active-title"));
    btns.forEach(desc => desc.classList.remove("active-btn"));

    // Add active classes to selected index
    tabs[tabIndex]?.classList.add("active");
    thumbs[tabIndex]?.classList.add("activeThumb");
    logos[tabIndex]?.classList.add("activeLogo");
    descs[tabIndex]?.classList.add("desc-active");
    titles[tabIndex]?.classList.add("active-title");
    btns[tabIndex]?.classList.add("active-btn");
  });
});

// Service Slider Js
document.addEventListener('DOMContentLoaded', function () {
  const carousel = document.querySelector('.mobile-carousel');

  if (carousel) {
    new Flickity(carousel, {
      cellAlign: 'left',
      pageDots: false,
      contain: true,
      autoPlay: 4000,
      wrapAround: true,
      groupCells: 1
    });
  }

});





