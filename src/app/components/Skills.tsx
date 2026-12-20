import { ChevronDown } from "lucide-react";

const skills = [
  ["Frontend", "React, Next.js, TypeScript, JavaScript, HTML, CSS, SCSS, Tailwind CSS, Vite"],
  ["Backend & data", "Node.js, Python, FastAPI, Firebase, Supabase, PostgreSQL, SQLite, MySQL"],
  ["Mobile", "Flutter, Dart, Expo, Kotlin, Android (Java), React Native, Cordova, Xamarin"],
  ["Desktop", "C# .NET, WinForms, Electron"],
  ["Applied AI", "Gemini, Vertex AI, OpenAI API, RAG, voice pipelines, Tesseract OCR, Face API, Ollama, llama.cpp, CUDA, Llama, Qwen, DeepSeek, Gemma, Phi, Mistral, Hermes, Command R, Laya"],
  ["Tools & services", "Git, Firebase Auth, Firebase Storage, Firestore, Realtime Database, Vaadin, Polygon, Bitcoin Cash, PyGAD"],
];

export function Skills() {
  return (
    <details id="skills" open={location.hash === "#skills"}>
      <summary>Technical skills <ChevronDown size={20}/></summary>
      <dl>
        {skills.map(([name, tools]) => (
          <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>
        ))}
      </dl>
    </details>
  );
}
