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

    let currentId = 1;
    let index = 0;

    tabsList.addEventListener('click', (e) => {
        const clickedTab = e.target.closest('.rank__item');
        const newId = clickedTab?.dataset.tab;

        if (!newId || newId === currentId) return;

        currentId = newId;
        const tabData = tabsMap[currentId];

        if (!tabData) return;

        rankItems.forEach(item => item.classList.remove(ACTIVE_CLASS));
        clickedTab.classList.add(ACTIVE_CLASS);

        if (imageEl) {
            changeImage(imageEl, `./images/${tabData.image}`)
        }

        if (requiresList) {
            const oldItems = requiresList.querySelectorAll('li');
            const newItems = tabData.requires;
            
            changeItems({
                list: requiresList,
                index,
                oldItems,
                newItems
            });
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

        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            600: {
                slidesPerView: 2,
            },
            900: {
                slidesPerView: 3,
            },
            1024: {
                slidesPerView: 4
            }
        }
    });

    const swiper2 = new Swiper('.challenges__slider', {
        slidesPerView: 4,
        spaceBetween: 20,

        navigation: {
            nextEl: '.challenges__slider-next',
            prevEl: '.challenges__slider-prev',
        },

        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 4
            }
        }
    });

    
    // Accordeons
    const faqContainer = document.querySelector('.faq__list');

    faqContainer.addEventListener('click', (e) => {
        const button = e.target.closest('.faq__item-button');
        
        if (button) {
            button.parentNode.classList.toggle('faq__item-top--active');
        }
    });


    // Inputs

    document.querySelectorAll('.contact-manager__form-group .input').forEach((input) => {
        input.addEventListener('blur', () => {
            
            if (input.value) {
                console.log(input.classList);
                input.classList.add('not-empty');
            } else {
                input.classList.remove('not-empty');
            }
        });
    });
});

function changeImage(img, src) {
    img.classList.add('fade-out');

    setTimeout(() => {
        img.src = src;

        img.onload = () => {
          img.classList.remove('fade-out');
        };
    }, 300);
}

function updateList(ul, newItems) {
    const oldHeight = ul.scrollHeight;
    ul.style.height = oldHeight + 'px';

    requestAnimationFrame(() => {
        ul.innerHTML = newItems;

        const newHeight = ul.scrollHeight;

        ul.style.height = newHeight + 'px';

        ul.addEventListener('transitionend', function handler() {
            ul.style.height = '';
            ul.removeEventListener('transitionend', handler);
        });
    });
}

function changeItems({list, index, oldItems, newItems}) {
    const oldHeight = list.offsetHeight;

    list.innerHTML = '';

    newItems.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        li.style.opacity = 0;
        li.style.transform = 'translateY(10px)';
        list.appendChild(li);
    });

    const newHeight = list.offsetHeight;
    list.style.height = oldHeight + 'px';

    void list.offsetHeight;

    gsap.to(list, {
        duration: 0.3,
        height: newHeight,
        ease: "power2.out",
        onComplete: () => {
            list.style.height = 'auto';
        }
    });

    gsap.to(list.querySelectorAll('li'), {
        duration: 0.3,
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: "power2.out"
    });

    index++;
}