"use client";

import { useState, useEffect, useCallback } from "react";

const questions = [
  "What would you teach if creating resources was effortless?",
  "What does your class need tomorrow?",
  "What's the lesson you've always wanted to create?",
  "Describe your dream worksheet.",
  "What topic are your students struggling with?",
];

const CHAR_DELAY = 40;
const HOLD_DELAY = 2000;
const FADE_DURATION = 500;

export default function TypewriterQuestion() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const currentQuestion = questions[questionIndex];

  const startNextQuestion = useCallback(() => {
    setQuestionIndex((prev) => (prev + 1) % questions.length);
    setDisplayedText("");
    setIsVisible(true);
  }, []);

  // Typing effect
  useEffect(() => {
    if (!isVisible) return;

    if (displayedText.length < currentQuestion.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(currentQuestion.slice(0, displayedText.length + 1));
      }, CHAR_DELAY);
      return () => clearTimeout(timeout);
    }

    // Fully typed — hold, then fade out
    const holdTimeout = setTimeout(() => {
      setIsVisible(false);
    }, HOLD_DELAY);
    return () => clearTimeout(holdTimeout);
  }, [displayedText, currentQuestion, isVisible]);

  // After fade out, start next question
  useEffect(() => {
    if (!isVisible) {
      const fadeTimeout = setTimeout(() => {
        startNextQuestion();
      }, FADE_DURATION);
      return () => clearTimeout(fadeTimeout);
    }
  }, [isVisible, startNextQuestion]);

  return (
    <div className="min-h-[4rem] md:min-h-[5rem] lg:min-h-[6rem] flex items-center justify-center">
      <h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-center gradient-text transition-opacity duration-500"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        {displayedText}
        <span
          className="inline-block w-[3px] h-[0.85em] bg-[#832EC5] ml-1 align-middle rounded-sm"
          style={{ opacity: cursorVisible ? 1 : 0 }}
        />
      </h1>
    </div>
  );
}
