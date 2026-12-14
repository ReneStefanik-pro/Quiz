/*
 * ENGLISH QUESTION DATABASE
 * File: otazky_en.js
 *
 * Add or copy complete question objects inside the array below.
 *
 * c = category: "geo", "history", "science", "sport", "fun"
 * p = difficulty / points: 1 (easy), 2 (medium), 3 (hard)
 * q = question text
 * a = exactly four answer options
 * k = index of the correct answer: 0, 1, 2 or 3
 *
 * NOTE:
 * - k: 0 means the FIRST answer is correct.
 * - k: 1 means the SECOND answer is correct.
 * - k: 2 means the THIRD answer is correct.
 * - k: 3 means the FOURTH answer is correct.
 * - Separate question objects with commas.
 * - Do not put a comma after the final question.
 *
 * This file is plain text. To use it in the web app, save/rename
 * a copy as otazky_en.js in the same folder as quiz.html.
 */

window.QUESTIONS_DB = window.QUESTIONS_DB || {};

window.QUESTIONS_DB.en = [
  {
    c: "geo",
    p: 1,
    q: "What is the capital of France?",
    a: ["London", "Paris", "Rome", "Madrid"],
    k: 1
  },
  {
    c: "history",
    p: 1,
    q: "Which ancient civilization built the pyramids at Giza?",
    a: ["The Romans", "The Greeks", "The Egyptians", "The Persians"],
    k: 2
  },
  {
    c: "science",
    p: 1,
    q: "Which planet is known as the Red Planet?",
    a: ["Venus", "Mars", "Jupiter", "Mercury"],
    k: 1
  },
  {
    c: "sport",
    p: 1,
    q: "How many players does a soccer team have on the field at the start of a match?",
    a: ["9", "10", "11", "12"],
    k: 2
  },
  {
    c: "fun",
    p: 1,
    q: "Which instrument has black and white keys?",
    a: ["Guitar", "Piano", "Drum", "Flute"],
    k: 1
  }
];
