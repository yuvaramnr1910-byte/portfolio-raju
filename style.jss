* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #0b1020;
    color: white;
}

header {
    background: #10182b;
    padding: 20px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 30px;
}

.logo span, h1 span, h2 span {
    color: #83e1c1;
}

.nav-links {
    display: flex;
    gap: 25px;
}

.nav-links a {
    color: white;
    text-decoration: none;
    transition: .3s;
}

.nav-links a:hover {
    color: #83e1c1;
}

.menu-btn {
    display: none;
    background: none;
    color: white;
    border: none;
    font-size: 25px;
}

.hero {
    min-height: 90vh;
    padding: 80px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;
}

.hero-content {
    max-width: 600px;
}

.tagline, .subtitle {
    color: #83e1c1;
    letter-spacing: 2px;
    margin-bottom: 20px;
}

.hero h1 {
    font-size: 55px;
    margin-bottom: 15px;
}

.hero h2 {
    font-size: 25px;
    margin-bottom: 20px;
}

.hero p {
    color: #aab4c8;
    line-height: 1.8;
    margin-bottom: 25px;
}

.btn {
    display: inline-block;
    background: #83e1c1;
    color: #0b1020;
    padding: 13px 20px;
    text-decoration: none;
    border-radius: 7px;
    margin: 5px;
    transition: .3s;
}

.btn:hover {
    transform: translateY(-4px);
}

.btn-outline {
    background: transparent;
    color: white;
    border: 1px solid #83e1c1;
}

.hero-circle {
    width: 280px;
    height: 280px;
    border: 2px solid #83e1c1;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 50px #83e1c133;
}

.circle-text {
    font-size: 100px;
    font-weight: bold;
    color: #83e1c1;
}

.hero-circle p {
    font-size: 12px;
    letter-spacing: 2px;
}

.section {
    padding: 90px 8%;
    text-align: center;
}

.section h2 {
    font-size: 38px;
    margin-bottom: 35px;
}

.description {
    max-width: 800px;
    margin: auto;
    color: #aab4c8;
    line-height: 1.9;
}

.cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.card {
    background: #151f34;
    padding: 30px;
    border-radius: 12px;
    border: 1px solid #293750;
    transition: .3s;
}

.card:hover {
    transform: translateY(-8px);
    border-color: #83e1c1;
}

.card h3 {
    margin-bottom: 15px;
    color: #83e1c1;
}

.card p {
    color: #aab4c8;
    margin-bottom: 12px;
    line-height: 1.6;
}

.card span {
    color: #83e1c1;
}

.skills {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
}

.skill {
    background: #151f34;
    border: 1px solid #293750;
    padding: 18px 30px;
    border-radius: 8px;
    transition: .3s;
}

.skill:hover {
    background: #83e1c1;
    color: #0b1020;
}

.soft-title {
    margin: 45px 0 20px;
}

.project-card {
    max-width: 600px;
    margin: auto;
}

.achievement-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.achievement {
    background: #151f34;
    padding: 25px;
    border-radius: 10px;
    border: 1px solid #293750;
}

.achievement h3 {
    color: #83e1c1;
    margin-bottom: 10px;
}

.achievement p {
    color: #aab4c8;
}

.contact-box {
    background: #151f34;
    padding: 30px;
    border-radius: 12px;
    max-width: 550px;
    margin: auto;
    line-height: 2.5;
}

.contact-box a {
    color: #83e1c1;
}

footer {
    text-align: center;
    background: #10182b;
    padding: 25px;
    color: #aab4c8;
}

@media(max-width: 850px) {
    .menu-btn {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 75px;
        left: 0;
        width: 100%;
        background: #10182b;
        flex-direction: column;
        padding: 25px;
    }

    .nav-links.active {
        display: flex;
    }

    .hero {
        flex-direction: column;
        text-align: center;
    }

    .hero h1 {
        font-size: 42px;
    }

    .cards {
        grid-template-columns: 1fr;
    }

    .achievement-list {
        grid-template-columns: 1fr;
    }
}
.hero-photo {
    text-align: center;
}

.hero-photo img {
    width: 300px;
    height: 300px;
    max-width: 100%;
    border-radius: 50%;          /* round shape */
    object-fit: cover;           /* photo stretch aagathu */
    object-position: top;        /* face cut aagama irukum */
    border: 4px solid #38bdf8;   /* unga theme color podunga */
    box-shadow: 0 0 30px rgba(56, 189, 248, 0.4);
}

.hero-photo p {
    margin-top: 16px;
    letter-spacing: 3px;
}

@media (max-width: 768px) {
    .hero-photo img {
        width: 220px;
        height: 220px;
    }
}
