// Run the code after the whole page is ready.
$(document).ready(function () {
  // Theme toggle elements
  const $themeToggleButton = $("#theme-toggle");
  const $pageBody = $("body");
  const $themeIcon = $themeToggleButton.find("i");
  const $themeLabel = $themeToggleButton.find("span");
  const $siteHeader = $(".site-header");

  // Switch between light mode and dark mode.
  function toggleTheme() {
    $pageBody.toggleClass("dark-mode");

    if ($pageBody.hasClass("dark-mode")) {
      $themeIcon.removeClass("fa-moon").addClass("fa-sun");
      $themeLabel.text("Light");
    } else {
      $themeIcon.removeClass("fa-sun").addClass("fa-moon");
      $themeLabel.text("Dark");
    }
  }

  $themeToggleButton.on("click", toggleTheme);

  // Add a stronger navbar style after the user starts scrolling.
  function updateHeaderStyle() {
    $siteHeader.toggleClass("scrolled", $(window).scrollTop() > 20);
  }

  $(window).on("scroll", updateHeaderStyle);
  updateHeaderStyle();

  // Accordion behavior for the Beginner Training Notes cards
  const $noteDropdownItems = $(".dropdown-item");

  $noteDropdownItems.each(function () {
    const $item = $(this);
    const $header = $item.find(".dropdown-header");

    $header.on("click", function () {
      // Close other notes before opening the selected one.
      const isAlreadyActive = $item.hasClass("active");

      $noteDropdownItems.removeClass("active");

      if (!isAlreadyActive) {
        $item.addClass("active");
      }
    });
  });

  // Gym lingo terms shown in the scrollable glossary panel
  const gymLingoTerms = [
    {
      term: "Reps",
      definition: "One complete repetition of an exercise movement.",
    },
    { term: "Sets", definition: "A group of reps performed before resting." },
    {
      term: "PR",
      definition: "Your personal record for a lift, distance, time, or rep goal.",
    },
    {
      term: "Compound Lift",
      definition:
        "A movement that trains multiple joints and muscle groups together.",
    },
    {
      term: "Hypertrophy",
      definition: "Training focused on increasing muscle size.",
    },
    {
      term: "DOMS",
      definition:
        "Delayed soreness that can appear 24 to 48 hours after training.",
    },
    {
      term: "Failure",
      definition:
        "The point where you cannot complete another clean rep with good form.",
    },
    {
      term: "Drop Set",
      definition:
        "A set where you reduce the weight and keep going after reaching fatigue.",
    },
    {
      term: "Superset",
      definition:
        "Two exercises performed back-to-back with little rest between them.",
    },
    {
      term: "Bulking",
      definition: "Eating more calories to support muscle and strength gain.",
    },
    {
      term: "Cutting",
      definition:
        "Eating fewer calories to reduce body fat while keeping muscle.",
    },
    {
      term: "Calorie Deficit",
      definition: "Eating fewer calories than your body uses over time.",
    },
    {
      term: "Macro Nutrients",
      definition:
        "Protein, carbohydrates, and fats, the main nutrients that provide energy.",
    },
    {
      term: "Time Under Tension",
      definition: "How long your muscles work during a rep or set.",
    },
  ];

  // Build the lingo list from the data above.
  function initializeLingoList() {
    const lingoHtml = gymLingoTerms
      .map(
        (item) => `
          <div class="lingo-item">
            <strong>${item.term}</strong>
            <p>${item.definition}</p>
          </div>`
      )
      .join("");

    $("#lingo-list").html(lingoHtml);
  }

  // Essentials rotating card data
  const wearSuggestions = [
    { text: "Dri-fit Shirt", img: "assets/dri-fit.png" },
    { text: "Breathable Hoodie", img: "assets/hoodie.png" },
    { text: "Flexible Sweatpants", img: "assets/sweatpants.png" },
    { text: "Flat Lifting Shoes", img: "assets/shoes.png" },
    { text: "Wrist Wraps", img: "assets/belt.png" },
    { text: "Light Training Layers", img: "assets/hoodie.png" },
  ];

  const bringSuggestions = [
    { text: "Water Bottle", img: "assets/bottle.png" },
    { text: "Gym Towel", img: "assets/towel.png" },
    { text: "Lifting Belt", img: "assets/belt.png" },
    { text: "Headphones", img: "assets/headphones.png" },
    { text: "Workout Log", img: "assets/getting-started.webp" },
    { text: "Extra Shirt", img: "assets/dri-fit.png" },
  ];

  let wearSuggestionIndex = 0;
  let bringSuggestionIndex = 0;

  // Fade out, change the suggestion, then fade back in.
  function rotateEssentials() {
    const $wearCard = $("#wear-card");
    const $bringCard = $("#bring-card");

    $wearCard.css("opacity", "0");
    $bringCard.css("opacity", "0");

    setTimeout(function () {
      const wearItem = wearSuggestions[wearSuggestionIndex];
      const bringItem = bringSuggestions[bringSuggestionIndex];

      $("#wear-img").attr({ src: wearItem.img, alt: wearItem.text });
      $("#wear-text").text(wearItem.text);

      $("#bring-img").attr({ src: bringItem.img, alt: bringItem.text });
      $("#bring-text").text(bringItem.text);

      $wearCard.css("opacity", "1");
      $bringCard.css("opacity", "1");

      wearSuggestionIndex = (wearSuggestionIndex + 1) % wearSuggestions.length;
      bringSuggestionIndex =
        (bringSuggestionIndex + 1) % bringSuggestions.length;
    }, 420);
  }

  // Create the modal item grids from the essentials arrays.
  function initializeEssentialsModals() {
    const wearHtml = wearSuggestions
      .map(
        (item) => `
          <div class="modal-item">
            <img src="${item.img}" alt="${item.text}">
            <p>${item.text}</p>
          </div>`
      )
      .join("");

    const bringHtml = bringSuggestions
      .map(
        (item) => `
          <div class="modal-item">
            <img src="${item.img}" alt="${item.text}">
            <p>${item.text}</p>
          </div>`
      )
      .join("");

    $("#wear-grid").html(wearHtml);
    $("#bring-grid").html(bringHtml);
  }

  // Open a modal and stop the page behind it from scrolling.
  window.openModal = function (id) {
    $("#" + id).addClass("open");
    $pageBody.css("overflow", "hidden");
  };

  // Close a modal and restore normal page scrolling.
  window.closeModal = function (id) {
    $("#" + id).removeClass("open");
    $pageBody.css("overflow", "");
  };

  $(window).on("click", function (event) {
    // Close the modal when the user clicks the blurred backdrop.
    if ($(event.target).hasClass("modal")) {
      $(event.target).removeClass("open");
      $pageBody.css("overflow", "");
    }
  });

  $(window).on("keydown", function (event) {
    // Escape key closes any open modal.
    if (event.key === "Escape") {
      $(".modal.open").removeClass("open");
      $pageBody.css("overflow", "");
    }
  });

  // Equipment guide data used for cards and the detail panel
  const equipmentData = [
    {
      name: "Barbell",
      img: "assets/barbell.png",
      muscles: "Full Body",
      difficulty: "Beginner+",
      desc: "A foundational strength tool used for squats, deadlifts, presses, and rows. It is best for learning balanced compound movement.",
      exercises: ["Back squat", "Romanian deadlift", "Bench press", "Bent-over row"],
      posture: ["Grip evenly on both sides", "Brace your core before each rep", "Keep the bar path controlled"],
      mistakes: ["Loading too much weight", "Uneven hand placement", "Rushing the setup"],
      safety: ["Use collars", "Start with an empty bar", "Use safeties or a spotter for heavy sets"],
    },
    {
      name: "Dumbbells",
      img: "assets/dumbbells.png",
      muscles: "Upper Body",
      difficulty: "Beginner",
      desc: "Dumbbells train each side independently and help beginners build balance, coordination, and range of motion.",
      exercises: ["Dumbbell press", "Goblet squat", "One-arm row", "Lateral raise"],
      posture: ["Keep wrists stacked", "Move both sides evenly", "Control the lowering phase"],
      mistakes: ["Swinging the weights", "Shrugging during raises", "Picking weights that break form"],
      safety: ["Lift from the floor with your legs", "Do not drop dumbbells near others", "Keep fingers clear when reracking"],
    },
    {
      name: "Kettlebell",
      img: "assets/kettlebell.png",
      muscles: "Core and Hips",
      difficulty: "Beginner+",
      desc: "A compact tool for functional strength, conditioning, hip power, and core control.",
      exercises: ["Kettlebell deadlift", "Goblet squat", "Farmer carry", "Two-hand swing"],
      posture: ["Hinge at the hips", "Keep shoulders packed", "Brace before each swing or carry"],
      mistakes: ["Squatting instead of hinging", "Overusing the arms", "Letting the back round"],
      safety: ["Learn swings light first", "Keep the area around you clear", "Stop if grip starts slipping"],
    },
    {
      name: "Resistance Bands",
      img: "assets/bands.png",
      muscles: "Full Body",
      difficulty: "Beginner",
      desc: "Bands are portable and joint-friendly. They are useful for warmups, assistance, rehab-style drills, and light strength work.",
      exercises: ["Band pull-aparts", "Assisted pull-ups", "Banded rows", "Glute bridges"],
      posture: ["Anchor the band securely", "Keep tension smooth", "Stand tall with ribs down"],
      mistakes: ["Using damaged bands", "Letting the band snap back", "Stretching past control"],
      safety: ["Inspect for tears", "Avoid sharp anchor points", "Aim the band away from your face"],
    },
    {
      name: "Cable Machine",
      img: "assets/cable.png",
      muscles: "Full Body",
      difficulty: "Beginner",
      desc: "Cables provide smooth resistance from many angles, making them great for rows, presses, pulldowns, and isolation work.",
      exercises: ["Cable row", "Triceps pressdown", "Face pull", "Cable chest fly"],
      posture: ["Set the pulley height first", "Keep feet planted", "Move with a steady tempo"],
      mistakes: ["Standing too far away", "Letting the stack slam", "Twisting the torso"],
      safety: ["Check the pin is fully inserted", "Use the right attachment", "Keep fingers away from pulleys"],
    },
    {
      name: "Leg Press",
      img: "assets/leg-press.png",
      muscles: "Legs",
      difficulty: "Beginner",
      desc: "A supported lower-body machine that helps beginners train quads, glutes, and hamstrings with a stable back position.",
      exercises: ["Standard leg press", "High-foot leg press", "Single-leg press", "Calf press"],
      posture: ["Keep heels planted", "Knees track with toes", "Lower with control"],
      mistakes: ["Locking the knees", "Going too deep and rounding hips", "Pushing through toes only"],
      safety: ["Use the safety handles", "Do not lift hips off the pad", "Unload plates after use"],
    },
    {
      name: "Pull-up Bar",
      img: "assets/pullup-bar.png",
      muscles: "Back and Arms",
      difficulty: "Intermediate",
      desc: "A bodyweight station for building back, shoulder, arm, and grip strength. Assistance bands make it beginner-friendly.",
      exercises: ["Dead hang", "Assisted pull-up", "Scapular pull-up", "Hanging knee raise"],
      posture: ["Start with shoulders down", "Keep ribs controlled", "Use a full but controlled range"],
      mistakes: ["Kicking for momentum", "Half reps only", "Craning the neck over the bar"],
      safety: ["Check grip before hanging", "Use a box to reach the bar", "Avoid swinging near others"],
    },
    {
      name: "Medicine Ball",
      img: "assets/med-ball.png",
      muscles: "Core",
      difficulty: "Beginner",
      desc: "A versatile tool for core work, power drills, conditioning, and beginner-friendly loaded movements.",
      exercises: ["Wall ball", "Russian twist", "Med ball squat", "Chest pass"],
      posture: ["Keep chest tall", "Rotate through the torso", "Land softly when catching"],
      mistakes: ["Using a ball that is too heavy", "Rounding the back", "Throwing in a crowded space"],
      safety: ["Use slam balls for slams", "Check the landing area", "Keep wrists firm when catching"],
    },
    {
      name: "Treadmill",
      img: "assets/treadmill.png",
      muscles: "Cardio",
      difficulty: "Beginner",
      desc: "A reliable cardio machine for walking, jogging, intervals, and warmups in any weather.",
      exercises: ["Incline walk", "Easy jog", "Run-walk intervals", "Cooldown walk"],
      posture: ["Stand tall", "Look forward", "Let arms swing naturally"],
      mistakes: ["Holding the rails too much", "Starting too fast", "Skipping warmup"],
      safety: ["Use the safety clip", "Step onto side rails before stopping", "Keep shoelaces tied"],
    },
  ];

  let selectedEquipmentIndex = 0;
  let equipmentSlideIndex = 0;
  let equipmentAutoSlide;

  // Create equipment cards from the equipment data.
  function initializeEquipmentGallery() {
    const $equipmentGallery = $("#equipment-gallery");

    equipmentData.forEach(function (equipmentItem, index) {
      const equipmentCard = `
        <button class="eq-card" type="button">
          <img src="${equipmentItem.img}" alt="${equipmentItem.name}">
          <h3>${equipmentItem.name}</h3>
          <div class="eq-card-meta">
            <span>${equipmentItem.muscles}</span>
            <span>${equipmentItem.difficulty}</span>
          </div>
        </button>
      `;

      const $equipmentCard = $(equipmentCard);

      $equipmentCard.on("click", function () {
        selectEquipment(index, true);
      });

      $equipmentGallery.append($equipmentCard);
    });
  }

  // Read how many cards should be visible from the CSS variable.
  function getVisibleEquipmentCount() {
    const visibleCards = $("#equipment-gallery")
      .css("--visible-cards")
      .trim();
    return Number(visibleCards) || 1;
  }

  // Move the carousel track to the current slide.
  function updateEquipmentSlider() {
    const $equipmentGallery = $("#equipment-gallery");
    const $firstCard = $equipmentGallery.find(".eq-card").first();

    if (!$firstCard.length) {
      return;
    }

    const cardGap = parseFloat($equipmentGallery.css("gap")) || 0;
    const cardWidth = $firstCard.outerWidth();
    const maxSlideIndex = Math.max(
      0,
      equipmentData.length - getVisibleEquipmentCount()
    );

    equipmentSlideIndex = Math.min(equipmentSlideIndex, maxSlideIndex);
    $equipmentGallery.css(
      "transform",
      `translateX(-${equipmentSlideIndex * (cardWidth + cardGap)}px)`
    );
  }

  // Go to the previous or next equipment item.
  function moveEquipmentSlider(direction) {
    let nextIndex = selectedEquipmentIndex + direction;

    if (nextIndex < 0) {
      nextIndex = equipmentData.length - 1;
    }

    if (nextIndex >= equipmentData.length) {
      nextIndex = 0;
    }

    selectEquipment(nextIndex, true);
  }

  // Select one equipment card and update the detail panel.
  function selectEquipment(index, moveSlider) {
    selectedEquipmentIndex = index;

    $(".eq-card").removeClass("active");
    $(".eq-card").eq(index).addClass("active");

    if (moveSlider) {
      const visibleCards = getVisibleEquipmentCount();
      const maxSlideIndex = Math.max(0, equipmentData.length - visibleCards);

      if (index < equipmentSlideIndex) {
        equipmentSlideIndex = index;
      }

      if (index >= equipmentSlideIndex + visibleCards) {
        equipmentSlideIndex = index - visibleCards + 1;
      }

      equipmentSlideIndex = Math.min(equipmentSlideIndex, maxSlideIndex);
      updateEquipmentSlider();
    }

    showEquipmentDetails(index);
  }

  // Fill one detail list with simple list items.
  function fillList(id, items) {
    const listItems = items.map((item) => `<li>${item}</li>`).join("");
    $("#" + id).html(listItems);
  }

  // Show the selected equipment information.
  function showEquipmentDetails(index) {
    const selectedEquipment = equipmentData[index];
    const $detailBox = $("#equipment-detail");

    $detailBox.removeClass("updating");
    $detailBox[0].offsetWidth;
    $detailBox.addClass("updating");

    $("#detail-name").text(selectedEquipment.name);
    $("#detail-desc").text(selectedEquipment.desc);
    $("#detail-img").attr({
      src: selectedEquipment.img,
      alt: selectedEquipment.name,
    });
    $("#detail-difficulty").text(selectedEquipment.difficulty);
    $("#detail-muscles").text(selectedEquipment.muscles);

    fillList("detail-exercises", selectedEquipment.exercises);
    fillList("detail-posture", selectedEquipment.posture);
    fillList("detail-mistakes", selectedEquipment.mistakes);
    fillList("detail-safety", selectedEquipment.safety);
  }

  // Auto-advance the equipment carousel.
  function startEquipmentAutoSlide() {
    clearInterval(equipmentAutoSlide);

    equipmentAutoSlide = setInterval(function () {
      const nextIndex = (selectedEquipmentIndex + 1) % equipmentData.length;
      selectEquipment(nextIndex, true);
    }, 4200);
  }

  // Connect carousel buttons, hover pause, and resize behavior.
  function initializeEquipmentControls() {
    $("#equipment-prev").on("click", function () {
      moveEquipmentSlider(-1);
      startEquipmentAutoSlide();
    });

    $("#equipment-next").on("click", function () {
      moveEquipmentSlider(1);
      startEquipmentAutoSlide();
    });

    $(".equipment-viewport").on("mouseenter", function () {
      clearInterval(equipmentAutoSlide);
    });

    $(".equipment-viewport").on("mouseleave", startEquipmentAutoSlide);

    $(window).on("resize", updateEquipmentSlider);
  }

  // Reveal sections as they scroll into view.
  function initializeRevealAnimations() {
    const revealSections = $(".reveal-section").toArray();

    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass("visible");
          }
        });
      },
      { threshold: 0.14 }
    );

    revealSections.forEach(function (section) {
      revealObserver.observe(section);
    });
  }

  // Highlight the matching navigation link while scrolling.
  function initializeActiveNavigation() {
    const pageSections = $("main section[id]").toArray();
    const $navLinks = $(".nav-link");

    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $navLinks.removeClass("active");
            $(`.nav-link[href="#${entry.target.id}"]`).addClass("active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    pageSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  // Initialize all dynamic page features.
  initializeLingoList();
  initializeEssentialsModals();
  rotateEssentials();
  setInterval(rotateEssentials, 4000);

  initializeEquipmentGallery();
  initializeEquipmentControls();
  selectEquipment(0, true);
  startEquipmentAutoSlide();
  initializeRevealAnimations();
  initializeActiveNavigation();
});
