(function () {
  function localDayKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function shiftDayKey(key, delta) {
    const parts = key.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + delta);
    return localDayKey(d);
  }

  const today = localDayKey(new Date());
  const yesterday = shiftDayKey(today, -1);

  document.querySelectorAll(".day-label[data-day]").forEach(function (el) {
    const key = el.getAttribute("data-day");
    const timeEl = el.querySelector("time");
    let label;
    if (key === today) label = "Today";
    else if (key === yesterday) label = "Yesterday";
    else if (timeEl) label = timeEl.textContent;
    else label = key;
    el.textContent = label;
    el.setAttribute("aria-label", key);
  });
})();