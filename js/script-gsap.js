(function ($) {
    'use strict';

	/* ================================
       Smooth Scroller And Title Animation Js Start
    ================================ */
    if ($('#smooth-wrapper').length && $('#smooth-content').length) {
        gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

        gsap.config({
            nullTargetWarn: false,
        });

        let smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true,
            smoothTouch: 0.1,
            normalizeScroll: false,
            ignoreMobileResize: true,
        });
    }

	//  /* ================================
    //    Text Anim Js Start
    // ================================ */
    // if ($(".wa_title_spilt_1").length) {

    //     gsap.registerPlugin(SplitText, ScrollTrigger);

    //     document.querySelectorAll(".wa_title_spilt_1").forEach((atEl) => {

    //         const atSplit = new SplitText(atEl, {
    //             type: "words,chars",
    //             wordsClass: "word",
    //             charsClass: "char",
    //         });

    //         let atDuration = parseFloat(atEl.getAttribute("data-speed")) || 1;
    //         let atDelay = parseFloat(atEl.getAttribute("data-delay")) || 0;

    //         if (window.innerWidth <= 768) {
    //             atDuration = atDuration * 0.3;
    //         }

    //         gsap.set(atSplit.words, {
    //             willChange: "transform",
    //             perspective: 1000,
    //             transformStyle: "preserve-3d",
    //         });

    //         gsap.set(atSplit.chars, {
    //             willChange: "transform",
    //             opacity: 0,
    //             rotateX: -80,
    //             transformOrigin: "center center -10px",
    //         });

    //         gsap.set(atEl, {
    //             perspective: 1000,
    //             transformStyle: "preserve-3d",
    //         });

    //         gsap.to(atSplit.chars, {
    //             scrollTrigger: {
    //                 trigger: atEl,
    //                 start: "top 80%",
    //             },
    //             opacity: 1,
    //             rotateX: 0,
    //             duration: atDuration,
    //             delay: atDelay,
    //             ease: "power3.out",
    //             stagger: {
    //                 each: 0.05,
    //                 from: "center",
    //                 grid: "auto",
    //             },
    //         });

    //     });

    // }


  /* ================================
       Text Title Animation Js Start
    ================================ */

   if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger, SplitText);

        let mm = gsap.matchMedia();

        mm.add("(min-width: 1200px)", () => {

            let splits = [];

            // ===== tz-sub-tilte =====
            $('.tz-sub-tilte').each(function (index, el) {

            let split = new SplitText(el, {
                type: "lines,words,chars",
                linesClass: "split-line"
            });

            splits.push(split);

            gsap.set(split.chars, {
                opacity: 0,
                x: 7
            });

            gsap.to(split.chars, {
                scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "top 60%",
                scrub: 1
                },
                x: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.2
            });
            });

            // ===== tz-itm-title =====
            $('.tz-itm-title').each(function (index, el) {

            let split = new SplitText(el, {
                type: "lines,words,chars",
                linesClass: "split-line"
            });

            splits.push(split);

            gsap.set(split.chars, {
                opacity: 0.3,
                x: -7
            });

            gsap.to(split.chars, {
                scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 60%",
                scrub: 1
                },
                x: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.2
            });
            });

            // 🔥 MOST IMPORTANT PART
            ScrollTrigger.refresh();

            // 🔥 cleanup on breakpoint change
            return () => {
            splits.forEach(split => split.revert());
            ScrollTrigger.getAll().forEach(st => st.kill());
            };

        });
    }

    let pr = gsap.matchMedia();
	pr.add("(min-width: 1199px)", () => {
		let tl = gsap.timeline();
		let panels = document.querySelectorAll('.tp-panel-pin')
		panels.forEach((section, index) => {
			tl.to(section, {
				scrollTrigger: {
					trigger: section,
					pin: section,
					scrub: 1,
					start: 'top 15%',
					end: "bottom 67%",
					endTrigger: '.tp-panel-pin-area',
					pinSpacing: false,
					markers: false,
				},
			})
		})
	});
    
     /* ================================
       Service Panel Js Start
    ================================ */

	let sv = gsap.matchMedia();
	sv.add("(min-width: 1199px)", () => {
		let tl = gsap.timeline();
		let projectpanels = document.querySelectorAll('.tp-service-panel');
		let baseOffset = 50;
		let offsetIncrement = 10;

		projectpanels.forEach((section, index) => {
			let topOffset = baseOffset + (index * offsetIncrement);
			tl.to(section, {
				scrollTrigger: {
					trigger: section,
					pin: section,
					scrub: 1,
					start: `top ${topOffset}px`,
					end: "bottom 50%",
					endTrigger: '.tp-service-pin',
					pinSpacing: false,
					markers: false,
				},
			});
		});
	});

	      if (
    typeof SplitText !== "undefined" &&
        document.querySelectorAll(".split-title").length > 0
        ) {
    document.querySelectorAll(".split-title").forEach((title) => {

        // split by words + chars (IMPORTANT)
        const split = new SplitText(title, {
        type: "words,chars"
        });

        // add class to chars
        split.chars.forEach((char) => {
        char.classList.add("char");
        });

        // GSAP animation
        gsap.to(split.chars, {
        scrollTrigger: {
            trigger: title,
            start: "top 90%",
            toggleActions: "play none none none"
        },
        duration: 0.8,
        clipPath: "inset(0% 0% -15% 0%)",
        x: 0,
        opacity: 1,
        ease: "power4.out",
        stagger: 0.03
        });

    });
    }

     initRipples();

    /*=============================================
        =              Ripples Init               =
    =============================================*/
    function initRipples() {

        $(".ripple-image").each(function () {

            var $container = $(this);
            var $img = $container.find("img").first();

            if (!$img.length) return;

            var img = new Image();
            img.src = $img.attr("src");

            img.onload = function () {

                var imgURL = img.src;

                $container.css({
                    "background-image": "url(" + imgURL + ")",
                    "background-size": "cover",
                    "background-position": "center center"
                });

                if (typeof $container.ripples === "function") {
                    $container.ripples({
                        resolution: 400,
                        perturbance: 0.03,
                        imageUrl: imgURL
                    });
                }

                $img.hide();
            };

        });
    }

      document.addEventListener("DOMContentLoaded", () => {
    const initialClipPaths = [
        "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
        "polygon(33.33% 0%, 33.33% 0%, 33.33% 0%, 33.33% 0%)",
        "polygon(65.66% 0%, 66.66% 0%, 66.66% 0%, 66.66% 0%)",
        "polygon(0% 33.33%, 0% 33.33%, 0% 33.33%, 0% 33.33%)",
        "polygon(33.33% 33.33%, 33.33% 33.33%, 33.33% 33.33%, 33.33% 33.33%)",
        "polygon(65.66% 33.33%, 66.66% 33.33%, 66.66% 33.33%, 66.66% 33.33%)",
        "polygon(0% 66.66%, 0% 66.66%, 0% 66.66%, 0% 66.66%)",
        "polygon(33.33% 66.66%, 33.33% 66.66%, 33.33% 66.66%, 33.33% 66.66%)",
        "polygon(65.66% 66.66%, 66.66% 66.66%, 66.66% 66.66%, 66.66% 66.66%)",
    ];

    const finalClipPaths = [
        "polygon(0% 0%, 34.33% 0%, 34.33% 34.33%, 0% 34.33%)",
        "polygon(32.33% 0%, 66.66% 0%, 66.66% 33.33%, 33.33% 34.33%)",
        "polygon(65.66% 0%, 100% 0%, 100% 33.33%, 65.66% 34.33%)",
        "polygon(0% 33.33%, 33.33% 33.33%, 33.33% 66.66%, 0% 66.66%)",
        "polygon(30.33% 33.33%, 66.66% 33.33%, 66.66% 66.66%, 33.33% 66.66%)",
        "polygon(65.66% 33.33%, 100% 32.33%, 100% 66.66%, 65.66% 66.66%)",
        "polygon(0% 65.66%, 33.33% 66.66%, 33.33% 100%, 0% 100%)",
        "polygon(30.33% 66.66%, 66.66% 65.66%, 66.66% 100%, 33.33% 100%)",
        "polygon(65.66% 66.66%, 100% 65.66%, 100% 100%, 65.66% 100%)",
    ];

    // Create mask divs for each wrapper
    document.querySelectorAll(".clip-animation").forEach((wrapper) => {
        const img = wrapper.querySelector(
        ".clip-animation-img[data-animate='true']",
        );
        if (!img) return;
        const url = img.src;

        // Remove old masks if any (reuse safe)
        wrapper.querySelectorAll(".mask").forEach((m) => m.remove());

        for (let i = 0; i < 9; i++) {
        const mask = document.createElement("div");
        mask.className = `mask mask-${i + 1}`;
        Object.assign(mask.style, {
            backgroundImage: `url(${url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "absolute",
            inset: "0",
        });
        wrapper.appendChild(mask);
        }
    });

    // Animate masks
    gsap.utils.toArray(".clip-animation").forEach((wrapper) => {
        const masks = wrapper.querySelectorAll(".mask");
        if (!masks.length) return;

        gsap.set(masks, { clipPath: (i) => initialClipPaths[i] });

        const order = [
        [".mask-1"],
        [".mask-2", ".mask-4"],
        [".mask-3", ".mask-5", ".mask-7"],
        [".mask-6", ".mask-8"],
        [".mask-9"],
        ];

        const tl = gsap.timeline({
        scrollTrigger: { trigger: wrapper, start: "top 75%" },
        });

        order.forEach((targets, i) => {
        const validTargets = targets
            .map((c) => wrapper.querySelector(c))
            .filter((el) => el); // filter out nulls

        if (validTargets.length) {
            tl.to(
            validTargets,
            {
                clipPath: (j, el) => finalClipPaths[Array.from(masks).indexOf(el)],
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
            },
            i * 0.125,
            );
        }
        });
    });
    });

    gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll(".car-scroll-left-right").forEach((section) => {

            gsap.fromTo(
                section,
                {
                    x: -300
                },
                {
                    x: 300,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1
                    }
                }
            );

        });

      /* ================================
      Car Animation Js Start
    ================================ */

  gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll(".car-scroll-right-left").forEach((section) => {

    gsap.fromTo(
        section,
        {
            x: 300
        },
        {
            x: -300,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        }
    );

});

 /* ================================
       Advance Ani Js Start
    ================================ */
	
	gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({

        "(min-width: 1200px)": function () {

            document.querySelectorAll(".advance-wrap").forEach((wrap) => {

                const items = wrap.querySelectorAll(".advance-item");

                if (items.length < 4) return;

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: wrap,
                        start: "top 60%",
                        toggleActions: "play none none reverse",
                    },
                    defaults: {
                        ease: "power1.out",
                        duration: 1,
                    },
                });

                tl
                    .from(items[0], { xPercent: 100, rotate: -8 })
                    .from(items[1], { xPercent: 30, rotate: 4.13 }, "<")
                    .from(items[2], { xPercent: -30, rotate: -6.42 }, "<")
                    .from(items[3], { xPercent: -60, rotate: -12.15 }, "<");
            });

            ScrollTrigger.refresh();
        }

    });

    // For each images with class "animate-image" on page
	gsap.utils.toArray(".chy-slideinup").forEach((el, index) => {
		let tl4 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 85%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tl4.set(el, { transformOrigin: "center center" }).from(
			el,
			{ y: "+=100" },
			{ y: 0, duration: 1, immediateRender: false }
		);
	});

    // For each images with class "animate-image" on page
	gsap.utils.toArray(".chy-slideinleft").forEach((el, index) => {
		let tl3 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 90%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tl3.set(el, { transformOrigin: "center center" }).from(
			el,
			{ x: "-=100" },
			{ x: 0, duration: 1, immediateRender: false }
		);
	});

	// For each images with class "animate-image" on page
	gsap.utils.toArray(".chy-slideinright").forEach((el, index) => {
		let tl4 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 90%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false,
			},
		});

		tl4.set(el, { transformOrigin: "center center" }).from(
			el,
			{ x: "+=100" },
			{ x: 0, duration: 1, immediateRender: false }
		);
	});


})(jQuery);

