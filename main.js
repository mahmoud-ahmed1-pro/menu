document.addEventListener("DOMContentLoaded", () => {
    // تم تعديل الكلاس هنا ليصبح بحروف صغيرة ليطابق الـ HTML الجديد
    const buttons = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const buttonCategory = button.getAttribute("data-category").toLowerCase().trim();

            menuItems.forEach((item) => {
                const itemCategory = item.getAttribute("data-category").toLowerCase().trim();

                if (buttonCategory === "all" || buttonCategory === itemCategory) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});