// Fade In Animation

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-up');
        }
    });
});

document.querySelectorAll(
    '.video-card, .feature-card, .pricing-card, .step'
).forEach(el => {
    observer.observe(el);
});
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        const increment = target / 50;

        if(count < target){
            counter.innerText =
            Math.ceil(count + increment);

            setTimeout(updateCounter,30);
        }else{
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});