const DATA = [
  {
    "title": "The front desk",
    "word": "NAME",
    "questions": [
      {
        "id": "1.1",
        "stem": "A visitor walks up and says, \"I'm here for my appointment.\" What do you do first?",
        "choices": [
          {
            "letter": "T",
            "text": "Read the next name on the schedule aloud and ask if that is them."
          },
          {
            "letter": "N",
            "text": "Discreetly ask them to state their full name and date of birth, then match both to the appointment record."
          },
          {
            "letter": "R",
            "text": "Ask what they are being seen for today."
          },
          {
            "letter": "B",
            "text": "Hand them the clipboard with everyone's sign-in information."
          }
        ],
        "correct": "N",
        "rationale": "Two approved identifiers must match the intended service. Ask discreetly to protect private information.",
        "hint": "Which choice lets the visitor supply the information instead of you?"
      },
      {
        "id": "1.2",
        "stem": "At this outpatient clinic, staff may not confirm visits to unauthorized callers. A caller says he is Mr. Alder’s neighbor and asks if Mr. Alder came in today. What do you say?",
        "choices": [
          {
            "letter": "E",
            "text": "Yes, but you cannot share why."
          },
          {
            "letter": "O",
            "text": "Ask him to call back after Mr. Alder leaves."
          },
          {
            "letter": "A",
            "text": "I cannot confirm visits to unauthorized callers. I can explain how to contact the clinic through its approved process."
          },
          {
            "letter": "I",
            "text": "Mr. Alder is fine, so there is no need to worry."
          }
        ],
        "correct": "A",
        "rationale": "Follow the clinic’s privacy policy and verify authorization before sharing information. HIPAA permits certain disclosures in other settings; this is not an absolute rule for every facility.",
        "hint": "Ask yourself what the caller would know after each answer."
      },
      {
        "id": "1.3",
        "stem": "The desk monitor faces the waiting area and shows today's schedule. What is the best response?",
        "choices": [
          {
            "letter": "M",
            "text": "Turn or lock the screen now, then tell the lead so the desk can be rearranged."
          },
          {
            "letter": "L",
            "text": "Leave it until the waiting room empties."
          },
          {
            "letter": "D",
            "text": "Lower the brightness."
          },
          {
            "letter": "R",
            "text": "Ask visitors to look the other way."
          }
        ],
        "correct": "M",
        "rationale": "Fix the exposure now, then report it so it does not happen again.",
        "hint": "Look for the choice that solves today's problem and tomorrow's."
      },
      {
        "id": "1.4",
        "stem": "A visitor with hearing aids nods at your question, but the answer does not fit what you asked. What helps most?",
        "choices": [
          {
            "letter": "S",
            "text": "Have the visitor's daughter answer from now on."
          },
          {
            "letter": "Y",
            "text": "Accept the nod and move on."
          },
          {
            "letter": "A",
            "text": "Repeat the question louder across the desk."
          },
          {
            "letter": "E",
            "text": "Ask what communication method helps, move somewhere quieter if possible, face the visitor and confirm understanding; arrange appropriate communication support if needed."
          }
        ],
        "correct": "E",
        "rationale": "Ask about preferences and provide effective communication support, rather than assuming a nod means understanding or relying automatically on a family member.",
        "hint": "Nodding does not always mean understanding."
      }
    ],
    "story": "Zone 1 is locked because visitor information may be exposed.",
    "meaning": "Every safe visit starts by confirming a name and protecting it."
  },
  {
    "title": "The treatment room",
    "word": "HAND",
    "questions": [
      {
        "id": "2.1",
        "stem": "You cleaned your hands. Before you reach the patient, you notice a dried smear on the stool you need to move. What now?",
        "choices": [
          {
            "letter": "G",
            "text": "Move the stool with your foot and continue."
          },
          {
            "letter": "H",
            "text": "Use appropriate protective equipment and follow the clinic’s spill-cleaning and disinfection procedure if trained; remove protection and clean your hands before patient contact."
          },
          {
            "letter": "B",
            "text": "Move it quickly with clean hands."
          },
          {
            "letter": "L",
            "text": "Cover the smear with a paper towel."
          }
        ],
        "correct": "H",
        "rationale": "A potentially contaminated surface requires the approved cleaning and disinfection process, appropriate PPE and hand hygiene. If outside your role, secure the area and notify trained staff.",
        "hint": "What will your hands have touched just before the patient?"
      },
      {
        "id": "2.2",
        "stem": "You take off your gloves after helping with a simulated wound dressing. What comes next?",
        "choices": [
          {
            "letter": "A",
            "text": "Clean your hands, even though you wore gloves."
          },
          {
            "letter": "I",
            "text": "Start the next task because the gloves protected you."
          },
          {
            "letter": "O",
            "text": "Put on a new pair right away."
          },
          {
            "letter": "E",
            "text": "Wash only if you can see a tear."
          }
        ],
        "correct": "A",
        "rationale": "Gloves can have tiny leaks, and hands can pick up germs during removal.",
        "hint": "Think about what can happen while gloves come off."
      },
      {
        "id": "2.3",
        "stem": "The sign on the treatment room door calls for contact precautions. You only need to raise the bed rail. What do you wear?",
        "choices": [
          {
            "letter": "S",
            "text": "Nothing extra because you will not touch the patient."
          },
          {
            "letter": "R",
            "text": "A mask only."
          },
          {
            "letter": "N",
            "text": "A gown and gloves, put on before you go in."
          },
          {
            "letter": "T",
            "text": "Gloves only, put on beside the bed."
          }
        ],
        "correct": "N",
        "rationale": "Contact precautions cover the patient and the surfaces around them, and a bed rail is one of those surfaces.",
        "hint": "The sign covers more than the person in the bed."
      },
      {
        "id": "2.4",
        "stem": "Your gown and gloves are now contaminated on the outside. Which approach to taking them off protects you best?",
        "choices": [
          {
            "letter": "P",
            "text": "Pull everything off as fast as you can."
          },
          {
            "letter": "K",
            "text": "Keep the gown on for the next room to save supplies."
          },
          {
            "letter": "M",
            "text": "Shake the gown out before folding it."
          },
          {
            "letter": "D",
            "text": "Follow the facility’s approved removal sequence, avoid touching contaminated outer surfaces, and clean your hands immediately afterward."
          }
        ],
        "correct": "D",
        "rationale": "Correct PPE removal reduces self-contamination. Follow the approved sequence and perform hand hygiene immediately after removal and whenever contamination occurs.",
        "hint": "Which side of the gown is dirty?"
      }
    ],
    "story": "Zone 2 is locked because clean and contaminated items were mixed.",
    "meaning": "Clean hands connect every other precaution."
  },
  {
    "title": "The supply room",
    "word": "TIME",
    "questions": [
      {
        "id": "3.1",
        "stem": "The wipe label says the surface must stay wet for two minutes. The exam table dries after 40 seconds. What do you do?",
        "choices": [
          {
            "letter": "C",
            "text": "Nothing. A dry table is a clean table."
          },
          {
            "letter": "F",
            "text": "Fan it so it dries evenly."
          },
          {
            "letter": "T",
            "text": "Reapply the product according to its label and ensure a full uninterrupted two minutes of wet contact."
          },
          {
            "letter": "S",
            "text": "Cover it with fresh paper and move on."
          }
        ],
        "correct": "T",
        "rationale": "A disinfectant must remain visibly wet for its labeled contact time. If it dries early, reapply as directed and ensure the full required wet interval.",
        "hint": "The label gives a time for a reason."
      },
      {
        "id": "3.2",
        "stem": "You finish a practice finger-stick and the used lancet is still in your hand. Where does it go?",
        "choices": [
          {
            "letter": "I",
            "text": "Directly into the sharps container within reach, without recapping."
          },
          {
            "letter": "O",
            "text": "Back into its cap and then the trash."
          },
          {
            "letter": "A",
            "text": "Onto the tray for a coworker to collect."
          },
          {
            "letter": "E",
            "text": "Into a red bag with the gauze."
          }
        ],
        "correct": "I",
        "rationale": "Immediate point-of-use disposal without recapping reduces the risk of needlestick injury.",
        "hint": "Count how many people could touch it in each choice."
      },
      {
        "id": "3.3",
        "stem": "The sharps container has reached its fill line. What is the safest next step?",
        "choices": [
          {
            "letter": "N",
            "text": "Press the contents down to make room."
          },
          {
            "letter": "M",
            "text": "Stop using it and arrange safe closure and replacement by trained staff under the clinic procedure."
          },
          {
            "letter": "L",
            "text": "Use it for one more day."
          },
          {
            "letter": "R",
            "text": "Pour it into a larger container."
          }
        ],
        "correct": "M",
        "rationale": "Overfilling or emptying a container puts hands near used sharps.",
        "hint": "Which choice keeps every hand away from the contents?"
      },
      {
        "id": "3.4",
        "stem": "A spray bottle on the cart has no label. A coworker says, \"It's probably the usual disinfectant.\" What do you do?",
        "choices": [
          {
            "letter": "Y",
            "text": "Smell it to find out."
          },
          {
            "letter": "A",
            "text": "Use it on low-risk surfaces only."
          },
          {
            "letter": "D",
            "text": "Add water and use it."
          },
          {
            "letter": "E",
            "text": "Set it aside, do not use it, and get a labeled product."
          }
        ],
        "correct": "E",
        "rationale": "Without a label you cannot know the product, its hazards or how long it needs to work.",
        "hint": "Probably is not a safety instruction."
      }
    ],
    "story": "Zone 3 is locked because equipment is waiting to be cleaned.",
    "meaning": "A disinfectant works only if it stays wet for its full time."
  },
  {
    "title": "The first visitor",
    "word": "SPEAK",
    "questions": [
      {
        "id": "4.1",
        "stem": "Ms. Vale usually walks in chatting. Today she suddenly has trouble walking, holds the wall and answers slowly. What do you do first?",
        "choices": [
          {
            "letter": "T",
            "text": "Finish her check-in form."
          },
          {
            "letter": "S",
            "text": "Stop the activity, keep her safe without making her walk, stay with her, alert the nurse and activate the clinic’s emergency response immediately, including calling 911 for suspected stroke."
          },
          {
            "letter": "B",
            "text": "Ask her to walk to the scale so you can compare."
          },
          {
            "letter": "C",
            "text": "Let her rest alone and return in ten minutes."
          }
        ],
        "correct": "S",
        "rationale": "Sudden difficulty walking or speaking can indicate a stroke or another emergency. Activate emergency help immediately; do not wait for a diagnosis or routine check-in.",
        "hint": "Sudden changes can signal an emergency. Which response avoids delay?"
      },
      {
        "id": "4.2",
        "stem": "What do you tell the nurse?",
        "choices": [
          {
            "letter": "D",
            "text": "\"She seems off today.\""
          },
          {
            "letter": "R",
            "text": "\"I think she is having a stroke.\""
          },
          {
            "letter": "P",
            "text": "\"She held the wall to walk and took about ten seconds to answer each question.\""
          },
          {
            "letter": "L",
            "text": "\"She must be tired.\""
          }
        ],
        "correct": "P",
        "rationale": "Specific observations let the nurse judge the situation. Labels and guesses can point the team the wrong way.",
        "hint": "Which sentence could a camera have recorded?"
      },
      {
        "id": "4.3",
        "stem": "The nurse asks you to do a task you have not been trained or cleared to do. What do you say?",
        "choices": [
          {
            "letter": "A",
            "text": "\"Okay, I'll figure it out.\""
          },
          {
            "letter": "I",
            "text": "Nothing. You step away quietly."
          },
          {
            "letter": "U",
            "text": "\"I'll ask my friend to do it.\""
          },
          {
            "letter": "E",
            "text": "\"I'm not trained for that. What can I do to help right now?\""
          }
        ],
        "correct": "E",
        "rationale": "Saying so clearly protects the patient, and offering help keeps the team moving.",
        "hint": "Honesty and helpfulness can fit in one sentence."
      },
      {
        "id": "4.4",
        "stem": "While emergency help is being activated, Ms. Vale becomes sweaty and confused. The nurse has not yet arrived. What do you do?",
        "choices": [
          {
            "letter": "A",
            "text": "Immediately update the emergency team and nurse, state that her condition is worsening, confirm emergency help is on the way and stay with her if safe."
          },
          {
            "letter": "O",
            "text": "Wait for the nurse to arrive before reporting the change."
          },
          {
            "letter": "E",
            "text": "Leave a note at the desk."
          },
          {
            "letter": "I",
            "text": "Ask the visitor beside her to keep watch."
          }
        ],
        "correct": "A",
        "rationale": "Communicate deterioration promptly and escalate without waiting. Follow the emergency response protocol and stay within your role.",
        "hint": "Which response communicates the change without delaying emergency help?"
      },
      {
        "id": "4.5",
        "stem": "The nurse takes over. What belongs in your note?",
        "choices": [
          {
            "letter": "N",
            "text": "Your best guess about the diagnosis."
          },
          {
            "letter": "K",
            "text": "What you observed, when symptoms began or were first noticed, who you notified and the actions you took."
          },
          {
            "letter": "M",
            "text": "The vital signs you expect her to have."
          },
          {
            "letter": "T",
            "text": "Nothing, because the nurse was there."
          }
        ],
        "correct": "K",
        "rationale": "Document objective observations, times (including onset or last known well if available), notifications and actions according to policy without delaying emergency care.",
        "hint": "Write only what you know."
      }
    ],
    "story": "Zone 4 opens when the first visitor, Ms. Vale, arrives and something is not right.",
    "meaning": "Speaking up is a clinical skill."
  }
];
