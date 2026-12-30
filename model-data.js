const DATA = {
  "lookfors": [
    "Explains the task and asks permission before touching the person",
    "Confirms the approved mobility plan, required assistance and equipment; checks shoes, floor and how the person feels",
    "Has the person sit forward with both feet flat",
    "Uses the approved assistance method and equipment, with required help and an agreed count",
    "Pauses after standing and asks how the person feels",
    "Stops movement, keeps the person safe and alerts the nurse if dizzy; escalates urgently when indicated"
  ],
  "samples": [
    {
      "text": "Sample A. I would tell Mr. Lowen to stand up and I would hold his arm so he does not fall. Then we would walk to the table. I would be careful because safety is important.",
      "reference": [
        1,
        2,
        2
      ],
      "rationale": "Reference scores. Clear steps 1, Reasoning 2, Communication 2. Clear steps 1: footwear, foot position and dizziness are never checked, and holding an arm is not a safe plan. Reasoning 2: the reason is general. Communication 2: Mr. Lowen receives an instruction only.",
      "next": "Next move. Add what you check before he moves and one reason for each check."
    },
    {
      "text": "Sample B. I confirm the approved mobility plan and required assistance. I introduce myself and explain the task, ask permission, check footwear and clear the floor to reduce slipping. I help him position both feet flat using the approved plan, and we agree on a count. I stay close with the required assistance.",
      "reference": [
        2,
        3,
        3
      ],
      "rationale": "Reference scores. Clear steps 2, Reasoning 3, Communication 3. A safety-critical check after standing is missing, so the performance cannot be considered fully safe. Reasoning links the steps to risks; communication includes explanation and permission.",
      "next": "Next move. Pause after he stands, ask how he feels, and say what you will do if he is dizzy."
    },
    {
      "text": "Sample C. I confirm Mr. Lowen’s mobility plan, required assistance and equipment, explain the task and ask permission. I ask how he feels, clear the floor, check his footwear and help him position his feet as directed to reduce fall risk. He reports a sore knee, so I stop and confirm the plan with the nurse rather than improvising. Once cleared, we use the prescribed assistance and agree on a count. We pause after standing and check how he feels. If dizzy, we stop, keep him safe, alert the nurse and activate emergency help if indicated.",
      "reference": [
        4,
        4,
        4
      ],
      "rationale": "Reference scores. Clear steps 4, Reasoning 4, Communication 4. The response follows the approved mobility plan, connects checks with risks and incorporates the person’s feedback.",
      "next": "Next move. Use this response as a model for peers."
    }
  ],
  "rubric": [
    [
      "Clear steps",
      "Steps are missing or unsafe",
      "Most steps are present but a safety-critical check is missing or unclear; not a passing clinical performance",
      "All key safety steps are present and in a safe order",
      "All safety steps are complete and adapted through the approved plan"
    ],
    [
      "Reasoning",
      "No reasons are given",
      "Reasons are general, such as for safety",
      "Reasons explain at least two steps",
      "Reasons link each key step to a specific risk"
    ],
    [
      "Communication",
      "The person is not addressed",
      "The person is told what to do",
      "The person is told what will happen and asked for consent",
      "The person is involved throughout and the response shapes the next step"
    ]
  ],
  "reset": [
    "1. Beds and chairs are back in their marked places and wheels are locked",
    "2. Shared equipment is cleaned for the full time on the product label",
    "3. Waste is in the right container and no sharps are left out",
    "4. Supplies are back in labeled bins and low items are reported",
    "5. Paper with names or scores is collected",
    "6. The reset lead checks the room and signs off"
  ]
};
