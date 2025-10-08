document.addEventListener('DOMContentLoaded', () => {
    const videoContainer = document.querySelector('.video');
    const videoTrigger = document.querySelector('.video__play');
    const video = document.querySelector('.video__player');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            } else {
                if (!video.paused) {
                    video.pause();
                }
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(video);

    videoTrigger.addEventListener('click', () => {
        videoContainer.classList.add('video--active');
        
        const source = document.createElement('source');
        source.setAttribute('src', './images/video.mp4');
        source.setAttribute('type', 'video/mp4');
        
        video.controls = true;
        video.volume = 0.2;
        video.appendChild(source);
        video.play();
    });


    // Rank tabs
    const tabsList = document.querySelector('.rank__list');
    const rankItems = document.querySelectorAll('.rank__item');
    const imageEl = document.querySelector('.rank__current-item-image img');
    const requiresList = document.querySelector('.rank__current-item-required ul');

    const ACTIVE_CLASS = 'rank__item--active';

    const tabsMap = {
        1: {
            image: "rank-1.png",
            requires: ["зарегистрироваться на сайте store.pfcsochi.ru"],
        },
        2: {
            image: "rank-2.png",
            requires: [
                "приобрести билеты/абонементы/подарочные сертификаты/атрибутику на сумму от 50 000 рублей",
                "получить 5 ДОСТИЖЕНИЙ",
                "пройти 1 ЧЕЛЛЕНДЖ",
                "выполнить 1 ЗАДАНИЕ"
            ],
        },
        3: {
            image: "rank-3.png",
            requires: [
                "приобрести билеты/абонементы/подарочные сертификаты/атрибутику на сумму от 100 000 рублей",
                "получить 10 ДОСТИЖЕНИЙ",
                "пройти 2 ЧЕЛЛЕНДЖА",
                "выполнить 2 ЗАДАНИЯ"
            ],
        },
        4: {
            image: "rank-4.png",
            requires: [
                "приобрести билеты/абонементы/подарочные сертификаты/атрибутику на сумму от 200 000 рублей",
                "получить 15 ДОСТИЖЕНИЙ",
                "пройти 3 ЧЕЛЛЕНДЖА",
                "выполнить 3 ЗАДАНИЯ"
            ],
        },
        5: {
            image: "rank-5.png",
            requires: [
                "приобрести билеты/абонементы/подарочные сертификаты/атрибутику на сумму от 400 000 рублей",
                "получить 20 ДОСТИЖЕНИЙ",
                "пройти 4 ЧЕЛЛЕНДЖА",
                "выполнить 4 ЗАДАНИЯ"
            ],
        },
    };

    tabsList.addEventListener('click', (e) => {
        const clickedTab = e.target.closest('.rank__item');

        if (!clickedTab) return;

        const currentId = clickedTab.dataset.tab;
        const tabData = tabsMap[currentId];

        if (!tabData) return;

        rankItems.forEach(item => item.classList.remove(ACTIVE_CLASS));
        clickedTab.classList.add(ACTIVE_CLASS);

        if (imageEl) {
            imageEl.src = `./images/${tabData.image}`;
        }

        if (requiresList) {
            requiresList.innerHTML = tabData.requires.map(req => `<li>${req}</li>`).join('');
        }
    });

    // Sliders

    const swiper = new Swiper('.achievements__slider', {
        slidesPerView: 4,
        spaceBetween: 20,

        navigation: {
            nextEl: '.achievements__slider-next',
            prevEl: '.achievements__slider-prev',
        },
    });

    const swiper2 = new Swiper('.challenges__slider', {
        slidesPerView: 4,
        spaceBetween: 20,

        navigation: {
            nextEl: '.challenges__slider-next',
            prevEl: '.challenges__slider-prev',
        },
    });

    
    // Accordeons
    const faqContainer = document.querySelector('.faq__list');

    faqContainer.addEventListener('click', (e) => {
        const button = e.target.closest('.faq__item-button');
        
        if (button) {
            button.parentNode.classList.toggle('faq__item--active');
        }
    });
});