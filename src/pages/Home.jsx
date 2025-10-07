import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Select from "react-select";
import { BsStars } from "react-icons/bs";
import { HiOutlineCode } from "react-icons/hi";
import Editor from "@monaco-editor/react";
import { IoCloseSharp, IoCopy } from "react-icons/io5";
import { PiExportBold } from "react-icons/pi";
import { ImNewTab } from "react-icons/im";
import { FiRefreshCcw } from "react-icons/fi";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";
import LoginModal from "../components/LoginModal"; // Your login/signup modal

const Home = () => {
  const { user } = useAuth(); // Get user from context

  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind CSS" },
    { value: "html-bootstrap", label: "HTML + Bootstrap" },
    { value: "html-css-js", label: "HTML + CSS + JS" },
    { value: "html-tailwind-bootstrap", label: "HTML + Tailwind + Bootstrap" },
    { value: "react-js", label: "React + JS" },
    { value: "react-ts", label: "React + TypeScript" },
    { value: "react-tailwind", label: "React + Tailwind CSS" },
    { value: "vue-js", label: "Vue + JS" },
    { value: "vue-ts", label: "Vue + TypeScript" },
    { value: "angular-ts", label: "Angular + TypeScript" },
    { value: "svelte-js", label: "Svelte + JS" },
  ];

  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [frameWork, setFrameWork] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewTabOpen, setIsNewTabOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loginOpen, setLoginOpen] = useState(false);

  // Initialize Gemini API
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

  const extractCode = (responseText) => {
    const match = responseText.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : responseText.trim();
  };

  const getResponse = async () => {
    if (!user) {
      toast.info("Please login to generate code.");
      setLoginOpen(true); // Open login modal
      return;
    }

    if (!prompt.trim()) {
      toast.error("Please describe your component first");
      return;
    }

    try {
      setLoading(true);

      const modelName = "gemini-2.0-flash";
      const model = genAI.getGenerativeModel({ model: modelName });

      const result = await model.generateContent(`
        You are a master frontend engineer and UI/UX designer.
        Generate a modern, animated, responsive UI component.
        Description: ${prompt}
        Framework: ${frameWork.label}

        Requirements:
        - Clean and readable ${frameWork.label} code
        - Responsive
        - Hover effects, subtle animations
        - Return only markdown fenced code block
        - Complete working example
      `);

      const resp = await result.response;
      const text = await resp.text();
      const cleaned = extractCode(text);
      setCode(cleaned);
      setOutputScreen(true);
    } catch (error) {
      console.error("Gemini API Error:", error);
      toast.error("Something went wrong generating code.");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = async () => {
    if (!code.trim()) return toast.error("No code to copy");
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied!");
    } catch (err) {
      console.error("Copy failed:", err);
      toast.error("Failed to copy code.");
    }
  };

  const downloadFile = () => {
    if (!code.trim()) return toast.error("No code to download");
    const blob = new Blob([code], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "GeneratedComponent.html";
    link.click();
    URL.revokeObjectURL(link.href);
    toast.success("File downloaded!");
  };

  return (
    <>
      <Navbar />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 lg:px-16">
        {/* Left panel */}
        <div className="w-full py-6 rounded-xl bg-[#141319] mt-5 p-5">
          <h3 className="text-[25px] font-semibold sp-text">
            AI Component Generator
          </h3>
          <p className="text-gray-400 mt-2 text-[16px]">
            Describe your component and let AI code it for you.
          </p>

          <p className="text-[15px] font-[700] mt-4">Framework</p>
          <Select
            className="mt-2"
            options={options}
            value={frameWork}
            onChange={(sel) => setFrameWork(sel)}
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: "#111",
                borderColor: "#333",
                color: "#fff",
                boxShadow: "none",
                "&:hover": { borderColor: "#555" },
              }),
              menu: (base) => ({ ...base, backgroundColor: "#111", color: "#fff" }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#333"
                  : state.isFocused
                  ? "#222"
                  : "#111",
                color: "#fff",
                "&:active": { backgroundColor: "#444" },
              }),
              singleValue: (base) => ({ ...base, color: "#fff" }),
              placeholder: (base) => ({ ...base, color: "#aaa" }),
              input: (base) => ({ ...base, color: "#fff" }),
            }}
          />

          <p className="text-[15px] font-[700] mt-5">Describe your component</p>
          <textarea
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            className="w-full min-h-[200px] rounded-xl bg-[#09090B] mt-3 p-3 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-400 resize-none"
            placeholder="Describe your component…"
          />

          <div className="flex items-center justify-between mt-3">
            <p className="text-gray-400 text-sm">
              Click to generate your code 👉
            </p>
            <button
              onClick={getResponse}
              disabled={loading}
              className="flex items-center p-3 rounded-lg border-0 bg-gradient-to-r from-orange-400 via-orange-600 to-orange-900 px-5 gap-2 transition-all hover:opacity-80 hover:scale-105 active:scale-95"
            >
              {loading ? <ClipLoader color="white" size={18} /> : <BsStars />}
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>
        </div>

        {/* Right panel */}
        <div className="relative mt-2 w-full h-[80vh] bg-[#141319] rounded-xl overflow-hidden">
          {!outputScreen ? (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <div className="p-5 w-[70px] h-[70px] flex items-center justify-center rounded-full bg-gradient-to-r from-orange-400 via-orange-600 to-orange-900 text-[30px]">
                <HiOutlineCode />
              </div>
              <p className="text-[16px] text-gray-400 mt-3">
                Your generated code will appear here.
              </p>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div className="bg-[#17171C] w-full h-[50px] flex items-center gap-3 px-3">
                <button
                  onClick={() => setTab(1)}
                  className={`w-1/2 py-2 rounded-lg transition-all ${
                    tab === 1 ? "bg-orange-600 text-white" : "bg-zinc-800 text-gray-300"
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => setTab(2)}
                  className={`w-1/2 py-2 rounded-lg transition-all ${
                    tab === 2 ? "bg-orange-600 text-white" : "bg-zinc-800 text-gray-300"
                  }`}
                >
                  Preview
                </button>
              </div>

              {/* Toolbar */}
              <div className="bg-[#17171C] w-full h-[50px] flex items-center justify-between px-4">
                <p className="font-bold text-gray-200">Code Editor</p>
                <div className="flex items-center gap-2">
                  {tab === 1 ? (
                    <>
                      <button
                        onClick={copyCode}
                        className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"
                      >
                        <IoCopy />
                      </button>
                      <button
                        onClick={downloadFile}
                        className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"
                      >
                        <PiExportBold />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsNewTabOpen(true)}
                        className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"
                      >
                        <ImNewTab />
                      </button>
                      <button
                        onClick={() => setRefreshKey((prev) => prev + 1)}
                        className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"
                      >
                        <FiRefreshCcw />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Editor or preview */}
              <div className="h-full">
                {tab === 1 ? (
                  <Editor value={code} height="100%" theme="vs-dark" language="html" />
                ) : (
                  <iframe key={refreshKey} srcDoc={code} className="w-full h-full bg-white text-black" />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Login Modal */}
      {loginOpen && <LoginModal closeModal={() => setLoginOpen(false)} />}

      {/* Fullscreen preview */}
      {isNewTabOpen && (
        <div className="absolute inset-0 bg-white w-screen h-screen overflow-auto">
          <div className="text-black w-full h-[60px] flex items-center justify-between px-5 bg-gray-100">
            <p className="font-bold">Preview</p>
            <button
              onClick={() => setIsNewTabOpen(false)}
              className="w-10 h-10 rounded-xl border border-zinc-300 flex items-center justify-center hover:bg-gray-200"
            >
              <IoCloseSharp />
            </button>
          </div>
          <iframe srcDoc={code} className="w-full h-[calc(100vh-60px)]" />
        </div>
      )}
    </>
  );
};

export default Home;
