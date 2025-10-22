/* 
  SCRIPT.JS — This file defines all behavior and interactivity.
  The logic follows calm technology principles: 
  lightweight, immediate feedback with minimal cognitive demand.
*/

(function () {

  /* 
    Data structure: Each palette defines a name, gradient colors, 
    a circle color, and related mindfulness quotes. 
    This modular design simplifies maintenance and future expansion.
  */
  const paletteItems = [
    {
      name: "Ocean Calm",
      colors: ["#00E0FF", "#3ABEFF"],
      circleColor: "#00D4FF",
      quotes: [
        "Breathe in calm, breathe out tension.",
        "Let your thoughts float by like clouds."
      ]
    },
    {
      name: "Tropical Mint",
      colors: ["#00F7A0", "#00E0FF"],
      circleColor: "#00E7BE",
      quotes: [
        "This moment is enough.",
        "Notice the small kindnesses today."
      ]
    },
    {
      name: "Lavender Evening",
