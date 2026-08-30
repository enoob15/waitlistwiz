/**
 * WaitlistWiz Embeddable Widget
 * Drop this snippet on any page to show a waitlist signup form:
 *
 * <div data-waitlistwiz="YOUR_SLUG"></div>
 * <script src="https://waitlistwiz.vercel.app/js/embed.js" async></script>
 */
(function () {
  var BASE = "https://waitlistwiz.vercel.app";
  var widgets = document.querySelectorAll("[data-waitlistwiz]");
  if (!widgets.length) return;

  widgets.forEach(function (el) {
    var slug = el.getAttribute("data-waitlistwiz");
    var theme = el.getAttribute("data-waitlistwiz-theme") || "gradient";
    var title = el.getAttribute("data-waitlistwiz-title") || "Join the Waitlist";
    var desc = el.getAttribute("data-waitlistwiz-desc") || "Be the first to know when we launch.";

    // Create shadow DOM for style isolation
    var host = document.createElement("div");
    host.style.cssText = "max-width:420px;margin:0 auto;font-family:system-ui,-apple-system,sans-serif;";
    el.appendChild(host);

    var themes = {
      gradient: { bg: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)", accent: "#667eea" },
      sunset: { bg: "linear-gradient(135deg,#f093fb 0%,#f5576c 100%)", accent: "#f5576c" },
      ocean: { bg: "linear-gradient(135deg,#4facfe 0%,#00f2fe 100%)", accent: "#4facfe" },
      forest: { bg: "linear-gradient(135deg,#43e97b 0%,#38f9d7 100%)", accent: "#43e97b" },
      dark: { bg: "linear-gradient(135deg,#2c3e50 0%,#1a1a2e 100%)", accent: "#e94560" },
    };
    var t = themes[theme] || themes.gradient;

    host.innerHTML = '\
      <div style="background:' + t.bg + ';border-radius:16px;padding:32px;color:#fff;box-shadow:0 8px 32px rgba(0,0,0,0.15);">\
        <h3 style="margin:0 0 8px;font-size:20px;font-weight:700;">' + title + '</h3>\
        <p style="margin:0 0 20px;font-size:14px;opacity:0.85;">' + desc + '</p>\
        <form id="wwz-form-' + slug + '" style="display:flex;flex-direction:column;gap:12px;">\
          <input type="email" id="wwz-email-' + slug + '" placeholder="you@example.com" \
            style="padding:12px 16px;border:none;border-radius:8px;font-size:15px;background:rgba(255,255,255,0.95);color:#333;outline:none;" required />\
          <button type="submit" style="padding:12px 24px;border:none;border-radius:8px;font-size:15px;font-weight:600;background:#fff;color:' + t.accent + ';cursor:pointer;transition:transform 0.15s;">\
            Join Waitlist\
          </button>\
        </form>\
        <div id="wwz-status-' + slug + '" style="margin-top:12px;font-size:14px;text-align:center;"></div>\
        <div id="wwz-referral-' + slug + '" style="margin-top:12px;font-size:13px;text-align:center;display:none;background:rgba(255,255,255,0.15);border-radius:8px;padding:12px;"></div>\
      </div>';

    var form = host.querySelector("#wwz-form-" + slug);
    var status = host.querySelector("#wwz-status-" + slug);
    var referralBox = host.querySelector("#wwz-referral-" + slug);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = host.querySelector("#wwz-email-" + slug).value.trim();
      if (!email) return;

      var btn = form.querySelector("button");
      btn.textContent = "Joining...";
      btn.disabled = true;
      status.textContent = "";

      // Check for ref code in URL
      var params = new URLSearchParams(window.location.search);
      var refCode = params.get("ref") || "";

      fetch(BASE + "/api/waitlist/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, slug: slug, referrerCode: refCode }),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.error) {
            status.textContent = data.error;
            status.style.color = "#ffcccc";
            btn.textContent = "Join Waitlist";
            btn.disabled = false;
            return;
          }
          form.style.display = "none";
          status.innerHTML = "🎉 You\'re #" + data.position + " in line!";
          status.style.color = "#fff";
          status.style.fontWeight = "bold";
          status.style.fontSize = "18px";
          if (data.referralCode) {
            var shareUrl = data.shareUrl || (BASE + "/w/" + slug + "?ref=" + data.referralCode);
            referralBox.innerHTML = "Share your link to climb the ranks:<br><strong>" + shareUrl + "</strong><br>Referrals: 0";
            referralBox.style.display = "block";
          }
        })
        .catch(function () {
          status.textContent = "Something went wrong. Please try again.";
          status.style.color = "#ffcccc";
          btn.textContent = "Join Waitlist";
          btn.disabled = false;
        });
    });
  });
})();
