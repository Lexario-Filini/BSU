
const STORAGE_KEY = "sportCenterLessons";
const USER_KEY = "sportCenterUser";

// Начальные данные для первого запуска
const initialData = [
    ["Фитнес", "Групповая тренировка по фитнесу", "2026-11-19", "10:00", "Центральная, 15", "Анна Смирнова", "Взрослые", 15],
    ["Йога", "Занятие по йоге для начинающих", "2026-11-19", "12:00", "Абая, 120", "Мария Иванова", "Взрослые", 12],
    ["Бассейн", "Индивидуальное занятие в бассейне", "2026-11-20", "15:00", "Центральная, 15", "Олег Ким", "Дети", 1],
    ["Тренажерный зал", "Тренировка в тренажерном зале", "2026-11-20", "16:00", "Абая, 120", "Дмитрий Волков", "Взрослые", 10],
    ["Аэробика", "Занятие по аэробике", "2026-11-21", "10:00", "Центральная, 15", "Анна Смирнова", "Взрослые", 15],
    ["Стрейчинг", "Занятие по растяжке", "2026-11-21", "11:00", "Абая, 120", "Мария Иванова", "Взрослые", 12],
    ["Батуты", "Тренировка на батутах", "2026-11-22", "12:00", "Центральная, 15", "Олег Ким", "Дети", 8],
    ["Бассейн", "Семейное занятие в бассейне", "2026-11-22", "13:00", "Абая, 120", "Олег Ким", "Семейное", 10],
    ["Фитнес", "Индивидуальная тренировка по фитнесу", "2026-11-23", "14:00", "Центральная, 15", "Дмитрий Волков", "Взрослые", 1],
    ["Йога", "Групповая тренировка по йоге", "2026-11-23", "15:00", "Абая, 120", "Мария Иванова", "Взрослые", 12],
    ["Пилатес", "Занятие по пилатесу", "2026-11-24", "10:00", "Центральная, 15", "Анна Смирнова", "Взрослые", 10],
    ["Бассейн", "Детская тренировка по плаванию", "2026-11-24", "11:00", "Абая, 120", "Олег Ким", "Дети", 8],
    ["Аэробика", "Тренировка по аэробике для начинающих", "2026-11-25", "12:00", "Центральная, 15", "Мария Иванова", "Взрослые", 15],
    ["Стрейчинг", "Индивидуальное занятие по растяжке", "2026-11-25", "13:00", "Абая, 120", "Анна Смирнова", "Взрослые", 1],
    ["Йога", "Семейная тренировка по йоге", "2026-11-26", "14:00", "Центральная, 15", "Мария Иванова", "Семейное", 10],
    ["Тренажерный зал", "Занятие в тренажерном зале", "2026-11-26", "15:00", "Абая, 120", "Дмитрий Волков", "Взрослые", 10],
    ["Батуты", "Групповое занятие на батутах", "2026-11-27", "16:00", "Центральная, 15", "Олег Ким", "Дети", 8],
    ["Пилатес", "Индивидуальная тренировка по пилатесу", "2026-11-27", "17:00", "Абая, 120", "Анна Смирнова", "Взрослые", 1],
    ["Фитнес", "Тренировка по фитнесу для детей", "2026-11-28", "18:00", "Центральная, 15", "Дмитрий Волков", "Дети", 10],
    ["Бассейн", "Групповое занятие по плаванию", "2026-11-28", "19:00", "Абая, 120", "Олег Ким", "Взрослые", 12]
];


// МОДЕЛЬ
class SportsCenter {

    _objs = [];

    constructor() {
        this.restore();

        // Если данных еще нет, загружаем начальные занятия
        if (this._objs.length === 0 &&
            localStorage.getItem(STORAGE_KEY) === null) {

            initialData.forEach((item, index) => {
                this._objs.push({
                    id: String(index + 1),
                    description: item[1],
                    createdAt: new Date(2026, 9, index + 1),
                    author: "Иванов Иван",
                    photoLink: "",
                    activity: item[0],
                    date: item[2],
                    time: item[3],
                    address: item[4],
                    type: "Групповое",
                    audience: item[6],
                    trainer: item[5],
                    capacity: item[7]
                });
            });

            this.save();
        }
    }

    // Сохранение данных
    save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._objs));
    }

    // Восстановление данных
    restore() {
        let data = localStorage.getItem(STORAGE_KEY);

        if (data) {
            try {
                this._objs = JSON.parse(data);

                this._objs.forEach(obj => {
                    obj.createdAt = new Date(obj.createdAt);
                });
            } catch (error) {
                console.error("Ошибка чтения данных:", error);
                this._objs = [];
            }
        }
    }

    // Проверка объекта
    validateObj(obj) {
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
            return false;
        }

        if (typeof obj.id !== "string" || obj.id.trim() === "") {
            return false;
        }

        if (typeof obj.description !== "string" ||
            obj.description.trim() === "" ||
            obj.description.length >= 200) {
            return false;
        }

        if (!(obj.createdAt instanceof Date) ||
            isNaN(obj.createdAt.getTime())) {
            return false;
        }

        if (typeof obj.author !== "string" || obj.author.trim() === "") {
            return false;
        }

        let fields = [
            "activity", "date", "time", "address",
            "type", "audience", "trainer"
        ];

        for (let field of fields) {
            if (typeof obj[field] !== "string" || obj[field].trim() === "") {
                return false;
            }
        }

        if (!Number.isInteger(obj.capacity) || obj.capacity < 1) {
            return false;
        }

        if (obj.photoLink !== undefined &&
            typeof obj.photoLink !== "string") {
            return false;
        }

        return true;
    }

    // Получение списка
    getObjs(skip = 0, top = 10, filters = {}) {
        if (!Number.isInteger(skip) || skip < 0 ||
            !Number.isInteger(top) || top < 0) {
            return [];
        }

        let result = [...this._objs];

        for (let key of ["activity", "address"]) {
            if (filters[key]) {
                result = result.filter(obj =>
                    obj[key].toLowerCase().includes(filters[key].toLowerCase())
                );
            }
        }

        if (filters.search) {
            let text = filters.search.toLowerCase();

            result = result.filter(obj =>
                obj.activity.toLowerCase().includes(text) ||
                obj.description.toLowerCase().includes(text) ||
                obj.trainer.toLowerCase().includes(text)
            );
        }

        result.sort((a, b) =>
            new Date(a.date + "T" + a.time) -
            new Date(b.date + "T" + b.time)
        );

        return result.slice(skip, skip + top);
    }

    // Получение одного занятия
    getObj(id) {
        return this._objs.find(obj => obj.id === id) || null;
    }

    // Добавление занятия
    addObj(obj) {
        if (!this.validateObj(obj) || this.getObj(obj.id)) {
            return false;
        }

        this._objs.push(obj);
        this.save();

        return true;
    }

    // Изменение занятия
    editObj(id, changes) {
        let obj = this.getObj(id);

        if (!obj || !changes || typeof changes !== "object") {
            return false;
        }

        let allowed = [
            "description", "photoLink", "activity", "date",
            "time", "address", "type", "audience", "trainer", "capacity"
        ];

        for (let key of Object.keys(changes)) {
            if (!allowed.includes(key)) {
                return false;
            }
        }

        let updated = { ...obj, ...changes };

        if (!this.validateObj(updated)) {
            return false;
        }

        Object.assign(obj, changes);
        this.save();

        return true;
    }

    // Удаление занятия
    removeObj(id) {
        let index = this._objs.findIndex(obj => obj.id === id);

        if (index === -1) {
            return false;
        }

        this._objs.splice(index, 1);
        this.save();

        return true;
    }

    // Получение следующего ID
    getNewId() {
        let maxId = 0;

        this._objs.forEach(obj => {
            let number = Number(obj.id);

            if (Number.isInteger(number) && number > maxId) {
                maxId = number;
            }
        });

        return String(maxId + 1);
    }
}


// ПРЕДСТАВЛЕНИЕ
class View {

    constructor(model) {
        this.model = model;
        this.list = document.getElementById("lessonsList");
        this.userInfo = document.getElementById("userInfo");
        this.activityFilter = document.getElementById("activityFilter");
        this.addressFilter = document.getElementById("addressFilter");
        this.loadMoreButton = document.getElementById("loadMoreButton");
        this.loginForm = document.getElementById("loginForm");
        this.logoutButton = document.getElementById("logoutButton");
        this.controls = document.getElementById("controls");
        this.lessonFormBlock = document.getElementById("lessonFormBlock");
        this.lessonForm = document.getElementById("lessonForm");
    }

    // Показ пользователя
    showUser(user) {
        this.userInfo.textContent = user
            ? "Вы вошли как: " + user
            : "Вы не авторизованы";

        this.loginForm.hidden = Boolean(user);
        this.logoutButton.hidden = !user;
        this.controls.hidden = !user;
    }

    // Заполнение фильтров
    showFilters() {
        let activities = [...new Set(
            this.model.getObjs(0, 1000).map(obj => obj.activity)
        )];

        let addresses = [...new Set(
            this.model.getObjs(0, 1000).map(obj => obj.address)
        )];

        let oldActivity = this.activityFilter.value;
        let oldAddress = this.addressFilter.value;

        this.activityFilter.innerHTML =
            '<option value="">Все направления</option>';

        this.addressFilter.innerHTML =
            '<option value="">Все адреса</option>';

        activities.forEach(value => {
            let option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            this.activityFilter.appendChild(option);
        });

        addresses.forEach(value => {
            let option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            this.addressFilter.appendChild(option);
        });

        this.activityFilter.value = oldActivity;
        this.addressFilter.value = oldAddress;
    }

    // Создание карточки
    createCard(obj, user) {
        let card = document.createElement("article");
        card.className = "lesson-card";
        card.dataset.id = obj.id;

        let title = document.createElement("h3");
        title.textContent = obj.activity;

        let description = document.createElement("p");
        description.textContent = obj.description;

        let date = document.createElement("p");
        date.textContent = "Дата: " + obj.date;

        let time = document.createElement("p");
        time.textContent = "Время: " + obj.time;

        let address = document.createElement("p");
        address.textContent = "Адрес: " + obj.address;

        let trainer = document.createElement("p");
        trainer.textContent = "Тренер: " + obj.trainer;

        let audience = document.createElement("p");
        audience.textContent = "Для кого: " + obj.audience;

        card.append(
            title,
            description,
            date,
            time,
            address,
            trainer,
            audience
        );

        if (user && obj.author === user) {
            let editButton = document.createElement("button");
            editButton.type = "button";
            editButton.dataset.action = "edit";
            editButton.textContent = "Редактировать";

            let deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.dataset.action = "delete";
            deleteButton.textContent = "Удалить";

            card.append(editButton, deleteButton);
        }

        return card;
    }

    // Отображение занятий
    showLessons(lessons, user) {
        this.list.innerHTML = "";

        if (lessons.length === 0) {
            this.list.textContent = "Занятия не найдены";
            return;
        }

        lessons.forEach(obj => {
            this.list.appendChild(this.createCard(obj, user));
        });
    }

    // Заполнение формы редактирования
    fillForm(obj) {
        document.getElementById("lessonActivity").value = obj.activity;
        document.getElementById("lessonDescription").value = obj.description;
        document.getElementById("lessonDate").value = obj.date;
        document.getElementById("lessonTime").value = obj.time;
        document.getElementById("lessonAddress").value = obj.address;
        document.getElementById("lessonType").value = obj.type;
        document.getElementById("lessonAudience").value = obj.audience;
        document.getElementById("lessonTrainer").value = obj.trainer;
        document.getElementById("lessonCapacity").value = obj.capacity;

        document.getElementById("lessonFormTitle").textContent =
            "Редактирование занятия";

        this.lessonFormBlock.hidden = false;
    }

    // Очистка формы
    clearForm() {
        this.lessonForm.reset();
        this.lessonFormBlock.hidden = true;
    }
}


// КОНТРОЛЛЕР
const SportsApp = (function () {

    const model = new SportsCenter();
    const view = new View(model);

    let user = localStorage.getItem(USER_KEY) || null;
    let skip = 0;
    const pageSize = 10;
    let editingId = null;

    let filters = {
        activity: "",
        address: "",
        search: ""
    };

    // Обновление списка
    function render(reset = false) {
        if (reset) {
            skip = 0;
        }

        let lessons = model.getObjs(skip, pageSize, filters);

        if (reset) {
            view.list.innerHTML = "";
        }

        lessons.forEach(obj => {
            view.list.appendChild(view.createCard(obj, user));
        });

        view.showUser(user);
        view.showFilters();

        let total = model.getObjs(0, 10000, filters).length;

        view.loadMoreButton.hidden = skip + pageSize >= total;
    }

    // Вход пользователя
    function login(event) {
        event.preventDefault();

        let name = document.getElementById("loginName").value.trim();

        if (!name) {
            alert("Введите имя");
            return;
        }

        user = name;
        localStorage.setItem(USER_KEY, user);

        render(true);
    }

    // Выход пользователя
    function logout() {
        user = null;
        localStorage.removeItem(USER_KEY);

        view.clearForm();
        render(true);
    }

    // Добавление занятия
    function addLesson(event) {
        event.preventDefault();

        if (!user) {
            alert("Сначала войдите в приложение");
            return;
        }

        let obj = {
            id: model.getNewId(),
            description: document.getElementById("lessonDescription").value.trim(),
            createdAt: new Date(),
            author: user,
            photoLink: "",
            activity: document.getElementById("lessonActivity").value.trim(),
            date: document.getElementById("lessonDate").value,
            time: document.getElementById("lessonTime").value,
            address: document.getElementById("lessonAddress").value.trim(),
            type: document.getElementById("lessonType").value,
            audience: document.getElementById("lessonAudience").value,
            trainer: document.getElementById("lessonTrainer").value.trim(),
            capacity: Number(document.getElementById("lessonCapacity").value)
        };

        if (model.addObj(obj)) {
            view.clearForm();
            render(true);
        } else {
            alert("Проверьте правильность заполнения формы");
        }
    }

    // Редактирование занятия
    function editLesson(event) {
        event.preventDefault();

        if (!editingId) {
            return;
        }

        let changes = {
            description: document.getElementById("lessonDescription").value.trim(),
            activity: document.getElementById("lessonActivity").value.trim(),
            date: document.getElementById("lessonDate").value,
            time: document.getElementById("lessonTime").value,
            address: document.getElementById("lessonAddress").value.trim(),
            type: document.getElementById("lessonType").value,
            audience: document.getElementById("lessonAudience").value,
            trainer: document.getElementById("lessonTrainer").value.trim(),
            capacity: Number(document.getElementById("lessonCapacity").value)
        };

        if (model.editObj(editingId, changes)) {
            editingId = null;
            view.clearForm();
            render(true);
        } else {
            alert("Не удалось изменить занятие");
        }
    }

    // Фильтрация
    function applyFilters(event) {
        event.preventDefault();

        filters.activity = view.activityFilter.value;
        filters.address = view.addressFilter.value;
        filters.search = document.getElementById("searchInput").value.trim();

        render(true);
    }

    // Сброс фильтров
    function resetFilters() {
        filters = {
            activity: "",
            address: "",
            search: ""
        };

        render(true);
    }

    // Обработка кнопок карточек через делегирование
    function handleCardClick(event) {
        let button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        let card = button.closest(".lesson-card");

        if (!card) {
            return;
        }

        let id = card.dataset.id;
        let obj = model.getObj(id);

        if (!obj || !user || obj.author !== user) {
            alert("Нет доступа к этому занятию");
            return;
        }

        if (button.dataset.action === "delete") {
            if (confirm("Удалить это занятие?")) {
                model.removeObj(id);
                render(true);
            }
        }

        if (button.dataset.action === "edit") {
            editingId = id;
            view.fillForm(obj);
        }
    }

    // Открытие формы добавления
    function openAddForm() {
        if (!user) {
            alert("Сначала войдите в приложение");
            return;
        }

        editingId = null;
        view.lessonForm.reset();

        document.getElementById("lessonFormTitle").textContent =
            "Новое занятие";

        view.lessonFormBlock.hidden = false;
    }

    // Загрузка следующей страницы
    function loadMore() {
        skip += pageSize;

        let lessons = model.getObjs(skip, pageSize, filters);

        lessons.forEach(obj => {
            view.list.appendChild(view.createCard(obj, user));
        });

        let total = model.getObjs(0, 10000, filters).length;

        view.loadMoreButton.hidden = skip + pageSize >= total;
    }

    // Подключение событий
    function init() {
        view.loginForm.addEventListener("submit", login);

        view.logoutButton.addEventListener("click", logout);

        document.getElementById("filterForm")
            .addEventListener("submit", applyFilters);

        document.getElementById("filterForm")
            .addEventListener("reset", () => {
                setTimeout(resetFilters, 0);
            });

        document.getElementById("addButton")
            .addEventListener("click", openAddForm);

        document.getElementById("cancelButton")
            .addEventListener("click", () => {
                editingId = null;
                view.clearForm();
            });

        view.lessonForm.addEventListener("submit", event => {
            if (editingId) {
                editLesson(event);
            } else {
                addLesson(event);
            }
        });

        view.list.addEventListener("click", handleCardClick);

        view.loadMoreButton.addEventListener("click", loadMore);

        render(true);
    }

    return {
        init
    };

})();


// Запуск приложения
SportsApp.init();
