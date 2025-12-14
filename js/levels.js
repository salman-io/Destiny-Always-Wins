import { Spike } from "./obstacles.js";

export const levels = [
  {
    id: 1,
    name: "This Will Stop Him",
    inevitabilityBoost: 1,
    failureMessages: [
      "That should have worked.",
      "So close.",
      "He barely noticed."
    ],
    obstacles: [
      Spike(200, 300),
      Spike(350, 300)
    ]
  }
];
