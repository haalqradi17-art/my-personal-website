$(function () {
  // السنة الحالية في تذييل الصفحة
  $("#year").text(new Date().getFullYear());

  // تصفية المشاريع حسب التخصص
  $(".filter-btn").on("click", function () {
    const selected = $(this).data("filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    let visibleCount = 0;
    $(".project-item").each(function () {
      const matches = selected === "all" || $(this).data("category") === selected;
      $(this).toggle(matches);
      if (matches) visibleCount++;
    });
    $("#noProjects").toggleClass("d-none", visibleCount !== 0);
  });

  // نافذة تفاصيل المشروع (Modal)
  $(".details-btn").on("click", function () {
    $("#modalTitle").text($(this).data("title"));
    $("#modalDescription").text($(this).data("description"));
    $("#modalTech").text($(this).data("tech"));
    bootstrap.Modal.getOrCreateInstance(document.getElementById("projectModal")).show();
  });

  // تبديل الوضع الفاتح والداكن
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const dark = $("body").hasClass("dark-mode");
    $(this).text(dark ? "☀ الوضع الفاتح" : "☾ الوضع الداكن");
  });

  // التحقق من الحقول أثناء الكتابة
  const validators = {
    fullName: value => value.trim().length >= 3,
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
    subject: value => value.trim().length >= 3,
    message: value => value.trim().length >= 10
  };

  $("#contactForm input, #contactForm textarea").on("input blur", function () {
    const field = this.id;
    if (!validators[field]) return;
    const valid = validators[field]($(this).val());
    $(this).toggleClass("is-valid", valid).toggleClass("is-invalid", !valid && $(this).val().length > 0);
    if ($(this).val().length === 0) $(this).removeClass("is-valid is-invalid");
  });

  // فحص جميع الحقول عند الضغط على زر النموذج
  
});
