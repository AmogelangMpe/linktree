/* ============================================================
   Amogelang Mpe — Personal Linktree
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── TAB NAVIGATION ── */
  var tabs = document.querySelectorAll('.tab');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var id = this.getAttribute('data-tab');

      // Hide all sections
      document.querySelectorAll('.section').forEach(function (s) {
        s.classList.remove('visible');
      });

      // Deactivate all tabs
      document.querySelectorAll('.tab').forEach(function (t) {
        t.classList.remove('active');
      });

      // Show target section
      var target = document.getElementById('sec-' + id);
      if (target) target.classList.add('visible');

      // Activate clicked tab
      this.classList.add('active');
    });
  });


  /* ── EMAIL SUBSCRIBE ── */
  var submitBtn = document.getElementById('email-submit-btn');

  if (submitBtn) {
    submitBtn.addEventListener('click', function () {
      var input = document.getElementById('email-input');

      // Validate
      if (!input.value || input.value.indexOf('@') === -1) {
        input.style.borderColor = 'rgba(220,80,80,0.5)';
        input.focus();
        setTimeout(function () {
          input.style.borderColor = '';
        }, 1200);
        return;
      }

      // Success state
      submitBtn.textContent = '✓ Joined!';
      submitBtn.style.background = '#d4f0d4';
      input.value = '';
      input.placeholder = "You're in! 🎉";

      // Reset after 4s
      setTimeout(function () {
        submitBtn.textContent = 'Join';
        submitBtn.style.background = '';
        input.placeholder = 'your@email.com';
      }, 4000);
    });
  }


  /* ── SHARE BUTTON ── */
  var shareBtn = document.getElementById('share-btn');

  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({
          title: 'Amogelang Mpe',
          url: window.location.href
        });
      } else {
        // Fallback: copy URL to clipboard
        navigator.clipboard.writeText(window.location.href).then(function () {
          shareBtn.title = 'Link copied!';
          setTimeout(function () { shareBtn.title = 'Share'; }, 2000);
        });
      }
    });
  }

});
