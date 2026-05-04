    const NOTE_KEY = 'my_notes';
    const THEME_KEY = 'theme';

    const noteInput = document.getElementById('noteInput');
    const addBtn = document.getElementById('addBtn');
    const notesList = document.getElementById('notesList');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const themeBtn = document.getElementById('themeBtn');

    let notes = [];

    function loadNotes() {
        const savedNotes = localStorage.getItem(NOTE_KEY);
        if (savedNotes !== null) {
            notes = JSON.parse(savedNotes);
        }
        renderNotes();
    }

    function saveNotes() {
        localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
    }

    function renderNotes() {
    if (!notesList) return;
    
    notesList.innerHTML = '';
    
    if (notes.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.style.textAlign = 'center';
        emptyLi.style.color = 'var(--text-color)';
        emptyLi.style.opacity = '0.7';
        emptyLi.textContent = 'Нет заметок';
        notesList.appendChild(emptyLi);
        return;
    }
    
    notes.forEach((note, index) => {
        const li = document.createElement('li');
        
        const span = document.createElement('span');
        span.textContent = note;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.className = 'delete-note';
        deleteBtn.addEventListener('click', () => deleteNote(index));
        
        li.appendChild(span);
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
    }

    function addNote() {
        if (!noteInput) return;
        const text = noteInput.value.trim();
        if (text === '') {
            alert('Введите текст заметки');
            return;
        }
        notes.push(text);
        saveNotes();
        renderNotes();
        noteInput.value = '';
        noteInput.focus();
    }

    function deleteNote(index) {
        notes.splice(index, 1);
        saveNotes();
        renderNotes();
    }

    function clearAllNotes() {
        if (notes.length === 0) return;
        if (confirm('Удалить все заметки?')) {
            notes = [];
            saveNotes();
            renderNotes();
        }
    }

    if (addBtn) {
        addBtn.addEventListener('click', addNote);
    }

    if (noteInput) {
        noteInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addNote();
        });
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', clearAllNotes);
    }

    function setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeBtn) themeBtn.textContent = 'Светлая тема';
            localStorage.setItem(THEME_KEY, 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            if (themeBtn) themeBtn.textContent = 'Темная тема';
            localStorage.setItem(THEME_KEY, 'light');
        }
    }

    if (themeBtn) {
        const savedTheme = localStorage.getItem(THEME_KEY);
        if (savedTheme === 'dark') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
        
        themeBtn.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }
    const statusText = document.getElementById('status');
    const checkBtn = document.getElementById('checkBtn');

    if ('serviceWorker' in navigator) {
        if (statusText) {
            navigator.serviceWorker
                .register('./sw.js')
                .then(reg => {
                    if (statusText) statusText.textContent = "SW зарегистрирован!";
                })
                .catch(err => {
                    if (statusText) statusText.textContent = "Запустите через localhost!";
                });
        }
    }

    if (checkBtn && statusText) {
        checkBtn.addEventListener('click', () => {
            statusText.textContent = navigator.online ? "Сеть есть" : "Офлайн!";
        });
    }

    loadNotes();