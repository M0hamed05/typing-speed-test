# ⚡ Speed Typing Challenge with Smart PC Bot

An interactive and dynamic typing speed test application built with **Pure Vanilla JavaScript**. The application evaluates player performance in real time while providing a competitive environment against an **AI-driven PC Bot** that simulates human typing behavior.

---

## 🎥 Project Demo



https://github.com/user-attachments/assets/cf021ecb-1290-46d7-be76-b237f5e194b5

https://github.com/user-attachments/assets/e6898027-7ce1-4e37-b35f-d1a3d5e70274



---

## 🌐 Live Demo

Experience the application directly in your browser:  
👉 **[Play Speed Typing Challenge Live]( https://m0hamed05.github.io/Typing-Speed-Test/)**

---

## 🔥 Key Features

* 🤖 **Smart PC Bot Simulation:**
  * Dynamic typing speeds based on sentence length and selected difficulty (`Easy`, `Medium`, `Hard`).
  * Realistic human typing simulation with random error generation (no backspacing).
  * Independent timer lifecycle and progress tracking for player vs PC.

* 📊 **Real-time Performance Metrics:**
  * Accurate calculation of **WPM** (Words Per Minute) and **Accuracy Percentage**.
  * Automated winner check algorithm combining speed and accuracy scores:  
    $$\text{Score} = (\text{Speed} \times 0.7) + (\text{Accuracy} \times 0.3)$$

* 🌐 **Multi-Language & Custom Sentences:**
  * Full support for **Arabic** and **English** sentences with automatic `RTL` and `LTR` direction handling.
  * Custom sentence input option allowing users to test their own text.

* 🎨 **Interactive UX & Customizations:**
  * Dynamic Background Switcher.
  * Native sound effects on keypresses with an interactive Mute/Unmute audio toggle.

---

## 🛠️ Tech Stack & Concepts Applied

* **Frontend:** JavaScript (ES6+), HTML5, CSS3
* **DOM Manipulation:** Dynamic element generation, class toggling, inline styling, and DOM caching.
* **Asynchronous Lifecycle:** Interval management (`setInterval`, `clearInterval`) for timing and text rendering loops.
* **Architecture & Clean Code:** Separation of UI rendering from core game logic, single-responsibility functions, and safe event handling.

---
## 📚 Resources

### 💬 Sentence Sources & Quotes
Special thanks to the authentic sources used for the test sentences:

* **English Quotes:**
  * *"If you only do what you can do..."* — Goodreads Kung Fu Panda Quotes
  * *"I am enough of an artist..."* & *"Be the change..."* — Goodreads Quotes
  * *"It always seems impossible until it is done"* — [MakeHeadway Deep Quotes](https://makeheadway.com/blog/unique-deep-self-quotes/)
* **Arabic Poetry & Wisdom (الشعر والحكم العربية):**
  * *"كلما أدبني الدهـر..."* — الإمام الشافعي عبر [أبجد - اقتباسات الشافعي](https://www.abjjad.com/author/6804841/%D8%A7%D9%84%D8%A7%D9%85%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A-%D9%85%D8%AD%D9%85%D8%AF-%D8%A8%D9%86-%D8%A7%D8%AF%D8%B1%D9%8A%D8%B3-%D8%A7%D9%84%D8%B4%D8%A7%D9%81%D8%B9%D9%8A/quotes)
  * *"و ما نيل المطالب بالتمني..."* — أحمد شوقي عبر [الديوان](https://www.aldiwan.net/quote90.html)
  * *"العلم زين..."* & *"العلم يجدي..."* — [موضوع - حكم وأمثال عربية](https://mawdoo3.com/%D8%AD%D9%83%D9%85_%D9%88%D8%A3%D9%85%D8%AB%D8%A7%D9%84_%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9)
* *Note: Any remaining unlisted sentences might be generated using AI.*

---

### 🎨 Background Assets & Visuals
Pixel art & animated GIFs featured in the Background Switcher:

1. **Background 1:** [Ioana Sopov Visual Development on Giphy](https://giphy.com/gifs/pixel-art-ioana-sopov-visual-development-KHh7jLrG6gIXBTnxsp)
2. **Background 2:** [Pixel Art Animation on Giphy](https://giphy.com/gifs/3diu2dFNpV8AnozJ3V)
3. **Background 3:** [Dumativa Asta Shieldmaiden Remix Edition](https://giphy.com/gifs/Dumativa-asta-shieldmaiden-remix-edition-keWdgl62zjk5Qg0wSe)
4. **Background 4:** [Side Scrolling Pixel Art on Giphy](https://giphy.com/gifs/side-scroller-sidescrolling-scrolling-U7huVmA3TKuqvznInJ)
5. **Background 5:** [Dumativa A Lenda do Herói](https://giphy.com/gifs/Dumativa-alendadoheroi-aldh-aguildadosgoblins-tBwXwUufSNkCKJxBm5)
6. **Background 6:** [Artwork via Pinterest](https://www.pinterest.com/pin/545850417340726955/)

---

### 🔊 Audio Effects
* **Keypress Sound Effect:** Royalty-Free Click Effect provided by [Mixkit SFX 2568](https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3).

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/M0hamed05/Typing-Speed-Test.git
