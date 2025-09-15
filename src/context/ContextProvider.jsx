import React, { useState } from "react";
import runChat from "../config/gemini.js"; // path to your gemini API function
import Context from "./Context.js"; // path to your context

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const onSent = async (prompt) => {
    if (!prompt || typeof prompt !== "string" || prompt.trim() === "") {
      console.warn("Empty or invalid prompt. Skipping API call.");
      return;
    }

    try {
      setLoading(true);
      const response = await runChat(prompt.trim());

      //  Log the result in the console
      console.log("Gemini Response:", response);

      setResultData(response);
      setShowResult(true);
      setRecentPrompt(prompt);
      setPrevPrompts((prev) => [...prev, prompt]);
    } catch (err) {
      console.error("Error in onSent:", err);
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setInput("");
    setRecentPrompt("");
    setResultData("");
    setShowResult(false);
  };

  const contextValue = {
    input,
    setInput,
    recentPrompt,
    setRecentPrompt,
    prevPrompts,
    setPrevPrompts,
    showResult,
    setShowResult,
    loading,
    setLoading,
    resultData,
    setResultData,
    onSent,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
