$(document).ready(function () {
  // background music element (played on first user interaction)
  var bgMusic = document.getElementById("bgMusic");
  var musicStarted = false;

  $(".container")
    .mouseenter(function () {
      $(".card").stop().animate(
        {
          top: "-90px",
        },
        "slow"
      );
    })
    .mouseleave(function () {
      $(".card").stop().animate(
        {
          top: 0,
        },
        "slow"
      );
    });

  // Buka modal saat area valentines diklik
  $(".valentines").on("click", function () {
    // Try to start background music on first user interaction
    if (!musicStarted && bgMusic) {
      try {
        bgMusic.volume = 0.6;
        var playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.catch(function () {
            /* autoplay blocked or error — ignore silently */
          });
        }
      } catch (e) {
        // ignore
      }
      musicStarted = true;
    }

    $("#birthdayModal").addClass("show").attr("aria-hidden", "false");
  });

  // Tutup modal saat tombol close diklik atau klik di luar konten
  $("#modalClose").on("click", function () {
    $("#birthdayModal").removeClass("show").attr("aria-hidden", "true");
  });

  // Klik overlay (selain konten) tutup modal
  $("#birthdayModal").on("click", function (e) {
    if (e.target === this) {
      $(this).removeClass("show").attr("aria-hidden", "true");
    }
  });

  // Jangan bongkar klik dari dalam modal-content
  $(".modal-content").on("click", function (e) {
    e.stopPropagation();
  });
});
