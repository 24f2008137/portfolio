var items = document.querySelectorAll(".about .card, .projects .card, .skills .card, .contact .card");

items.forEach(function (item) {
    item.classList.add("reveal");
});

var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

items.forEach(function (item) {
    observer.observe(item);
});