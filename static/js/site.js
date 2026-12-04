(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI(theme) {
    var isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#0F1412" : "#F2F4F0");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      var label = isDark
        ? themeToggle.getAttribute("data-label-light")
        : themeToggle.getAttribute("data-label-dark");
      if (label) {
        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
      }
    }
  }

  var initial = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncThemeUI(initial);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("theme", next);
      } catch (_) {}
      syncThemeUI(next);
    });
  }

  var copyButtons = document.querySelectorAll("[data-copy-email]");
  copyButtons.forEach(function (copyBtn) {
    var timer = null;
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-copy-email");
      var copiedText = copyBtn.getAttribute("data-copied");
      var defaultText = copyBtn.getAttribute("data-default");
      var labelEl = copyBtn.querySelector("[data-copy-label]");
      var statusEl = copyBtn.parentElement ? copyBtn.parentElement.querySelector("[data-copy-status]") : null;
      if (!email || !navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(function () {
        if (labelEl && copiedText) labelEl.textContent = copiedText;
        if (statusEl && copiedText) statusEl.textContent = copiedText;
        copyBtn.classList.add("is-copied");
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          if (labelEl && defaultText) labelEl.textContent = defaultText;
          if (statusEl) statusEl.textContent = "";
          copyBtn.classList.remove("is-copied");
        }, 2000);
      });
    });
  });

  var filterButtons = document.querySelectorAll("[data-filter]");
  var projectItems = document.querySelectorAll("[data-project-item]");
  if (filterButtons.length > 0 && projectItems.length > 0) {
    var applyFilter = function (group, updateUrl) {
      var valid = false;
      filterButtons.forEach(function (btn) {
        if (btn.getAttribute("data-filter") === group) valid = true;
      });
      var activeGroup = valid ? group : "all";

      filterButtons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-filter") === activeGroup;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      projectItems.forEach(function (item) {
        var itemGroup = item.getAttribute("data-group");
        var visible = activeGroup === "all" || itemGroup === activeGroup;
        item.hidden = !visible;
      });

      var grid = document.querySelector("[data-project-grid]");
      if (grid) {
        var visibleCount = grid.querySelectorAll("[data-project-item]:not([hidden])").length;
        grid.classList.toggle("is-single", visibleCount === 1);
      }

      if (updateUrl && window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (activeGroup === "all") {
          url.searchParams.delete("group");
        } else {
          url.searchParams.set("group", activeGroup);
        }
        window.history.replaceState({}, "", url.toString());
      }
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter") || "all", true);
      });
    });

    try {
      var params = new URLSearchParams(window.location.search);
      var initialGroup = params.get("group");
      if (initialGroup) applyFilter(initialGroup, false);
    } catch (_) {}
  }
})();
