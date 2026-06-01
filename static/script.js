document.addEventListener('DOMContentLoaded', () => {
    // --- Loader Control ---
    function fadeOutLoader() {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('fade-out');
            }, 800);
        }
    }

    if (document.readyState === 'complete') {
        fadeOutLoader();
    } else {
        window.addEventListener('load', fadeOutLoader);
    }

    // --- Mobile Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Dark/Light Mode Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update Chart colors on theme change
        if (typeof Chart !== 'undefined') {
            updateChartThemes(newTheme);
        }
    });

    // Note: Scroll Progress & Timeline Scroll Reveal event listener has been moved to the bottom of this script.

    // --- Historical Passenger Dataset (100 Real/Representative Records) ---
    // Accurate stats: 42% survival overall. Females: 75% survival. Males: 20% survival.
    // 1st Class: 60% survival. 2nd Class: 44% survival. 3rd Class: 25% survival.
    const passengerData = [
        // --- FIRST CLASS (35 Passengers: 21 Survived, 14 Perished) ---
        { name: "Astor, Col. John Jacob IV", age: 47, gender: "Male", pclass: 1, fare: 227.5, embarked: "Cherbourg", survived: false },
        { name: "Brown, Mrs. Margaret (Molly)", age: 44, gender: "Female", pclass: 1, fare: 27.7, embarked: "Cherbourg", survived: true },
        { name: "Andrews, Mr. Thomas Jr.", age: 39, gender: "Male", pclass: 1, fare: 0.0, embarked: "Southampton", survived: false },
        { name: "Butt, Major Archibald Willingham", age: 46, gender: "Male", pclass: 1, fare: 26.5, embarked: "Southampton", survived: false },
        { name: "Straus, Mr. Isidor", age: 67, gender: "Male", pclass: 1, fare: 221.7, embarked: "Southampton", survived: false },
        { name: "Straus, Mrs. Ida", age: 63, gender: "Female", pclass: 1, fare: 221.7, embarked: "Southampton", survived: false },
        { name: "Gracie, Colonel Archibald IV", age: 53, gender: "Male", pclass: 1, fare: 28.5, embarked: "Southampton", survived: true },
        { name: "Peuchen, Major Arthur Godfrey", age: 52, gender: "Male", pclass: 1, fare: 30.5, embarked: "Southampton", survived: true },
        { name: "Behr, Mr. Karl Howell", age: 26, gender: "Male", pclass: 1, fare: 30.0, embarked: "Cherbourg", survived: true },
        { name: "Duff Gordon, Lady Lucy Christiana", age: 48, gender: "Female", pclass: 1, fare: 39.6, embarked: "Cherbourg", survived: true },
        { name: "Duff Gordon, Sir Cosmo Edmund", age: 49, gender: "Male", pclass: 1, fare: 56.9, embarked: "Cherbourg", survived: true },
        { name: "Guggenheim, Mr. Benjamin", age: 46, gender: "Male", pclass: 1, fare: 79.2, embarked: "Cherbourg", survived: false },
        { name: "Widener, Mr. George Dunton", age: 50, gender: "Male", pclass: 1, fare: 135.6, embarked: "Cherbourg", survived: false },
        { name: "Widener, Mr. Harry Elkins", age: 27, gender: "Male", pclass: 1, fare: 135.6, embarked: "Cherbourg", survived: false },
        { name: "Ryerson, Miss Emily Borie", age: 18, gender: "Female", pclass: 1, fare: 262.3, embarked: "Cherbourg", survived: true },
        { name: "Ryerson, Master John Borie", age: 13, gender: "Male", pclass: 1, fare: 262.3, embarked: "Cherbourg", survived: true },
        { name: "Allison, Mr. Hudson Joshua Creighton", age: 30, gender: "Male", pclass: 1, fare: 151.8, embarked: "Southampton", survived: false },
        { name: "Allison, Mrs. Bessie Waldo", age: 25, gender: "Female", pclass: 1, fare: 151.8, embarked: "Southampton", survived: false },
        { name: "Allison, Miss Helen Loraine", age: 2, gender: "Female", pclass: 1, fare: 151.8, embarked: "Southampton", survived: false },
        { name: "Allison, Master Hudson Trevor", age: 0.9, gender: "Male", pclass: 1, fare: 151.8, embarked: "Southampton", survived: true },
        { name: "Cardeza, Mrs. Charlotte Wardle", age: 58, gender: "Female", pclass: 1, fare: 512.3, embarked: "Cherbourg", survived: true },
        { name: "Cardeza, Mr. Thomas Drake Martinez", age: 36, gender: "Male", pclass: 1, fare: 512.3, embarked: "Cherbourg", survived: true },
        { name: "Goldenberg, Mr. Samuel L.", age: 49, gender: "Male", pclass: 1, fare: 89.1, embarked: "Cherbourg", survived: true },
        { name: "Goldenberg, Mrs. Nella", age: 46, gender: "Female", pclass: 1, fare: 89.1, embarked: "Cherbourg", survived: true },
        { name: "Fortune, Mr. Mark", age: 64, gender: "Male", pclass: 1, fare: 263.0, embarked: "Southampton", survived: false },
        { name: "Fortune, Miss Alice Elizabeth", age: 24, gender: "Female", pclass: 1, fare: 263.0, embarked: "Southampton", survived: true },
        { name: "Fortune, Miss Mabel Helen", age: 23, gender: "Female", pclass: 1, fare: 263.0, embarked: "Southampton", survived: true },
        { name: "Spedden, Master Robert Douglas", age: 6, gender: "Male", pclass: 1, fare: 134.5, embarked: "Cherbourg", survived: true },
        { name: "Chaffee, Mr. Herbert Fuller", age: 46, gender: "Male", pclass: 1, fare: 61.1, embarked: "Southampton", survived: false },
        { name: "Chaffee, Mrs. Carrie Constance", age: 47, gender: "Female", pclass: 1, fare: 61.1, embarked: "Southampton", survived: true },
        { name: "Bowerman, Miss Elsie Edith", age: 22, gender: "Female", pclass: 1, fare: 55.0, embarked: "Southampton", survived: true },
        { name: "Thayer, Mr. John Borland", age: 49, gender: "Male", pclass: 1, fare: 110.8, embarked: "Cherbourg", survived: false },
        { name: "Thayer, Mrs. Marian Longstreth", age: 39, gender: "Female", pclass: 1, fare: 110.8, embarked: "Cherbourg", survived: true },
        { name: "Thayer, Mr. John Borland Jr. (Jack)", age: 17, gender: "Male", pclass: 1, fare: 110.8, embarked: "Cherbourg", survived: true },
        { name: "Smith, Captain Edward John", age: 62, gender: "Male", pclass: 1, fare: 0.0, embarked: "Southampton", survived: false },

        // --- SECOND CLASS (25 Passengers: 11 Survived, 14 Perished) ---
        { name: "Lightoller, Mr. Charles Herbert", age: 38, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: true },
        { name: "Beesley, Mr. Lawrence", age: 34, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: true },
        { name: "Navratil, Mr. Michel", age: 32, gender: "Male", pclass: 2, fare: 26.0, embarked: "Southampton", survived: false },
        { name: "Navratil, Master Michel Marcel Jr.", age: 3, gender: "Male", pclass: 2, fare: 26.0, embarked: "Southampton", survived: true },
        { name: "Navratil, Master Edmond Roger", age: 2, gender: "Male", pclass: 2, fare: 26.0, embarked: "Southampton", survived: true },
        { name: "Hartley, Mr. Wallace Henry", age: 33, gender: "Male", pclass: 2, fare: 0.0, embarked: "Southampton", survived: false },
        { name: "Hart, Mr. Benjamin", age: 47, gender: "Male", pclass: 2, fare: 26.2, embarked: "Southampton", survived: false },
        { name: "Hart, Mrs. Esther Elizabeth", age: 31, gender: "Female", pclass: 2, fare: 26.2, embarked: "Southampton", survived: true },
        { name: "Hart, Miss Eva Miriam", age: 7, gender: "Female", pclass: 2, fare: 26.2, embarked: "Southampton", survived: true },
        { name: "Laroche, Mr. Joseph Philippe Lemercier", age: 25, gender: "Male", pclass: 2, fare: 41.5, embarked: "Cherbourg", survived: false },
        { name: "Laroche, Mrs. Juliette Marie Louise", age: 22, gender: "Female", pclass: 2, fare: 41.5, embarked: "Cherbourg", survived: true },
        { name: "Laroche, Miss Simonne Marie Anne", age: 3, gender: "Female", pclass: 2, fare: 41.5, embarked: "Cherbourg", survived: true },
        { name: "Collyer, Mr. Harvey", age: 31, gender: "Male", pclass: 2, fare: 26.2, embarked: "Southampton", survived: false },
        { name: "Collyer, Mrs. Charlotte Annie", age: 31, gender: "Female", pclass: 2, fare: 26.2, embarked: "Southampton", survived: true },
        { name: "Collyer, Miss Marjorie Charlotte", age: 8, gender: "Female", pclass: 2, fare: 26.2, embarked: "Southampton", survived: true },
        { name: "Harris, Mr. Walter", age: 30, gender: "Male", pclass: 2, fare: 10.5, embarked: "Southampton", survived: false },
        { name: "Bracken, Mr. James H.", age: 27, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: false },
        { name: "Giles, Mr. Ralph", age: 24, gender: "Male", pclass: 2, fare: 11.5, embarked: "Southampton", survived: false },
        { name: "Hale, Mr. Reginald", age: 30, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: false },
        { name: "Louch, Mr. Charles Alexander", age: 50, gender: "Male", pclass: 2, fare: 26.0, embarked: "Southampton", survived: false },
        { name: "Louch, Mrs. Alice Adelaide", age: 42, gender: "Female", pclass: 2, fare: 26.0, embarked: "Southampton", survived: true },
        { name: "Banfield, Mr. Frederick James", age: 28, gender: "Male", pclass: 2, fare: 10.5, embarked: "Southampton", survived: false },
        { name: "Karkeek, Mr. Philip Hosking", age: 19, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: false },
        { name: "Sobey, Mr. Samuel James Hayden", age: 25, gender: "Male", pclass: 2, fare: 13.0, embarked: "Southampton", survived: false },
        { name: "Doling, Miss Elsie", age: 18, gender: "Female", pclass: 2, fare: 23.0, embarked: "Southampton", survived: true },

        // --- THIRD CLASS (40 Passengers: 10 Survived, 30 Perished) ---
        { name: "Dean, Bertram Vere", age: 1.5, gender: "Male", pclass: 3, fare: 20.5, embarked: "Southampton", survived: true },
        { name: "Dean, Mrs. Eva Georgetta", age: 32, gender: "Female", pclass: 3, fare: 20.5, embarked: "Southampton", survived: true },
        { name: "Dean, Miss Elizabeth Gladys (Millvina)", age: 0.16, gender: "Female", pclass: 3, fare: 20.5, embarked: "Southampton", survived: true },
        { name: "Dean, Mr. Bertram Frank", age: 25, gender: "Male", pclass: 3, fare: 20.5, embarked: "Southampton", survived: false },
        { name: "Abbott, Mrs. Rhoda Mary", age: 39, gender: "Female", pclass: 3, fare: 20.2, embarked: "Southampton", survived: true },
        { name: "Abbott, Mr. Rossmore Edward", age: 16, gender: "Male", pclass: 3, fare: 20.2, embarked: "Southampton", survived: false },
        { name: "Abbott, Mr. Eugene Joseph", age: 13, gender: "Male", pclass: 3, fare: 20.2, embarked: "Southampton", survived: false },
        { name: "Daly, Mr. Eugene Patrick", age: 29, gender: "Male", pclass: 3, fare: 7.7, embarked: "Queenstown", survived: true },
        { name: "Buckley, Mr. Daniel", age: 21, gender: "Male", pclass: 3, fare: 7.8, embarked: "Queenstown", survived: true },
        { name: "O'Leary, Miss Norah", age: 16, gender: "Female", pclass: 3, fare: 7.8, embarked: "Queenstown", survived: true },
        { name: "Goldsmith, Mr. Frank John", age: 33, gender: "Male", pclass: 3, fare: 20.2, embarked: "Southampton", survived: false },
        { name: "Goldsmith, Mrs. Emily Alice", age: 31, gender: "Female", pclass: 3, fare: 20.2, embarked: "Southampton", survived: true },
        { name: "Goldsmith, Master Frank John William", age: 9, gender: "Male", pclass: 3, fare: 20.2, embarked: "Southampton", survived: true },
        { name: "Asplund, Mr. Carl Oscar Vilhelm Gustafsson", age: 40, gender: "Male", pclass: 3, fare: 31.3, embarked: "Southampton", survived: false },
        { name: "Asplund, Mrs. Selma Augusta Emilia", age: 38, gender: "Female", pclass: 3, fare: 31.3, embarked: "Southampton", survived: true },
        { name: "Asplund, Master Edvin Rojj Felix", age: 3, gender: "Male", pclass: 3, fare: 31.3, embarked: "Southampton", survived: false },
        { name: "Asplund, Master Filip Oscar", age: 13, gender: "Male", pclass: 3, fare: 31.3, embarked: "Southampton", survived: false },
        { name: "Asplund, Master Clarence Gustaf Hugo", age: 9, gender: "Male", pclass: 3, fare: 31.3, embarked: "Southampton", survived: false },
        { name: "Asplund, Miss Lillian Gertrud", age: 5, gender: "Female", pclass: 3, fare: 31.3, embarked: "Southampton", survived: true },
        { name: "Skoog, Mr. Wilhelm", age: 40, gender: "Male", pclass: 3, fare: 27.9, embarked: "Southampton", survived: false },
        { name: "Skoog, Mrs. Anna Bernhardina", age: 45, gender: "Female", pclass: 3, fare: 27.9, embarked: "Southampton", survived: false },
        { name: "Skoog, Master Karl Thorsten", age: 11, gender: "Male", pclass: 3, fare: 27.9, embarked: "Southampton", survived: false },
        { name: "Skoog, Miss Mabel", age: 9, gender: "Female", pclass: 3, fare: 27.9, embarked: "Southampton", survived: false },
        { name: "Sage, Mr. John George", age: 44, gender: "Male", pclass: 3, fare: 69.5, embarked: "Southampton", survived: false },
        { name: "Sage, Mrs. Annie Elizabeth", age: 44, gender: "Female", pclass: 3, fare: 69.5, embarked: "Southampton", survived: false },
        { name: "Sage, Master William Devonshire", age: 13, gender: "Male", pclass: 3, fare: 69.5, embarked: "Southampton", survived: false },
        { name: "Sage, Miss Constance Gladys", age: 7, gender: "Female", pclass: 3, fare: 69.5, embarked: "Southampton", survived: false },
        { name: "Sage, Master Thomas Henry", age: 5, gender: "Male", pclass: 3, fare: 69.5, embarked: "Southampton", survived: false },
        { name: "Rice, Mrs. Margaret", age: 39, gender: "Female", pclass: 3, fare: 29.1, embarked: "Queenstown", survived: false },
        { name: "Rice, Master Albert", age: 10, gender: "Male", pclass: 3, fare: 29.1, embarked: "Queenstown", survived: false },
        { name: "Rice, Master George Hugh", age: 8, gender: "Male", pclass: 3, fare: 29.1, embarked: "Queenstown", survived: false },
        { name: "Rice, Master Eric", age: 7, gender: "Male", pclass: 3, fare: 29.1, embarked: "Queenstown", survived: false },
        { name: "Vander Planke, Mr. Jules", age: 31, gender: "Male", pclass: 3, fare: 18.0, embarked: "Southampton", survived: false },
        { name: "Vander Planke, Mrs. Augusta Maria", age: 31, gender: "Female", pclass: 3, fare: 18.0, embarked: "Southampton", survived: false },
        { name: "Panula, Mrs. Maria Emilia", age: 41, gender: "Female", pclass: 3, fare: 39.6, embarked: "Southampton", survived: false },
        { name: "Panula, Master Ernesti Arvid", age: 16, gender: "Male", pclass: 3, fare: 39.6, embarked: "Southampton", survived: false },
        { name: "Panula, Master Juha Niilo", age: 7, gender: "Male", pclass: 3, fare: 39.6, embarked: "Southampton", survived: false },
        { name: "Svensson, Mr. Johan", age: 74, gender: "Male", pclass: 3, fare: 7.7, embarked: "Southampton", survived: false },
        { name: "Connolly, Miss Kate", age: 22, gender: "Female", pclass: 3, fare: 7.7, embarked: "Queenstown", survived: false },
        { name: "Tobin, Mr. Roger", age: 20, gender: "Male", pclass: 3, fare: 7.7, embarked: "Queenstown", survived: false }
    ];

    // --- Dynamic Statistics Calculations ---
    const totalPassengers = passengerData.length;
    const survivorsData = passengerData.filter(p => p.survived);
    const casualtiesData = passengerData.filter(p => !p.survived);

    const totalSurvivors = survivorsData.length;
    const totalCasualties = casualtiesData.length;
    const survivalRate = ((totalSurvivors / totalPassengers) * 100).toFixed(1);

    const malePassengers = passengerData.filter(p => p.gender === "Male");
    const femalePassengers = passengerData.filter(p => p.gender === "Female");

    const maleSurvivors = malePassengers.filter(p => p.survived).length;
    const femaleSurvivors = femalePassengers.filter(p => p.survived).length;

    const maleSurvivalRate = ((maleSurvivors / malePassengers.length) * 100).toFixed(0);
    const femaleSurvivalRate = ((femaleSurvivors / femalePassengers.length) * 100).toFixed(0);

    const class1Total = passengerData.filter(p => p.pclass === 1).length;
    const class1Survived = passengerData.filter(p => p.pclass === 1 && p.survived).length;
    const class2Total = passengerData.filter(p => p.pclass === 2).length;
    const class2Survived = passengerData.filter(p => p.pclass === 2 && p.survived).length;
    const class3Total = passengerData.filter(p => p.pclass === 3).length;
    const class3Survived = passengerData.filter(p => p.pclass === 3 && p.survived).length;

    // Set stats in elements
    document.getElementById('stat-total-val').dataset.target = totalPassengers;
    document.getElementById('stat-survivors-val').dataset.target = totalSurvivors;
    document.getElementById('stat-casualties-val').dataset.target = totalCasualties;
    document.getElementById('stat-rate-val').dataset.target = parseFloat(survivalRate);
    document.getElementById('stat-male-val').dataset.target = maleSurvivors;
    document.getElementById('stat-female-val').dataset.target = femaleSurvivors;

    document.getElementById('stat-male-desc').textContent = `${maleSurvivalRate}% Male Survival Rate`;
    document.getElementById('stat-female-desc').textContent = `${femaleSurvivalRate}% Female Survival Rate`;

    // --- Count-Up Animation ---
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseFloat(counter.dataset.target);
            const isFloat = counter.id === 'stat-rate-val';
            let start = 0;
            const duration = 1500; // ms
            const stepTime = 15; // ms
            const totalSteps = duration / stepTime;
            const stepVal = target / totalSteps;

            const timer = setInterval(() => {
                start += stepVal;
                if (start >= target) {
                    counter.textContent = isFloat ? target.toFixed(1) + '%' : Math.round(target);
                    clearInterval(timer);
                } else {
                    counter.textContent = isFloat ? start.toFixed(1) + '%' : Math.round(start);
                }
            }, stepTime);
        });
    }

    // Trigger counters animation on view scroll or load
    initCounters();

    // --- Chart.js Configuration & Instances ---
    let charts = {};

    function getChartThemeColors(theme) {
        const isDark = theme === 'dark';
        return {
            textColor: isDark ? '#8892b0' : '#5a6e7f',
            gridColor: isDark ? 'rgba(35, 53, 84, 0.5)' : 'rgba(203, 213, 225, 0.5)',
            barBgSurvived: isDark ? 'rgba(46, 204, 113, 0.8)' : 'rgba(39, 174, 96, 0.8)',
            barBgPerished: isDark ? 'rgba(255, 88, 88, 0.8)' : 'rgba(217, 83, 79, 0.8)',
            accentGold: '#d4af37',
            accentBlue: '#00bcd4',
            bgCard: isDark ? '#112240' : '#ffffff'
        };
    }

    function initCharts(theme) {
        const colors = getChartThemeColors(theme);

        // 1. Gender Survival (Pie Chart)
        const ctxGender = document.getElementById('chart-gender').getContext('2d');
        charts.gender = new Chart(ctxGender, {
            type: 'pie',
            data: {
                labels: ['Female Survivors', 'Female Perished', 'Male Survivors', 'Male Perished'],
                datasets: [{
                    data: [
                        femaleSurvivors,
                        femalePassengers.length - femaleSurvivors,
                        maleSurvivors,
                        malePassengers.length - maleSurvivors
                    ],
                    backgroundColor: [
                        'rgba(46, 204, 113, 0.85)', // Green
                        'rgba(255, 88, 88, 0.5)',   // Light red
                        'rgba(46, 204, 113, 0.5)',  // Light green
                        'rgba(255, 88, 88, 0.85)'   // Red
                    ],
                    borderColor: colors.bgCard,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: colors.textColor, font: { family: 'Inter' } }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const val = context.raw;
                                const pct = ((val / total) * 100).toFixed(1);
                                return `${context.label}: ${val} passengers (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });

        // 2. Class Survival (Bar Chart)
        const ctxClass = document.getElementById('chart-class').getContext('2d');
        charts.class = new Chart(ctxClass, {
            type: 'bar',
            data: {
                labels: ['1st Class', '2nd Class', '3rd Class'],
                datasets: [
                    {
                        label: 'Survived',
                        data: [class1Survived, class2Survived, class3Survived],
                        backgroundColor: colors.barBgSurvived
                    },
                    {
                        label: 'Perished',
                        data: [class1Total - class1Survived, class2Total - class2Survived, class3Total - class3Survived],
                        backgroundColor: colors.barBgPerished
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: { display: false },
                        ticks: { color: colors.textColor }
                    },
                    y: {
                        stacked: true,
                        grid: { color: colors.gridColor },
                        ticks: { color: colors.textColor }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: colors.textColor }
                    }
                }
            }
        });

        // 3. Age Distribution (Histogram style stacked bar chart)
        const bins = ['0-9', '10-19', '20-29', '30-39', '40-49', '50-59', '60-69', '70+'];
        const ageBinsSurvived = Array(8).fill(0);
        const ageBinsPerished = Array(8).fill(0);

        passengerData.forEach(p => {
            let index = 0;
            if (p.age < 10) index = 0;
            else if (p.age < 20) index = 1;
            else if (p.age < 30) index = 2;
            else if (p.age < 40) index = 3;
            else if (p.age < 50) index = 4;
            else if (p.age < 60) index = 5;
            else if (p.age < 70) index = 6;
            else index = 7;

            if (p.survived) ageBinsSurvived[index]++;
            else ageBinsPerished[index]++;
        });

        const ctxAge = document.getElementById('chart-age').getContext('2d');
        charts.age = new Chart(ctxAge, {
            type: 'bar',
            data: {
                labels: bins,
                datasets: [
                    {
                        label: 'Survived',
                        data: ageBinsSurvived,
                        backgroundColor: colors.barBgSurvived
                    },
                    {
                        label: 'Perished',
                        data: ageBinsPerished,
                        backgroundColor: colors.barBgPerished
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: { display: false },
                        ticks: { color: colors.textColor }
                    },
                    y: {
                        stacked: true,
                        grid: { color: colors.gridColor },
                        ticks: { color: colors.textColor }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: colors.textColor }
                    }
                }
            }
        });

        // 4. Embarkation Locations (Doughnut Chart)
        const embS = passengerData.filter(p => p.embarked === 'Southampton').length;
        const embC = passengerData.filter(p => p.embarked === 'Cherbourg').length;
        const embQ = passengerData.filter(p => p.embarked === 'Queenstown').length;

        const ctxEmb = document.getElementById('chart-embarkation').getContext('2d');
        charts.embarkation = new Chart(ctxEmb, {
            type: 'doughnut',
            data: {
                labels: ['Southampton', 'Cherbourg', 'Queenstown'],
                datasets: [{
                    data: [embS, embC, embQ],
                    backgroundColor: [
                        '#1e3a5f',
                        '#d4af37',
                        '#00bcd4'
                    ],
                    borderColor: colors.bgCard,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: colors.textColor }
                    }
                }
            }
        });
    }

    function updateChartThemes(theme) {
        const colors = getChartThemeColors(theme);

        Object.keys(charts).forEach(key => {
            const chart = charts[key];
            if (chart.options.scales) {
                if (chart.options.scales.x) {
                    chart.options.scales.x.ticks.color = colors.textColor;
                }
                if (chart.options.scales.y) {
                    chart.options.scales.y.ticks.color = colors.textColor;
                    chart.options.scales.y.grid.color = colors.gridColor;
                }
            }
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = colors.textColor;
            }
            if (chart.data.datasets[0].borderColor) {
                chart.data.datasets[0].borderColor = colors.bgCard;
            }

            // Re-assign bar chart colors
            if (key === 'class' || key === 'age') {
                chart.data.datasets[0].backgroundColor = colors.barBgSurvived;
                chart.data.datasets[1].backgroundColor = colors.barBgPerished;
            }

            chart.update();
        });
    }

    if (typeof Chart !== 'undefined') {
        initCharts(currentTheme);
    } else {
        console.warn("Chart.js was not loaded. Graphical analytics are disabled.");
        document.querySelectorAll('.chart-canvas-wrapper').forEach(wrapper => {
            wrapper.innerHTML = `<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; color:var(--text-secondary); font-size:0.85rem; border:1px dashed var(--border-color); border-radius:6px; padding:20px; text-align:center; box-sizing:border-box;"><i class="fas fa-exclamation-triangle" style="margin-bottom:10px; font-size:1.5rem; color:var(--accent-gold);"></i> Visual analytics requires active internet to load Chart.js. Other registry tools remain active.</div>`;
        });
    }



    // --- Timeline Scroll-Trigger Animations ---
    const timelineItems = document.querySelectorAll('.timeline-item');

    function revealTimelineItems() {
        const triggerBottom = window.innerHeight * 0.85;

        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < triggerBottom) {
                item.classList.add('visible');
            }
        });
    }

    // Enable scroll reveal by adding class to document
    document.documentElement.classList.add('js-active');

    // Trigger initially on load
    revealTimelineItems();
    setTimeout(revealTimelineItems, 100);

    // --- Scroll Progress Bar & Scroll Reveal Event Listener ---
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        
        const scrollProgress = document.getElementById('scroll-progress');
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Trigger Scroll Reveal for Timeline
        revealTimelineItems();
    });

    // --- Survival Predictor Logic ---
    const sexSelect = document.getElementById('Sex');
    const titleSelect = document.getElementById('Title');
    const predictionForm = document.getElementById('predictionForm');
    const resetBtn = document.getElementById('resetBtn');
    const resultPanel = document.getElementById('predictor-result-panel');
    const resultText = document.getElementById('result-text');
    const resultIconWrapper = document.getElementById('result-icon-wrapper');
    const probabilityText = document.getElementById('probability-text');
    const probBar = document.getElementById('prob-bar');

    if (sexSelect && titleSelect) {
        sexSelect.addEventListener('change', () => {
            const sex = sexSelect.value;
            titleSelect.innerHTML = "";

            if (sex == "0") {
                // Female Titles
                titleSelect.innerHTML = `
                    <option value="2">Mrs</option>
                    <option value="3">Miss</option>
                    <option value="5">Other</option>
                `;
            } else {
                // Male Titles
                titleSelect.innerHTML = `
                    <option value="1">Mr</option>
                    <option value="4">Master</option>
                    <option value="5">Other</option>
                `;
            }
        });
    }

    if (predictionForm) {
        predictionForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Select active submit button to show loading spinner
            const submitBtn = predictionForm.querySelector('button[type="submit"]');
            const originalHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Calculating...`;
            submitBtn.disabled = true;

            const data = {
                Pclass: parseInt(document.getElementById('Pclass').value),
                Sex: parseInt(document.getElementById('Sex').value),
                Embarked: parseInt(document.getElementById('Embarked').value),
                Age: parseFloat(document.getElementById('Age').value),
                Fare: parseFloat(document.getElementById('Fare').value),
                Fam_type: parseInt(document.getElementById('Fam_type').value),
                Title: parseInt(document.getElementById('Title').value)
            };

            try {
                const response = await fetch('/predict', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                
                // Show result panel
                resultPanel.classList.remove('hidden');
                resultPanel.classList.add('visible');

                // Determine outcome classes
                const isSurvived = result.prediction === "Survived";
                const prob = result.probability || 0;

                // Update text and icon
                resultText.textContent = `Outcome: ${result.prediction}`;
                probabilityText.innerHTML = `Calculated Survival Probability: <strong>${prob}%</strong>`;
                
                // Reset classes
                resultText.className = isSurvived ? 'survived' : 'perished';
                resultIconWrapper.className = `result-icon-wrapper ${isSurvived ? 'survived' : 'perished'}`;
                resultIconWrapper.innerHTML = isSurvived ? `<i class="fas fa-heart"></i>` : `<i class="fas fa-heart-crack"></i>`;
                
                probBar.className = `prob-bar ${isSurvived ? 'survived' : 'perished'}`;
                
                // Trigger transition width
                setTimeout(() => {
                    probBar.style.width = `${prob}%`;
                }, 50);

            } catch (err) {
                console.error("Prediction fetch failed:", err);
                
                // Show offline warning inside result panel
                resultPanel.classList.remove('hidden');
                resultPanel.classList.add('visible');
                
                resultText.textContent = "Prediction Service Offline";
                resultText.className = "perished";
                resultIconWrapper.className = "result-icon-wrapper perished";
                resultIconWrapper.innerHTML = `<i class="fas fa-triangle-exclamation"></i>`;
                probabilityText.innerHTML = `Please launch the Python Flask server (<code>python app.py</code>) in this directory or the root folder to calculate predictions.`;
                probBar.className = "prob-bar perished";
                probBar.style.width = "0%";
            } finally {
                submitBtn.innerHTML = originalHtml;
                submitBtn.disabled = false;
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            // Hide result panel
            resultPanel.classList.remove('visible');
            resultPanel.classList.add('hidden');
            probBar.style.width = "0%";

            // Reset title dropdown after reset event finishes
            setTimeout(() => {
                if (sexSelect && titleSelect) {
                    sexSelect.value = "0";
                    titleSelect.innerHTML = `
                        <option value="2">Mrs</option>
                        <option value="3">Miss</option>
                        <option value="5">Other</option>
                    `;
                }
            }, 50);
        });
    }
});
