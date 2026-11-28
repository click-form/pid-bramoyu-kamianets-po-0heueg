document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // Translations Dictionary
    const translations = {
        uk: {
            brand_subtitle: "Кафе у фортеці",
            nav_home: "Головна",
            nav_about: "Про нас",
            nav_services: "Меню",
            nav_gallery: "Галерея",
            nav_contacts: "Контакти",
            hero_badge: "Кам'янець-Подільський",
            hero_title: "Кафе «Під Брамою» — затишний куточок з видом на Стару фортецю",
            hero_desc: "Відчуйте дух середньовіччя та насолодіться вишуканими стравами української, вірменської та європейської кухонь у самому серці історичного міста.",
            btn_menu: "Переглянути меню",
            btn_contacts: "Як нас знайти",
            features_title: "Чому обирають нас",
            features_subtitle: "Особлива атмосфера та бездоганний сервіс біля стін древньої фортеці",
            feat_1_title: "Унікальна локація",
            feat_1_desc: "Заклад розташований у вартових приміщеннях сторожової вежі міських воріт навпроти Старої фортеці.",
            feat_2_title: "Різноманітність кухонь",
            feat_2_desc: "Поєднання найкращих традицій української, вірменської та європейської кухонь, великий вибір м'ясних страв.",
            feat_3_title: "Літній майданчик",
            feat_3_desc: "Затишна тераса з захоплюючим краєвидом на величну фортецю та мальовничий каньйон річки Смотрич.",
            cta_title: "Завітайте до нас після прогулянки містом",
            cta_desc: "Ми працюємо щодня з 11:00 до 23:00. Вулиця Замкова, 1А, Кам'янець-Подільський.",
            btn_contact_us: "Зв'язатися з нами",
            footer_desc: "Затишне кафе біля Старої фортеці у Кам'янці-Подільському.",
            footer_hours_title: "Графік роботи",
            footer_hours: "Пн-Нд: 11:00 - 23:00",
            footer_contacts_title: "Контакти",
            all_rights: "Усі права захищені.",
            about_page_title: "Про наше кафе",
            about_page_subtitle: "Історія, атмосфера та традиції гостинності біля старовинних стін",
            about_heading: "Унікальне розташування та старовинний інтер'єр",
            about_p1: "Кафе «Під Брамою» розташоване унікально та мальовничо — навпроти легендарної Старої фортеці у Кам'янці-Подільському, у вартових приміщеннях сторожової вежі міських воріт.",
            about_p2: "Інтер'єр закладу виконаний у старовинному стилі та доповнений кованими деталями, оздобленням диким каменем, масивними меблями з натурального дерева й елементами декору під старовинну зброю.",
            about_p3: "У закладі на гостей чекають смачні страви української, вірменської та європейської кухонь, а також великий вибір м'ясних страв і десертів. У розпорядженні відвідувачів є затишний основний зал та літній майданчик, з якого відкривається захоплюючий краєвид на величну фортецю та каньйон річки Смотрич.",
            about_p4: "Це ідеальне місце для відпочинку після пішохідної прогулянки історичною частиною міста, де можна насолодитися гостинною атмосферою, відмінним сервісом та мальовничими пейзажами древнього Кам'янця.",
            menu_page_title: "Наше меню",
            menu_page_subtitle: "Страви української, вірменської та європейської кухонь",
            dish_1_name: "Страви української та вірменської кухні",
            dish_1_desc: "Традиційні м'ясні страви, приготовані за найкращими рецептами у старовинній атмосфері закладу.",
            dish_2_name: "Фірмові десерти",
            dish_2_desc: "Свіжі та ніжні десерти власного приготування, які чудово доповнять вашу каву або чай.",
            menu_note: "Запрошуємо скуштувати наші фірмові страви безпосередньо у закладі біля Старої фортеці!",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосфера нашого закладу та краєвиди навколо",
            contacts_page_title: "Контакти",
            contacts_page_subtitle: "Чекаємо на вас у нашому затишному кафе",
            contacts_info_title: "Наші координати",
            contact_address_label: "Адреса:",
            contact_phone_label: "Телефон:",
            contact_email_label: "Email:",
            contact_hours_label: "Години роботи:",
            btn_open_map: "Відкрити в Google Maps",
            map_note: "Кафе «Під Брамою» розташоване навпроти Старої фортеці.",
            btn_view_map: "Переглянути на карті"
        },
        ru: {
            brand_subtitle: "Кафе в крепости",
            nav_home: "Главная",
            nav_about: "О нас",
            nav_services: "Меню",
            nav_gallery: "Галерея",
            nav_contacts: "Контакты",
            hero_badge: "Каменец-Подольский",
            hero_title: "Кафе «Под Брамой» — уютный уголок с видом на Старую крепость",
            hero_desc: "Почувствуйте дух средневековья и насладитесь изысканными блюдами украинской, армянской и европейской кухонь в самом сердце исторического города.",
            btn_menu: "Посмотреть меню",
            btn_contacts: "Как нас найти",
            features_title: "Почему выбирают нас",
            features_subtitle: "Особая атмосфера и безупречный сервис у стен древней крепости",
            feat_1_title: "Уникальная локация",
            feat_1_desc: "Заведение расположено в караульных помещениях сторожевой башни городских ворот напротив Старой крепости.",
            feat_2_title: "Разнообразие кухонь",
            feat_2_desc: "Сочетание лучших традиций украинской, армянской и европейской кухонь, большой выбор мясных блюд.",
            feat_3_title: "Летняя площадка",
            feat_3_desc: "Уютная терраса с захватывающим видом на величественную крепость и живописный каньон реки Смотрич.",
            cta_title: "Посетите нас после прогулки по городу",
            cta_desc: "Мы работаем ежедневно с 11:00 до 23:00. Улица Замковая, 1А, Каменец-Подольский.",
            btn_contact_us: "Связаться с нами",
            footer_desc: "Уютное кафе у Старой крепости в Каменце-Подольском.",
            footer_hours_title: "График работы",
            footer_hours: "Пн-Вс: 11:00 - 23:00",
            footer_contacts_title: "Контакты",
            all_rights: "Все права защищены.",
            about_page_title: "О нашем кафе",
            about_page_subtitle: "История, атмосфера и традиции гостеприимства у старинных стен",
            about_heading: "Уникальное расположение и старинный интерьер",
            about_p1: "Кафе «Под Брамой» расположено уникально и живописно — напротив легендарной Старой крепости в Каменце-Подольском, в караульных помещениях сторожевой башни городских ворот.",
            about_p2: "Интерьер заведения выполнен в старинном стиле и дополнен коваными деталями, отделкой диким камнем, массивной мебелью из натурального дерева и элементами декора под старинное оружие.",
            about_p3: "В заведении гостей ждут вкусные блюда украинской, армянской и европейской кухонь, а также большой выбор мясных блюд и десертов. В распоряжении посетителей есть уютный основной зал и летняя площадка, с которой открывается захватывающий вид на величественную крепость и каньон реки Смотрич.",
            about_p4: "Это идеальное место для отдыха после пешеходной прогулки по исторической части города, где можно насладиться гостеприимной атмосферой, отличным сервисом и живописными пейзажами древнего Камянца.",
            menu_page_title: "Наше меню",
            menu_page_subtitle: "Блюда украинской, армянской и европейской кухонь",
            dish_1_name: "Блюда украинской и армянской кухни",
            dish_1_desc: "Традиционные мясные блюда, приготовленные по лучшим рецептам в старинной атмосфере заведения.",
            dish_2_name: "Фирменные десерты",
            dish_2_desc: "Свежие и нежные десерты собственного приготовления, которые прекрасно дополнят ваш кофе или чай.",
            menu_note: "Приглашаем отведать наши фирменные блюда непосредственно в заведении у Старой крепости!",
            gallery_page_title: "Фотогалерея",
            gallery_page_subtitle: "Атмосфера нашего заведения и виды вокруг",
            contacts_page_title: "Контакты",
            contacts_page_subtitle: "Ждем вас в нашем уютном кафе",
            contacts_info_title: "Наши координаты",
            contact_address_label: "Адрес:",
            contact_phone_label: "Телефон:",
            contact_email_label: "Email:",
            contact_hours_label: "Часы работы:",
            btn_open_map: "Открыть в Google Maps",
            map_note: "Кафе «Под Брамой» расположено напротив Старой крепости.",
            btn_view_map: "Посмотреть на карте"
        },
        en: {
            brand_subtitle: "Cafe in the fortress",
            nav_home: "Home",
            nav_about: "About us",
            nav_services: "Menu",
            nav_gallery: "Gallery",
            nav_contacts: "Contacts",
            hero_badge: "Kamianets-Podilskyi",
            hero_title: "Pid Bramoyu Cafe — A cozy corner overlooking the Old Fortress",
            hero_desc: "Experience the spirit of the Middle Ages and enjoy exquisite dishes of Ukrainian, Armenian, and European cuisines in the heart of the historic city.",
            btn_menu: "View Menu",
            btn_contacts: "Find Us",
            features_title: "Why Choose Us",
            features_subtitle: "Special atmosphere and impeccable service near the walls of the ancient fortress",
            feat_1_title: "Unique Location",
            feat_1_desc: "Located in the guardrooms of the old city gate tower right opposite the Old Fortress.",
            feat_2_title: "Diverse Cuisines",
            feat_2_desc: "A combination of the best traditions of Ukrainian, Armenian, and European cuisines with a great selection of meat dishes.",
            feat_3_title: "Summer Terrace",
            feat_3_desc: "A cozy terrace with a breathtaking view of the majestic fortress and the Smotrych River canyon.",
            cta_title: "Visit us after a city walk",
            cta_desc: "Open daily from 11:00 to 23:00. 1A Zamkova St., Kamianets-Podilskyi.",
            btn_contact_us: "Contact Us",
            footer_desc: "Cozy cafe near the Old Fortress in Kamianets-Podilskyi.",
            footer_hours_title: "Working Hours",
            footer_hours: "Mon-Sun: 11:00 - 23:00",
            footer_contacts_title: "Contacts",
            all_rights: "All rights reserved.",
            about_page_title: "About Our Cafe",
            about_page_subtitle: "History, atmosphere, and traditions of hospitality near ancient walls",
            about_heading: "Unique Location and Vintage Interior",
            about_p1: "Pid Bramoyu Cafe is uniquely and picturesquely situated opposite the legendary Old Fortress in Kamianets-Podilskyi, inside the guardrooms of the city gate watchtower.",
            about_p2: "The interior is designed in a vintage style, complemented by forged metal details, wild stone finishing, massive natural wood furniture, and antique weapon decor elements.
",
            about_p3: "Guests are welcome to enjoy delicious Ukrainian, Armenian, and European dishes, as well as a wide selection of meat specialties and desserts. Visitors can choose between a cozy main hall and a summer terrace with stunning views of the majestic fortress and the Smotrych River canyon.",
            about_p4: "This is the perfect place to relax after a walking tour of the historic part of the city, where you can enjoy a hospitable atmosphere, excellent service, and picturesque landscapes of ancient Kamianets.",
            menu_page_title: "Our Menu",
            menu_page_subtitle: "Ukrainian, Armenian, and European cuisines",
            dish_1_name: "Ukrainian & Armenian Cuisines",
            dish_1_desc: "Traditional meat dishes prepared according to the best recipes in the vintage atmosphere of the venue.",
            dish_2_name: "Signature Desserts",
            dish_2_desc: "Fresh homemade desserts that perfectly complement your coffee or tea.",
            menu_note: "We invite you to taste our signature dishes directly at the venue near the Old Fortress!",
            gallery_page_title: "Photo Gallery",
            gallery_page_subtitle: "Atmosphere of our venue and surrounding views",
            contacts_page_title: "Contacts",
            contacts_page_subtitle: "We look forward to welcoming you to our cozy cafe",
            contacts_info_title: "Our Coordinates",
            contact_address_label: "Address:",
            contact_phone_label: "Phone:",
            contact_email_label: "Email:",
            contact_hours_label: "Working Hours:",
            btn_open_map: "Open in Google Maps",
            map_note: "Pid Bramoyu Cafe is located opposite the Old Fortress.",
            btn_view_map: "View on Map"
        }
    };

    function setLanguage(lang) {
        if (!translations[lang]) return;
        localStorage.setItem('preferred_lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        document.documentElement.setAttribute('lang', lang);
    }

    const savedLang = localStorage.getItem('preferred_lang') || 'uk';
    setLanguage(savedLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});
