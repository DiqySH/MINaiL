# 🧠 MINaiL — Terminal AI (Node.js)

**MINaiL** is a **terminal-based AI (CLI) project template** built with **Node.js** and the **Groq API**.
This repository is designed to be a **starter template** that anyone can clone, customize, and use for their own terminal AI projects.

---

## ✨ Features

* Run AI directly from the **terminal (CLI)**
* Powered by **Groq SDK** (fast inference)
* Clean & minimal project structure
* Customizable **system prompt**
* Easy to extend and reuse as a template

---

## 📂 Project Structure

```
MINaiL/
├─ api/
│  └─ ai.js            # AI logic (Groq client)
├─ scripts/
│  ├─ messages.js      # Prompt / messages template
│  ├─ MINaiLResponse.js# CLI response handler
│  ├─ readline.js      # Handle the terminal interactions 
│  ├─ messages.js      # Save the dialog  
│  └─ greet.js         # Greet the user!
├─ index.js            # Entry point (CLI)
├─ .env                # API key (DO NOT commit)
├─ .gitignore
├─ package.json
└─ README.md
```

---

## ⚙️ Requirements

* Node.js **v18+** (v20+ recommended)
* A **Groq** account & API key

---

## 🚀 Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/MINaiL.git
cd MINaiL
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Environment Setup

Create a `.env` file in the project root:

```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxx
```

⚠️ **Never commit your `.env` file**

---

## ▶️ Run MINaiL

```bash
npm start
```

or

```bash
node index.js
```

Example output:

```
----------------------------------
               MINaiL
----------------------------------
You: Hello AI
MINaiL: Hello! How can I help you today?
```

---

## 🧠 Example `ai.js`

```js
import Groq from "groq-sdk";
import messages from "../scripts/messages.js";

const groq = new Groq();

export default async function ai() {
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-70b-versatile",
    messages,
  });

  return completion.choices[0].message.content;
}
```

---

## ✏️ Customizing the AI

Edit `scripts/messages.js` to change the AI behavior:

```js
const messages = [
  {
    role: "system",
    content: "You are a helpful terminal AI that answers clearly and concisely.",
  },
];
export default messages
```

Use cases:

* Math / speed calculation AI
* Coding assistant
* Study companion
* Competition judge
* Roleplay AI

---

## 🔐 Security Notes

* Store your API key in `.env`
* Add this to `.gitignore`:

```txt
.env
```

* If your key is exposed, **regenerate it immediately**

---

## 🛠️ Built With

* **Node.js**
* **Groq SDK**
* **dotenv**

---

## 📌 Use Cases

* Learning AI & APIs
* School projects
* Hackathons
* CLI tools
* Minimal chatbots

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## ⭐ Contributing

Feel free to fork this project and improve it.

Thank you 🚀
