# 👗 Fashion Store – React + Tailwind CSS

Il front-end di un **negozio online di abbigliamento**, fatto con **React**, **Vite** e **Tailwind CSS**.

🚧 **Progetto in sviluppo.** Il piano è creare un e-commerce completo con back-end in **Django**.

---

## ✨ Cosa c'è adesso

- **Home page** divisa in componenti React:
  - **Header** con logo e menu (Catalogue, Fashion, Favourite, Lifestyle)
  - **Promo** con il bottone "Shop now"
  - **Brands**: i loghi dei marchi, creati con `map()`
  - **New Arrivals**: le card dei nuovi prodotti
  - **Sale**: banner "Payday – Sale now"
  - **Featured Collection**: collezioni in evidenza
- **Componente `Card` riutilizzabile** con props (`img`, `title`)
- **Componente `Container`** per la larghezza della pagina
- **Routing** con React Router: `/` (Home) e `/signup` (Registrazione)

## 🔜 Prossimi passi

- Pagina di registrazione e login
- Catalogo prodotti e pagina del singolo prodotto
- Carrello
- Design responsive (mobile, tablet, desktop)
- Back-end con **Django** e API

---

## 🛠️ Tecnologie

- **React 19** – interfaccia a componenti
- **Vite** – avvio e build del progetto
- **Tailwind CSS 4** – stili con classi utility
- **React Router** – navigazione tra le pagine
- **ESLint** e **Prettier** – codice ordinato

---

## 📁 Struttura

```
src/
├── App.jsx              # routing
├── main.jsx
├── main.css             # Tailwind
├── pages/
│   ├── HomePage.jsx
│   └── SingUpPage.jsx
└── components/
    ├── header/  promo/  brands/  arrivals/
    ├── sale/  featuredCollection/  promoSection/
    ├── card/            # Card riutilizzabile
    └── ui/              # Container
```

---

## ▶️ Come avviare il progetto

```bash
npm install
npm run dev
```

Poi apri nel browser l'indirizzo che mostra il terminale (di solito `http://localhost:5173`).

---

## 👩‍💻 Autrice

**Nataliia Kaminska** – Front-end / Full Stack Developer (junior)
GitHub: [nataliia-kaminska1985](https://github.com/nataliia-kaminska1985)
