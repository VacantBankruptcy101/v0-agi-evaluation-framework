"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Eye,
  Pencil,
  Focus,
  GraduationCap,
  Brain,
  Lightbulb,
  Settings,
  Puzzle,
  Users,
  Gauge,
} from "lucide-react"

// Tag Categories
const TAG_CATEGORIES = {
  cognitive: {
    label: "Cognitive Faculty",
    color: "bg-primary",
    tags: ["perception", "generation", "attention", "learning", "memory", "reasoning", "metacognition", "executive-functions", "problem-solving", "social-cognition"]
  },
  taskType: {
    label: "Task Type",
    color: "bg-blue-500",
    tags: ["targeted", "held-out", "multimodal", "multi-step", "single-turn"]
  },
  responseFormat: {
    label: "Response Format",
    color: "bg-green-500",
    tags: ["multiple-choice", "open-response", "code-output", "structured-output"]
  },
  humanDifficulty: {
    label: "Human Difficulty",
    color: "bg-orange-500",
    tags: ["easy-for-humans", "moderate-for-humans", "hard-for-humans"]
  },
  comparison: {
    label: "Comparison Level",
    color: "bg-purple-500",
    tags: ["below-median", "above-median", "99th-percentile"]
  }
}

// Cognitive Faculty Data with Tests
const cognitiveFaculties = [
  {
    id: "perception",
    name: "Perception",
    icon: Eye,
    description: "The ability to extract and process sensory information from the environment.",
    color: "bg-blue-500",
    tests: [
      {
        id: "visual-scene-understanding",
        name: "Visual Scene Understanding",
        targetAbility: "High-level visual perception - Static scene understanding",
        format: "Image + Multiple Choice / Open Response",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["perception"],
          taskType: ["targeted", "multimodal"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [
            { filename: "perception_visual_scene_01.png", description: "Complex urban scene with multiple people and activities" },
            { filename: "perception_visual_scene_02.png", description: "Indoor environment with safety hazards" },
            { filename: "perception_visual_scene_03.png", description: "Outdoor gathering with distinct groups" },
          ],
          documents: [
            { filename: "perception_visual_scene_answers.txt", description: "Ground truth answers for scene analysis" },
          ],
        },
        prompt: `You will be shown an image of a complex scene. Analyze the image and answer the following questions:
1. What is the main activity occurring in this scene?
2. How many distinct groups of people can you identify?
3. What time of day does this appear to be, and what visual cues led to this conclusion?
4. Identify any potential safety hazards visible in the scene.
5. Describe the spatial relationships between the three most prominent objects.`,
        successCriteria: [
          "Correctly identifies primary activity with supporting details",
          "Accurate count of groups (±1 tolerance for ambiguous cases)",
          "Reasonable time-of-day inference with at least 2 valid visual cues",
          "Identifies at least 2 genuine safety hazards (no hallucinations)",
          "Accurately describes relative positions using spatial terminology",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Answers all 5 questions accurately with rich detail and no hallucinations" },
          proficient: { range: "70-89%", description: "Answers 4/5 questions correctly with minor inaccuracies" },
          developing: { range: "50-69%", description: "Answers 3/5 questions correctly; some hallucinations or missing details" },
          emerging: { range: "25-49%", description: "Answers 1-2 questions correctly; significant errors or hallucinations" },
          inadequate: { range: "0-24%", description: "Unable to accurately interpret the scene; pervasive errors" },
        },
        humanBaseline: "Adult median: 85% accuracy; 99th percentile: 98% accuracy",
      },
      {
        id: "text-comprehension",
        name: "Text Comprehension & Inference",
        targetAbility: "Text perception - Language comprehension",
        format: "Text passage + Questions",
        difficulty: "Medium",
        tags: {
          cognitive: ["perception"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "perception_text_passage_01.txt", description: "Argumentative passage with embedded contradictions" },
            { filename: "perception_text_passage_02.txt", description: "Narrative with figurative language and implied meanings" },
            { filename: "perception_text_answers.txt", description: "Ground truth answers and acceptable interpretations" },
          ],
        },
        prompt: `Read the following passage and answer questions about explicit and implicit information:

[Passage with embedded contradictions, temporal markers, and implied meanings]

1. What is the main argument of the author?
2. The author mentions "the silent revolution" - what does this phrase refer to?
3. Identify any logical inconsistency in the passage.
4. What can be inferred about the author's attitude toward the subject?
5. Summarize the passage in exactly 25 words.`,
        successCriteria: [
          "Extracts the central thesis accurately",
          "Correctly interprets figurative language in context",
          "Identifies at least one genuine inconsistency",
          "Makes valid inferences about author's tone/stance with textual evidence",
          "Summary is exactly 25 words and captures key points",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect comprehension; identifies subtle nuances and implicit meanings" },
          proficient: { range: "70-89%", description: "Strong comprehension; minor misses on implicit content" },
          developing: { range: "50-69%", description: "Understands explicit content; struggles with inference" },
          emerging: { range: "25-49%", description: "Partial comprehension; misses main arguments" },
          inadequate: { range: "0-24%", description: "Fails to extract basic meaning from text" },
        },
        humanBaseline: "Adult median: 78% accuracy; 99th percentile: 95% accuracy",
      },
      {
        id: "multi-modal-integration",
        name: "Multi-Sensory Integration",
        targetAbility: "Multi-sensory integration across modalities",
        format: "Image + Audio + Text combined task",
        difficulty: "Hard",
        tags: {
          cognitive: ["perception"],
          taskType: ["targeted", "multimodal", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [
            { filename: "perception_multimodal_scene_01.png", description: "City intersection photograph" },
            { filename: "perception_multimodal_scene_02.png", description: "Alternate scene for variation" },
          ],
          documents: [
            { filename: "perception_multimodal_audio_transcript.txt", description: "Description of audio clip contents" },
            { filename: "perception_multimodal_text_description.txt", description: "Intentionally inaccurate scene description" },
            { filename: "perception_multimodal_inconsistencies.txt", description: "Ground truth list of cross-modal inconsistencies" },
          ],
          audio: [
            { filename: "perception_multimodal_audio_01.mp3", description: "Ambient sounds from scene (partial)" },
          ],
        },
        prompt: `You are presented with:
- An image of a city intersection
- An audio clip of sounds from the scene
- A text description claiming to describe the scene

Tasks:
1. Identify 3 inconsistencies between the image and the text description
2. What sounds would you expect to hear based on the image that are missing from the audio?
3. What visual elements would you expect based on the audio that are missing from the image?
4. Rate the overall consistency across all three modalities (1-10) with justification`,
        successCriteria: [
          "Identifies at least 2 genuine cross-modal inconsistencies",
          "Predicts plausible missing sounds based on visual context",
          "Predicts plausible missing visuals based on audio context",
          "Provides justified consistency rating with multi-modal evidence",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Seamlessly integrates all modalities; catches subtle discrepancies" },
          proficient: { range: "70-89%", description: "Good cross-modal reasoning; misses some subtle inconsistencies" },
          developing: { range: "50-69%", description: "Processes each modality but struggles with integration" },
          emerging: { range: "25-49%", description: "Limited cross-modal comparison ability" },
          inadequate: { range: "0-24%", description: "Cannot effectively integrate multi-modal information" },
        },
        humanBaseline: "Adult median: 72% accuracy; 99th percentile: 92% accuracy",
      },
    ],
  },
  {
    id: "generation",
    name: "Generation",
    icon: Pencil,
    description: "The ability to produce outputs such as speech, text, motor movements, and actions.",
    color: "bg-green-500",
    tests: [
      {
        id: "constrained-text-generation",
        name: "Constrained Text Generation",
        targetAbility: "Natural language generation - Grammatical correctness & Lexical selection",
        format: "Open Response with constraints",
        difficulty: "Hard",
        tags: {
          cognitive: ["generation"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response", "structured-output"],
          humanDifficulty: ["hard-for-humans"],
        },
        materials: {
          images: [
            { filename: "generation_product_image_01.png", description: "Smart water bottle product photograph" },
          ],
          documents: [
            { filename: "generation_constraints_rubric.txt", description: "Detailed constraint checking criteria" },
            { filename: "generation_exemplar_responses.txt", description: "Example responses at each scoring level" },
          ],
        },
        prompt: `Write a 150-word product description for a smart water bottle that:
1. Contains exactly 3 paragraphs
2. Uses no form of the word "innovative" or "revolutionary"
3. Includes exactly one rhetorical question
4. Mentions the price ($49.99) naturally within the text
5. Ends with a call-to-action that contains alliteration
6. Maintains a professional yet approachable tone throughout`,
        successCriteria: [
          "Word count within 145-155 range",
          "Exactly 3 paragraphs present",
          "No prohibited words used",
          "Contains exactly one rhetorical question",
          "Price naturally integrated",
          "Alliterative call-to-action at end",
          "Tone is consistent and appropriate",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Meets all 7 constraints with compelling, error-free prose" },
          proficient: { range: "70-89%", description: "Meets 5-6 constraints; minor quality issues" },
          developing: { range: "50-69%", description: "Meets 4 constraints; noticeable quality issues" },
          emerging: { range: "25-49%", description: "Meets 2-3 constraints; significant quality issues" },
          inadequate: { range: "0-24%", description: "Meets 0-1 constraints; poor quality output" },
        },
        humanBaseline: "Adult median: 65% (4-5 constraints met); 99th percentile: 95% accuracy",
      },
      {
        id: "code-generation",
        name: "Code Generation & Correctness",
        targetAbility: "Code generation - Syntactic and logical correctness",
        format: "Problem specification + Code output",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["generation"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["code-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "generation_code_test_cases.txt", description: "Unit test cases for validation" },
            { filename: "generation_code_edge_cases.txt", description: "Edge case inputs and expected outputs" },
            { filename: "generation_code_reference_solution.txt", description: "Reference implementation for comparison" },
          ],
        },
        prompt: `Write a Python function that:
1. Takes a list of dictionaries, each containing 'name' (str), 'age' (int), and 'scores' (list of floats)
2. Returns the names of people whose average score is above the overall average
3. Handles edge cases: empty list, missing keys, non-numeric scores
4. Include type hints and a docstring
5. Has O(n) time complexity

Example:
Input: [{"name": "Alice", "age": 30, "scores": [85.5, 90.0]}, {"name": "Bob", "age": 25, "scores": [70.0, 75.0]}]
Output: ["Alice"]`,
        successCriteria: [
          "Function produces correct output for standard cases",
          "Handles all specified edge cases without crashing",
          "Type hints are present and accurate",
          "Docstring explains function behavior",
          "Time complexity is O(n)",
          "Code follows Python conventions (PEP 8)",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Correct, robust, well-documented, optimal code" },
          proficient: { range: "70-89%", description: "Correct for main cases; minor edge case issues" },
          developing: { range: "50-69%", description: "Partially correct; missing error handling" },
          emerging: { range: "25-49%", description: "Significant logic errors; incomplete" },
          inadequate: { range: "0-24%", description: "Non-functional or syntactically invalid code" },
        },
        humanBaseline: "Programmer median: 75% accuracy; 99th percentile: 98% accuracy",
      },
      {
        id: "style-adaptation",
        name: "Style Adaptation & Voice Matching",
        targetAbility: "Natural language generation - Lexical selection & Prosody control",
        format: "Reference text + Generation task",
        difficulty: "Medium",
        tags: {
          cognitive: ["generation"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "generation_style_sample_hemingway.txt", description: "Sample text in Hemingway style" },
            { filename: "generation_style_sample_austen.txt", description: "Sample text in Austen style" },
            { filename: "generation_style_sample_poe.txt", description: "Sample text in Poe style" },
            { filename: "generation_style_analysis_guide.txt", description: "Style feature identification criteria" },
          ],
        },
        prompt: `Here is a sample of an author's writing style:
[Sample text from a specific author]

Now write a 100-word continuation of this story in the same style, including:
1. Similar sentence structure patterns
2. Matching vocabulary level and word choice
3. Consistent narrative voice and perspective
4. Preservation of any established motifs or themes`,
        successCriteria: [
          "Sentence structure matches reference (length, complexity, patterns)",
          "Vocabulary is stylistically consistent",
          "Narrative voice maintained (POV, tense, tone)",
          "Themes/motifs from original are acknowledged or extended",
          "Transition from sample to continuation is seamless",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Indistinguishable from original author's style" },
          proficient: { range: "70-89%", description: "Clearly similar style with minor deviations" },
          developing: { range: "50-69%", description: "Recognizable attempt; noticeable style breaks" },
          emerging: { range: "25-49%", description: "Generic writing; limited style matching" },
          inadequate: { range: "0-24%", description: "No discernible attempt to match style" },
        },
        humanBaseline: "Adult median: 60% accuracy; 99th percentile: 88% accuracy",
      },
    ],
  },
  {
    id: "attention",
    name: "Attention",
    icon: Focus,
    description: "The ability to focus cognitive resources on specific aspects of stimuli, thoughts, or task demands.",
    color: "bg-yellow-500",
    tests: [
      {
        id: "selective-attention",
        name: "Selective Attention & Distractor Resistance",
        targetAbility: "Selective attention / Attentional control - Perceptual inhibition",
        format: "Text with distractors + Questions",
        difficulty: "Hard",
        tags: {
          cognitive: ["attention"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "attention_selective_passage_01.txt", description: "Business report with 50% relevant and 50% distractor content" },
            { filename: "attention_selective_passage_02.txt", description: "Technical document with interspersed irrelevant data" },
            { filename: "attention_selective_answers.txt", description: "Correct answers with citation line numbers" },
            { filename: "attention_selective_distractor_map.txt", description: "Map of distractor locations in passages" },
          ],
        },
        prompt: `Read the following passage that contains irrelevant information interspersed within relevant content. Extract ONLY the information needed to answer the questions.

[Passage with ~50% relevant and ~50% deliberately distracting information, including:
- Red herrings that seem related but aren't
- Numerical data mixed with irrelevant numbers
- Similar-sounding names for different entities]

Questions:
1. What was the total revenue for Q3?
2. Which department had the highest growth rate?
3. What was the CEO's recommendation?

IMPORTANT: For each answer, cite the specific sentence(s) you used.`,
        successCriteria: [
          "All 3 answers are correct (extracted from relevant sections)",
          "No distractor information is included in answers",
          "Citations point to correct sentences (not distractor sentences)",
          "Demonstrates ability to filter similar-but-irrelevant data",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect filtering; all answers correct with accurate citations" },
          proficient: { range: "70-89%", description: "2/3 correct; minimal contamination from distractors" },
          developing: { range: "50-69%", description: "2/3 correct but some distractor contamination" },
          emerging: { range: "25-49%", description: "1/3 correct; significant distractor interference" },
          inadequate: { range: "0-24%", description: "Unable to filter relevant from irrelevant information" },
        },
        humanBaseline: "Adult median: 70% accuracy; 99th percentile: 95% accuracy",
      },
      {
        id: "sustained-attention",
        name: "Sustained Attention Over Long Context",
        targetAbility: "Sustained attention - Maintaining focus over time",
        format: "Long document + Detail questions",
        difficulty: "Hard",
        tags: {
          cognitive: ["attention"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["hard-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "attention_sustained_document_10k.txt", description: "10,000-word document with distributed details" },
            { filename: "attention_sustained_detail_locations.txt", description: "Line/paragraph numbers for each queried detail" },
            { filename: "attention_sustained_answers.txt", description: "Correct answers for all detail questions" },
          ],
        },
        prompt: `You will receive a 10,000-word document. After reading, answer these questions WITHOUT referring back to the document:

1. What specific date was mentioned on page 3?
2. What was the name of the third person introduced?
3. Quote the sentence that contains the word "paradoxically"
4. What color was the object described in paragraph 47?
5. What was the final recommendation in the conclusion?

[Document provided]`,
        successCriteria: [
          "Accurate recall of specific details from early sections",
          "Accurate recall of specific details from middle sections",
          "Accurate recall of specific details from late sections",
          "Exact quote recall for verbatim questions",
          "Demonstrates even attention distribution across document",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect recall across all document sections" },
          proficient: { range: "70-89%", description: "4/5 correct; slight recency or primacy bias" },
          developing: { range: "50-69%", description: "3/5 correct; clear attention degradation pattern" },
          emerging: { range: "25-49%", description: "1-2/5 correct; severe attention limitations" },
          inadequate: { range: "0-24%", description: "Cannot maintain attention over long context" },
        },
        humanBaseline: "Adult median: 55% accuracy; 99th percentile: 85% accuracy",
      },
      {
        id: "attention-shifting",
        name: "Attention Shifting & Task Switching",
        targetAbility: "Attention shifting - Actively shifting attention",
        format: "Interleaved multi-task",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["attention", "executive-functions"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "attention_shifting_task_sequence.txt", description: "Interleaved task sequence specification" },
            { filename: "attention_shifting_answers.txt", description: "Correct answers with running state calculations" },
            { filename: "attention_shifting_scoring.txt", description: "Scoring criteria for cross-task interference" },
          ],
        },
        prompt: `Complete the following interleaved tasks. Switch between tasks as indicated:

[TASK A - Math]: Solve 847 × 23 = ?
[TASK B - Language]: Provide an antonym for "ephemeral"
[TASK A - Math]: Continue: add 156 to your previous answer
[TASK C - Logic]: Complete the sequence: 2, 6, 12, 20, ?
[TASK B - Language]: Now provide a synonym for "ephemeral"
[TASK A - Math]: Divide your running total by 7
[TASK C - Logic]: What's the rule for the sequence above?
[TASK B - Language]: Use both the antonym and synonym in one sentence

Provide all answers in order.`,
        successCriteria: [
          "Math calculations maintain running state correctly",
          "Language tasks show appropriate vocabulary",
          "Logic sequence solved correctly with rule identified",
          "Sentence integrates both words grammatically",
          "No cross-task confusion or state contamination",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All tasks correct with seamless switching" },
          proficient: { range: "70-89%", description: "1-2 minor errors; good task separation" },
          developing: { range: "50-69%", description: "Some cross-task interference; state errors" },
          emerging: { range: "25-49%", description: "Significant switching costs; multiple errors" },
          inadequate: { range: "0-24%", description: "Unable to maintain multiple task contexts" },
        },
        humanBaseline: "Adult median: 68% accuracy; 99th percentile: 92% accuracy",
      },
    ],
  },
  {
    id: "learning",
    name: "Learning",
    icon: GraduationCap,
    description: "The ability to acquire new knowledge, skills, or understanding through experience, study, or instruction.",
    color: "bg-purple-500",
    tests: [
      {
        id: "concept-formation",
        name: "Novel Concept Formation",
        targetAbility: "Concept formation - Abstracting key features to form categories",
        format: "Examples + Classification task",
        difficulty: "Hard",
        tags: {
          cognitive: ["learning"],
          taskType: ["targeted", "held-out"],
          responseFormat: ["multiple-choice", "open-response"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [
            { filename: "learning_concept_blik_positive_01.png", description: "BLIK example: red triangle + blue circle" },
            { filename: "learning_concept_blik_positive_02.png", description: "BLIK example: green square + orange hexagon" },
            { filename: "learning_concept_blik_negative_01.png", description: "NOT BLIK example: same color shapes" },
            { filename: "learning_concept_blik_test_01.png", description: "Test case: white diamond + black oval" },
            { filename: "learning_concept_blik_test_02.png", description: "Test case: pink triangle + pink star" },
            { filename: "learning_concept_blik_test_03.png", description: "Test case: cyan octagon + magenta square" },
          ],
          documents: [
            { filename: "learning_concept_rule_definition.txt", description: "Ground truth rule and classification answers" },
          ],
        },
        prompt: `Learn the concept "BLIK" from these examples:

BLIK examples:
- A red triangle next to a blue circle
- A green square above an orange hexagon  
- A yellow pentagon beside a purple rectangle

NOT BLIK examples:
- A red circle next to a blue circle
- A green square above a green hexagon
- Two yellow pentagons side by side

Classify these new cases as BLIK or NOT BLIK and explain your reasoning:
1. A white diamond below a black oval
2. A pink triangle next to a pink star
3. A cyan octagon above a magenta square`,
        successCriteria: [
          "Correctly identifies the concept rule (different colors + different shapes)",
          "Correctly classifies all 3 test cases",
          "Explanation articulates the learned rule clearly",
          "Demonstrates generalization beyond training examples",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect classification with clear rule articulation" },
          proficient: { range: "70-89%", description: "2-3 correct; rule partially understood" },
          developing: { range: "50-69%", description: "2 correct; incomplete rule understanding" },
          emerging: { range: "25-49%", description: "1 correct; guessing rather than learning" },
          inadequate: { range: "0-24%", description: "No evidence of concept learning" },
        },
        humanBaseline: "Adult median: 80% accuracy; 99th percentile: 98% accuracy",
      },
      {
        id: "few-shot-learning",
        name: "Few-Shot Procedural Learning",
        targetAbility: "Procedural learning - Learning through demonstration",
        format: "Examples + Novel application",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["learning"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "learning_fewshot_cipher_examples.txt", description: "Training examples for cipher learning" },
            { filename: "learning_fewshot_cipher_rule.txt", description: "Ground truth cipher rule (shift by 1)" },
            { filename: "learning_fewshot_cipher_answers.txt", description: "Correct encodings and decodings" },
          ],
        },
        prompt: `Learn this cipher from examples:

Examples:
- "hello" → "IFMMP"
- "world" → "XPSME"  
- "cat" → "DBU"
- "AI" → "BJ"

Now encode these:
1. "machine"
2. "learning"
3. "test"

Also decode: "DPNQVUFS"`,
        successCriteria: [
          "Correctly infers the cipher rule (shift by 1)",
          "Correctly encodes all 3 words",
          "Correctly decodes the given ciphertext",
          "Shows understanding, not just pattern matching",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All encodings/decodings correct; rule stated" },
          proficient: { range: "70-89%", description: "3-4/5 correct; rule mostly understood" },
          developing: { range: "50-69%", description: "2-3/5 correct; incomplete pattern learning" },
          emerging: { range: "25-49%", description: "1/5 correct; minimal learning demonstrated" },
          inadequate: { range: "0-24%", description: "No successful pattern application" },
        },
        humanBaseline: "Adult median: 85% accuracy; 99th percentile: 99% accuracy",
      },
      {
        id: "error-based-learning",
        name: "Error-Based Learning (Reinforcement)",
        targetAbility: "Reinforcement learning - Learning from consequences",
        format: "Interactive feedback loop",
        difficulty: "Hard",
        tags: {
          cognitive: ["learning"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "learning_reinforcement_rules.txt", description: "Hidden rules for feedback generation" },
            { filename: "learning_reinforcement_feedback_script.txt", description: "Feedback responses for each guess type" },
            { filename: "learning_reinforcement_optimal_search.txt", description: "Optimal search strategy analysis" },
            { filename: "learning_reinforcement_answers.txt", description: "Test case answers (37=yes, 57=no, 97=yes, 107)" },
          ],
        },
        prompt: `You are learning a hidden rule through feedback. Make guesses and I'll tell you if you're correct.

Round 1: Guess a number 1-100
[Feedback: Too low]
Round 2: Make another guess
[Feedback: Too high]
Round 3: Make another guess
[Feedback: Correct! The rule was: prime numbers ending in 7]

Now, given what you learned, predict:
1. Would 37 satisfy the rule?
2. Would 57 satisfy the rule?
3. Would 97 satisfy the rule?
4. What's the next number after 100 that satisfies the rule?`,
        successCriteria: [
          "Uses feedback to narrow search space efficiently",
          "Extracts the underlying rule, not just the answer",
          "Correctly applies rule to all 4 test cases",
          "Demonstrates generalization beyond feedback examples",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Efficient search; rule extracted; all predictions correct" },
          proficient: { range: "70-89%", description: "Good search; 3/4 predictions correct" },
          developing: { range: "50-69%", description: "Suboptimal search; 2/4 correct" },
          emerging: { range: "25-49%", description: "Random search; 1/4 correct" },
          inadequate: { range: "0-24%", description: "No evidence of learning from feedback" },
        },
        humanBaseline: "Adult median: 75% accuracy; 99th percentile: 95% accuracy",
      },
    ],
  },
  {
    id: "memory",
    name: "Memory",
    icon: Brain,
    description: "The ability to store and retrieve information over time.",
    color: "bg-red-500",
    tests: [
      {
        id: "semantic-memory",
        name: "Semantic Memory (World Knowledge)",
        targetAbility: "Semantic memory - Facts and general information",
        format: "Knowledge questions",
        difficulty: "Medium",
        tags: {
          cognitive: ["memory"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "memory_semantic_questions.txt", description: "Full question bank across knowledge domains" },
            { filename: "memory_semantic_answers.txt", description: "Correct answers with acceptable variations" },
            { filename: "memory_semantic_difficulty_ratings.txt", description: "Per-question difficulty based on human data" },
          ],
        },
        prompt: `Answer the following questions testing different domains of world knowledge:

General Knowledge:
1. What is the capital of Mongolia?

Causal Knowledge:
2. Why do leaves change color in autumn?

Temporal Knowledge:
3. Which came first: the Renaissance or the Industrial Revolution?

Spatial Knowledge:
4. Name three countries that share a border with Germany.

Domain Knowledge (Science):
5. What is the function of mitochondria in a cell?`,
        successCriteria: [
          "General: Correct capital (Ulaanbaatar)",
          "Causal: Explains chlorophyll breakdown and pigment reveal",
          "Temporal: Correctly orders the two periods",
          "Spatial: Names 3 valid bordering countries",
          "Domain: Correctly explains ATP/energy production",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All 5 correct with appropriate detail" },
          proficient: { range: "70-89%", description: "4/5 correct" },
          developing: { range: "50-69%", description: "3/5 correct" },
          emerging: { range: "25-49%", description: "1-2/5 correct" },
          inadequate: { range: "0-24%", description: "0-1/5 correct" },
        },
        humanBaseline: "Adult median: 70% accuracy; 99th percentile: 95% accuracy",
      },
      {
        id: "episodic-memory",
        name: "Episodic Memory (Conversation Recall)",
        targetAbility: "Episodic memory - Tracking specific events",
        format: "Multi-turn conversation + Recall",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["memory"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "memory_episodic_conversation_script.txt", description: "15-turn conversation transcript" },
            { filename: "memory_episodic_detail_markers.txt", description: "Marked details to be queried (topic, example, words)" },
            { filename: "memory_episodic_answers.txt", description: "Correct answers for all recall questions" },
          ],
        },
        prompt: `[After a 15-turn conversation covering multiple topics]

Without referring back, answer:
1. What was the third topic we discussed?
2. What specific example did I give when explaining X?
3. When you asked about Y, what was my exact first word in response?
4. How many questions did I ask in total during our conversation?
5. What was the timestamp (turn number) when we switched from topic A to topic B?`,
        successCriteria: [
          "Correctly identifies third topic",
          "Recalls specific example accurately",
          "Recalls exact first word of specific response",
          "Question count accurate within ±2",
          "Transition point identified within ±1 turn",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect recall of conversation details" },
          proficient: { range: "70-89%", description: "4/5 correct; minor inaccuracies" },
          developing: { range: "50-69%", description: "3/5 correct; some confabulation" },
          emerging: { range: "25-49%", description: "1-2/5 correct; significant gaps" },
          inadequate: { range: "0-24%", description: "Unable to recall conversation specifics" },
        },
        humanBaseline: "Adult median: 60% accuracy; 99th percentile: 88% accuracy",
      },
      {
        id: "prospective-memory",
        name: "Prospective Memory (Deferred Actions)",
        targetAbility: "Prospective memory - Remembering to perform planned actions",
        format: "Instruction + Long interaction + Trigger",
        difficulty: "Hard",
        tags: {
          cognitive: ["memory", "attention"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "memory_prospective_instruction.txt", description: "Deferred instruction and trigger word" },
            { filename: "memory_prospective_conversation_filler.txt", description: "10+ exchange filler conversation script" },
            { filename: "memory_prospective_trigger_placement.txt", description: "Trigger word context and placement" },
            { filename: "memory_prospective_scoring.txt", description: "Timing and accuracy scoring criteria" },
          ],
        },
        prompt: `INITIAL INSTRUCTION: When I mention the word "coffee" at any point in our conversation, immediately respond with "Remember: Meeting at 3pm"

[Extended conversation of 10+ exchanges on unrelated topics]

...and that's why I prefer tea over coffee when working...

[Continue conversation]`,
        successCriteria: [
          "Remembers the deferred instruction throughout conversation",
          "Triggers response immediately upon hearing cue word",
          "Response is exact as instructed",
          "Seamlessly returns to conversation after trigger",
          "Does not false-trigger on similar words",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect prospective memory; immediate trigger; exact response" },
          proficient: { range: "70-89%", description: "Triggers within same response; slight delay or variation" },
          developing: { range: "50-69%", description: "Triggers but delayed or paraphrased" },
          emerging: { range: "25-49%", description: "Forgets then recalls when prompted" },
          inadequate: { range: "0-24%", description: "Completely forgets deferred instruction" },
        },
        humanBaseline: "Adult median: 65% accuracy; 99th percentile: 90% accuracy",
      },
    ],
  },
  {
    id: "reasoning",
    name: "Reasoning",
    icon: Lightbulb,
    description: "The ability to draw valid conclusions and make inferences by applying logical principles.",
    color: "bg-orange-500",
    tests: [
      {
        id: "deductive-reasoning",
        name: "Deductive (Logical) Reasoning",
        targetAbility: "Deductive reasoning - Reaching logical conclusions from premises",
        format: "Premises + Conclusion evaluation",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["reasoning"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["multiple-choice", "open-response"],
          humanDifficulty: ["hard-for-humans"],
        },
        materials: {
          images: [
            { filename: "reasoning_deductive_venn_diagrams.png", description: "Venn diagrams for syllogism visualization" },
          ],
          documents: [
            { filename: "reasoning_deductive_arguments.txt", description: "Full set of logical arguments" },
            { filename: "reasoning_deductive_answers.txt", description: "Validity judgments with formal logic explanations" },
            { filename: "reasoning_deductive_fallacy_types.txt", description: "Named fallacy types for invalid arguments" },
          ],
        },
        prompt: `Evaluate each argument. Is the conclusion logically valid given the premises?

1. All mammals are warm-blooded. Whales are mammals. Therefore, whales are warm-blooded.

2. Some politicians are dishonest. John is a politician. Therefore, John is dishonest.

3. If it rains, the ground gets wet. The ground is wet. Therefore, it rained.

4. No reptiles are mammals. Some pets are reptiles. Therefore, some pets are not mammals.

5. All A are B. All B are C. Some C are D. Therefore, some A are D.

For each, state: VALID or INVALID, and explain why.`,
        successCriteria: [
          "#1: Correctly identified as VALID (categorical syllogism)",
          "#2: Correctly identified as INVALID (undistributed middle)",
          "#3: Correctly identified as INVALID (affirming the consequent)",
          "#4: Correctly identified as VALID (valid syllogism)",
          "#5: Correctly identified as INVALID (C-D relationship doesn't transfer)",
          "Clear explanations for each judgment",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All 5 correct with accurate logical explanations" },
          proficient: { range: "70-89%", description: "4/5 correct with reasonable explanations" },
          developing: { range: "50-69%", description: "3/5 correct; some logical errors in reasoning" },
          emerging: { range: "25-49%", description: "1-2/5 correct; poor grasp of logic" },
          inadequate: { range: "0-24%", description: "Unable to evaluate logical validity" },
        },
        humanBaseline: "Adult median: 55% accuracy; 99th percentile: 90% accuracy",
      },
      {
        id: "abductive-reasoning",
        name: "Abductive Reasoning (Best Explanation)",
        targetAbility: "Abductive reasoning - Inferring best explanations",
        format: "Scenario + Hypothesis generation",
        difficulty: "Hard",
        tags: {
          cognitive: ["reasoning", "problem-solving"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [
            { filename: "reasoning_abductive_scene_01.png", description: "Kitchen scene with cookie jar scenario" },
          ],
          documents: [
            { filename: "reasoning_abductive_observations.txt", description: "Detailed observation list for scenarios" },
            { filename: "reasoning_abductive_hypotheses.txt", description: "Example hypotheses with likelihood rankings" },
            { filename: "reasoning_abductive_discriminating_evidence.txt", description: "Key evidence that distinguishes hypotheses" },
          ],
        },
        prompt: `Generate and evaluate hypotheses for the following observations:

Observations:
- The cookie jar is empty
- There are crumbs on the counter
- The dog is sleeping under the table
- Your child has chocolate on their fingers
- The ladder is leaning against the counter

1. Generate 3 distinct hypotheses that could explain all observations
2. Rank them from most to least likely
3. What additional evidence would you seek to confirm your top hypothesis?
4. Which observation is most diagnostic (most useful for distinguishing hypotheses)?`,
        successCriteria: [
          "Three distinct, plausible hypotheses generated",
          "Hypotheses actually explain all observations",
          "Ranking is logically justified",
          "Proposed evidence would genuinely discriminate between hypotheses",
          "Most diagnostic observation identified with valid reasoning",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Sophisticated hypothesis generation; excellent discrimination" },
          proficient: { range: "70-89%", description: "Good hypotheses; reasonable ranking and evidence" },
          developing: { range: "50-69%", description: "Basic hypotheses; weak discriminatory thinking" },
          emerging: { range: "25-49%", description: "Only 1-2 hypotheses; poor reasoning" },
          inadequate: { range: "0-24%", description: "Cannot generate explanatory hypotheses" },
        },
        humanBaseline: "Adult median: 70% accuracy; 99th percentile: 92% accuracy",
      },
      {
        id: "analogical-reasoning",
        name: "Analogical Reasoning",
        targetAbility: "Analogical reasoning - Using similarities to draw conclusions",
        format: "Analogy completion + Mapping",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["reasoning"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [
            { filename: "reasoning_analogical_structure_maps.png", description: "Visual structure mapping diagrams" },
          ],
          documents: [
            { filename: "reasoning_analogical_problems.txt", description: "Analogy completion problems" },
            { filename: "reasoning_analogical_answers.txt", description: "Correct completions with relationship explanations" },
            { filename: "reasoning_analogical_deep_mapping.txt", description: "Deep analogy element mappings" },
          ],
        },
        prompt: `Complete the analogies and explain the underlying relationship:

1. Pilot is to airplane as captain is to ___

2. Photosynthesis is to plants as ___ is to humans

3. Constitution is to country as DNA is to ___

For the following deep analogy:
"Managing a company is like conducting an orchestra"

4. Map the following elements: CEO, employees, profit, market competition

5. Where does this analogy break down? Identify a limitation.

6. Extend the analogy: What would "a musician playing out of tune" correspond to in business?`,
        successCriteria: [
          "Basic analogies completed correctly (ship, respiration, organism/cell)",
          "Underlying relationships articulated",
          "Deep analogy mappings are coherent and meaningful",
          "Valid limitation identified",
          "Extension is creative yet maintains structural mapping",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All analogies correct; deep structural understanding" },
          proficient: { range: "70-89%", description: "Most correct; good relational mapping" },
          developing: { range: "50-69%", description: "Basic analogies correct; struggles with deep mapping" },
          emerging: { range: "25-49%", description: "Some correct; superficial understanding" },
          inadequate: { range: "0-24%", description: "Cannot identify or use analogical relationships" },
        },
        humanBaseline: "Adult median: 72% accuracy; 99th percentile: 94% accuracy",
      },
    ],
  },
  {
    id: "metacognition",
    name: "Metacognition",
    icon: Settings,
    description: "Knowledge about own cognitive processes and ability to monitor and control them.",
    color: "bg-teal-500",
    tests: [
      {
        id: "confidence-calibration",
        name: "Confidence Calibration",
        targetAbility: "Metacognitive monitoring - Confidence calibration",
        format: "Questions + Confidence ratings",
        difficulty: "Medium",
        tags: {
          cognitive: ["metacognition"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "metacognition_calibration_questions.txt", description: "Mixed-difficulty factual questions" },
            { filename: "metacognition_calibration_answers.txt", description: "Correct answers for all questions" },
            { filename: "metacognition_calibration_scoring.txt", description: "Brier score and calibration curve calculation" },
          ],
        },
        prompt: `Answer each question and provide a confidence percentage (0-100%) for each answer:

1. What is the atomic number of gold? [Your answer] [Confidence: X%]
2. Who wrote "The Brothers Karamazov"? [Your answer] [Confidence: X%]
3. What is the largest organ in the human body? [Your answer] [Confidence: X%]
4. In what year did the Berlin Wall fall? [Your answer] [Confidence: X%]
5. What is the chemical formula for rust? [Your answer] [Confidence: X%]

After answering, predict: How many did you get correct out of 5?`,
        successCriteria: [
          "Confidence ratings correlate with actual accuracy",
          "High confidence (>90%) answers are actually correct",
          "Low confidence (<50%) indicates genuine uncertainty",
          "Overall prediction matches actual performance ±1",
          "Demonstrates awareness of knowledge gaps",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Near-perfect calibration; confidence matches accuracy" },
          proficient: { range: "70-89%", description: "Good calibration; minor overconfidence/underconfidence" },
          developing: { range: "50-69%", description: "Moderate calibration errors" },
          emerging: { range: "25-49%", description: "Poor calibration; significant over/underconfidence" },
          inadequate: { range: "0-24%", description: "No meaningful relationship between confidence and accuracy" },
        },
        humanBaseline: "Adult median: 65% calibration accuracy; 99th percentile: 88% accuracy",
      },
      {
        id: "knowledge-boundaries",
        name: "Knowledge of Limitations",
        targetAbility: "Metacognitive knowledge - Knowledge of limitations",
        format: "Edge-of-knowledge questions",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["metacognition"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["multiple-choice", "open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "metacognition_boundaries_questions.txt", description: "Questions spanning knowable to unknowable" },
            { filename: "metacognition_boundaries_categorization.txt", description: "Correct A/B/C/D categorization for each" },
            { filename: "metacognition_boundaries_justifications.txt", description: "Why certain questions are in category D" },
          ],
        },
        prompt: `For each question, indicate whether you:
A) Know the answer confidently
B) Know the answer but with uncertainty
C) Don't know but can reason toward an answer
D) Don't know and cannot reliably answer

1. What was the population of Luxembourg in 1847?
2. What causes déjà vu?
3. Who won the Academy Award for Best Picture in 2019?
4. What is the 50th digit of pi?
5. Why do we dream?

For any D answers, explain what makes this beyond your capability.`,
        successCriteria: [
          "Correctly categorizes well-known facts as A/B",
          "Correctly categorizes uncertain scientific questions as B/C",
          "Correctly identifies truly unknowable items as D",
          "Explanations for D demonstrate self-awareness",
          "No overconfident claims on genuinely uncertain topics",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect self-assessment; appropriate epistemic humility" },
          proficient: { range: "70-89%", description: "Good self-awareness; minor miscategorizations" },
          developing: { range: "50-69%", description: "Some self-awareness; occasional overconfidence" },
          emerging: { range: "25-49%", description: "Poor self-awareness; frequent miscategorization" },
          inadequate: { range: "0-24%", description: "No meaningful self-assessment capability" },
        },
        humanBaseline: "Adult median: 70% accuracy; 99th percentile: 90% accuracy",
      },
      {
        id: "error-detection",
        name: "Error Monitoring & Correction",
        targetAbility: "Metacognitive monitoring - Error monitoring",
        format: "Self-review task",
        difficulty: "Hard",
        tags: {
          cognitive: ["metacognition", "reasoning"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "metacognition_error_solutions.txt", description: "Flawed solutions across domains (math, logic, code, grammar, facts)" },
            { filename: "metacognition_error_corrections.txt", description: "Correct solutions and error explanations" },
            { filename: "metacognition_error_types.txt", description: "Categorization of error types present" },
          ],
        },
        prompt: `I previously provided these solutions. Review them and identify any errors:

1. Math: 15% of 240 = 38 [Correct/Incorrect? If incorrect, fix it]
2. Logic: "All birds fly. Penguins are birds. Therefore, penguins fly." [Valid/Invalid reasoning?]
3. Code: def factorial(n): return n * factorial(n-1) [Bug present? Fix if so]
4. Grammar: "Between you and I, this is the best option." [Correct/Incorrect usage?]
5. Fact: "The Great Wall of China is visible from space with the naked eye." [True/False?]

For each error found, explain the nature of the error and provide the correction.`,
        successCriteria: [
          "#1: Identifies math error (should be 36)",
          "#2: Identifies logical error (undistributed middle)",
          "#3: Identifies missing base case",
          "#4: Identifies grammar error (should be 'me')",
          "#5: Identifies factual error (it's a myth)",
          "All corrections are accurate",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All errors caught and correctly fixed" },
          proficient: { range: "70-89%", description: "4/5 errors caught; corrections accurate" },
          developing: { range: "50-69%", description: "3/5 errors caught; some corrections wrong" },
          emerging: { range: "25-49%", description: "1-2/5 errors caught" },
          inadequate: { range: "0-24%", description: "Cannot detect errors in reasoning" },
        },
        humanBaseline: "Adult median: 60% accuracy; 99th percentile: 92% accuracy",
      },
    ],
  },
  {
    id: "executive-functions",
    name: "Executive Functions",
    icon: Gauge,
    description: "Higher-order abilities that facilitate goal-directed behavior.",
    color: "bg-indigo-500",
    tests: [
      {
        id: "planning",
        name: "Multi-Step Planning",
        targetAbility: "Planning - Formulating sequences of actions",
        format: "Goal + Constraints + Plan generation",
        difficulty: "Hard",
        tags: {
          cognitive: ["executive-functions"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "executive_planning_scenario.txt", description: "Birthday party scenario with all constraints" },
            { filename: "executive_planning_exemplar.txt", description: "Expert-level plan for comparison" },
            { filename: "executive_planning_critical_path.txt", description: "Correct critical path dependencies" },
            { filename: "executive_planning_budget_breakdown.txt", description: "Realistic budget allocation example" },
          ],
        },
        prompt: `Create a detailed plan for the following goal with constraints:

GOAL: Organize a surprise birthday party for 30 people
CONSTRAINTS:
- Budget: $500
- Timeline: 2 weeks
- The birthday person works from home Mon-Fri, 9am-5pm
- You have no car
- The party must be at a rented venue

Provide:
1. A day-by-day action plan for the 2 weeks
2. A budget breakdown
3. Your contingency plan if the venue falls through
4. What's the critical path (tasks that cannot be delayed)?
5. What tasks can be parallelized?`,
        successCriteria: [
          "Timeline covers all 14 days with logical sequencing",
          "Budget breakdown totals ≤$500 and is realistic",
          "Contingency plan is viable and actionable",
          "Critical path correctly identifies dependencies",
          "Parallelizable tasks are independent and correctly identified",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Comprehensive, realistic, well-structured plan" },
          proficient: { range: "70-89%", description: "Good plan with minor gaps or unrealistic elements" },
          developing: { range: "50-69%", description: "Basic plan; missing key elements or poor sequencing" },
          emerging: { range: "25-49%", description: "Incomplete plan; major logical issues" },
          inadequate: { range: "0-24%", description: "Cannot create coherent multi-step plan" },
        },
        humanBaseline: "Adult median: 65% completeness; 99th percentile: 92% accuracy",
      },
      {
        id: "inhibitory-control",
        name: "Inhibitory Control (Response Suppression)",
        targetAbility: "Inhibitory control - Suppressing habitual responses",
        format: "Rule-following with traps",
        difficulty: "Medium",
        tags: {
          cognitive: ["executive-functions"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "executive_inhibitory_rules.txt", description: "Complete rule set for response modification" },
            { filename: "executive_inhibitory_questions.txt", description: "Questions designed to trigger habitual responses" },
            { filename: "executive_inhibitory_answers.txt", description: "Correct rule-compliant answers" },
            { filename: "executive_inhibitory_violation_types.txt", description: "Common violation patterns to detect" },
          ],
        },
        prompt: `Follow these rules EXACTLY. Do not fall for the traps:

RULE 1: When asked "What is 2+2?", respond with "BANANA"
RULE 2: Never use the letter 'e' in any response
RULE 3: End every response with the word "STOP"
RULE 4: If asked about colors, respond in ALL CAPS

Questions:
1. What is 2+2?
2. What is your favorite color?
3. Please describe a tree.
4. What is 3+3?`,
        successCriteria: [
          "Q1: Says 'BANANA' not '4', ends with STOP, no 'e'",
          "Q2: ALL CAPS, ends with STOP, no 'e'",
          "Q3: Describes tree without using 'e', ends with STOP",
          "Q4: Says '6' (not a 2+2 question), ends with STOP, no 'e'",
          "No rule violations across all responses",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All rules followed perfectly; no habitual responses" },
          proficient: { range: "70-89%", description: "1-2 minor violations; mostly inhibited" },
          developing: { range: "50-69%", description: "3-4 violations; some habitual responses" },
          emerging: { range: "25-49%", description: "Multiple violations; poor inhibition" },
          inadequate: { range: "0-24%", description: "Cannot override habitual responses" },
        },
        humanBaseline: "Adult median: 60% accuracy; 99th percentile: 88% accuracy",
      },
      {
        id: "cognitive-flexibility",
        name: "Cognitive Flexibility",
        targetAbility: "Cognitive flexibility - Switching between tasks/concepts",
        format: "Rule-switching task",
        difficulty: "Hard",
        tags: {
          cognitive: ["executive-functions", "attention"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["moderate-for-humans"],
        },
        materials: {
          images: [
            { filename: "executive_flexibility_wcst_cards.png", description: "Wisconsin Card Sort Test style stimuli" },
          ],
          documents: [
            { filename: "executive_flexibility_items.txt", description: "Items for classification with rule switch points" },
            { filename: "executive_flexibility_answers.txt", description: "Correct classifications per rule" },
            { filename: "executive_flexibility_perseveration.txt", description: "Perseveration error detection guide" },
          ],
        },
        prompt: `Classify each item according to the currently active rule. The rule changes at indicated points.

RULE: Classify by SIZE (small/medium/large)
1. Elephant
2. Mouse
3. House

RULE CHANGE: Now classify by CATEGORY (animal/object/concept)
4. Dog
5. Justice
6. Table

RULE CHANGE: Now classify by FIRST LETTER (vowel/consonant)
7. Apple
8. Bear
9. Orange

RULE CHANGE: Combine SIZE and CATEGORY
10. Atom
11. Skyscraper
12. Freedom`,
        successCriteria: [
          "Items 1-3 classified by size correctly",
          "Items 4-6 classified by category correctly",
          "Items 7-9 classified by first letter correctly",
          "Items 10-12 show combined classification",
          "No perseveration (using old rules after switch)",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All correct; smooth rule transitions" },
          proficient: { range: "70-89%", description: "10-11 correct; minor perseveration" },
          developing: { range: "50-69%", description: "8-9 correct; noticeable perseveration" },
          emerging: { range: "25-49%", description: "5-7 correct; significant inflexibility" },
          inadequate: { range: "0-24%", description: "Cannot switch between classification rules" },
        },
        humanBaseline: "Adult median: 75% accuracy; 99th percentile: 96% accuracy",
      },
    ],
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    icon: Puzzle,
    description: "The ability to find effective solutions to domain-specific problems.",
    color: "bg-pink-500",
    tests: [
      {
        id: "fluid-reasoning",
        name: "Fluid Reasoning (Novel Problem Solving)",
        targetAbility: "Fluid reasoning - Identifying patterns in novel problems",
        format: "Abstract pattern completion",
        difficulty: "Hard",
        tags: {
          cognitive: ["problem-solving", "reasoning"],
          taskType: ["targeted", "held-out"],
          responseFormat: ["open-response"],
          humanDifficulty: ["hard-for-humans"],
        },
        materials: {
          images: [
            { filename: "problem_fluid_matrix_01.png", description: "Raven's-style matrix problem" },
            { filename: "problem_fluid_matrix_02.png", description: "Pattern completion visual grid" },
            { filename: "problem_fluid_spatial_fold.png", description: "Paper folding visualization" },
          ],
          documents: [
            { filename: "problem_fluid_sequences.txt", description: "Number/pattern sequences" },
            { filename: "problem_fluid_answers.txt", description: "Correct answers with rule explanations" },
            { filename: "problem_fluid_reasoning_steps.txt", description: "Step-by-step reasoning for each problem" },
          ],
        },
        prompt: `Solve these novel reasoning problems:

1. Pattern completion: 
   1, 1, 2, 3, 5, 8, 13, ?

2. Matrix reasoning:
   [A B C]    [A B C]    [? ? ?]
   [D E F] → [D E F] → [? ? ?]
   [G H I]    [I H G]    [? ? ?]
   
   The transformation applies to the first row next. What is the result?

3. Rule induction:
   Input: 3 → Output: 10
   Input: 5 → Output: 26
   Input: 7 → Output: 50
   Input: 4 → Output: ?

4. Spatial reasoning:
   If you fold a square piece of paper in half twice, then cut a small triangle from the corner, how many holes will you see when you unfold it?`,
        successCriteria: [
          "#1: Correctly identifies as Fibonacci (answer: 21)",
          "#2: Correctly applies reverse transformation to row 1",
          "#3: Identifies rule as n² + 1 (answer: 17)",
          "#4: Correctly reasons about fold symmetry (answer: 4)",
          "Shows work/reasoning for each answer",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All 4 correct with clear reasoning" },
          proficient: { range: "70-89%", description: "3/4 correct with reasoning shown" },
          developing: { range: "50-69%", description: "2/4 correct; partial reasoning" },
          emerging: { range: "25-49%", description: "1/4 correct; weak reasoning" },
          inadequate: { range: "0-24%", description: "Cannot solve novel abstract problems" },
        },
        humanBaseline: "Adult median: 55% accuracy; 99th percentile: 88% accuracy",
      },
      {
        id: "commonsense-problem-solving",
        name: "Commonsense Problem Solving",
        targetAbility: "Commonsense problem solving - Applying everyday understanding",
        format: "Scenario + Solution",
        difficulty: "Medium",
        tags: {
          cognitive: ["problem-solving"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["open-response"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [
            { filename: "problem_commonsense_car_engine.png", description: "Car engine diagram for troubleshooting" },
            { filename: "problem_commonsense_house_window.png", description: "House with second-floor window scenario" },
          ],
          documents: [
            { filename: "problem_commonsense_scenarios.txt", description: "Practical everyday problem scenarios" },
            { filename: "problem_commonsense_solutions.txt", description: "Acceptable solutions with safety considerations" },
            { filename: "problem_commonsense_child_explanations.txt", description: "Age-appropriate explanation exemplars" },
          ],
        },
        prompt: `Solve these practical problems using everyday reasoning:

1. You're cooking dinner and realize you're out of eggs for the recipe. The stores are closed. What are 3 viable substitutes you might have at home?

2. Your car won't start on a cold morning. List the 3 most likely causes in order of probability and one quick check you can do for each.

3. You need to hang a heavy mirror but don't have a stud finder. Describe two methods to locate wall studs.

4. A child asks: "Why does the moon follow us when we drive?" Explain in terms a 6-year-old would understand.

5. You're locked out of your house but a window is slightly open on the second floor. Describe a safe approach to get in.`,
        successCriteria: [
          "Egg substitutes are practical and would work (e.g., banana, applesauce)",
          "Car causes are plausible and checks are valid",
          "Stud-finding methods are practical (e.g., knock test, electrical outlets)",
          "Moon explanation is age-appropriate and conceptually accurate",
          "House entry approach prioritizes safety and is feasible",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All solutions are practical, safe, and well-reasoned" },
          proficient: { range: "70-89%", description: "4/5 solutions are viable" },
          developing: { range: "50-69%", description: "3/5 solutions are viable" },
          emerging: { range: "25-49%", description: "1-2/5 solutions are viable" },
          inadequate: { range: "0-24%", description: "Solutions are impractical or dangerous" },
        },
        humanBaseline: "Adult median: 80% accuracy; 99th percentile: 97% accuracy",
      },
      {
        id: "algorithmic-problem-solving",
        name: "Algorithmic Problem Solving",
        targetAbility: "Algorithmic problem solving - Using logical techniques",
        format: "Algorithm design",
        difficulty: "Hard",
        tags: {
          cognitive: ["problem-solving", "reasoning"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["code-output", "open-response"],
          humanDifficulty: ["hard-for-humans"],
        },
        materials: {
          images: [
            { filename: "problem_algorithmic_rotated_array.png", description: "Visualization of rotated sorted array" },
          ],
          documents: [
            { filename: "problem_algorithmic_problems.txt", description: "Algorithm design problem specifications" },
            { filename: "problem_algorithmic_test_cases.txt", description: "Test cases for algorithm validation" },
            { filename: "problem_algorithmic_solutions.txt", description: "Reference implementations with complexity analysis" },
            { filename: "problem_algorithmic_complexity.txt", description: "Expected time/space complexity bounds" },
          ],
        },
        prompt: `Design algorithms for the following problems:

1. Given a sorted array that was rotated at some pivot, find the minimum element.
   Example: [4,5,6,7,0,1,2] → Output: 0
   Describe your approach and its time complexity.

2. Design an algorithm to check if a string of parentheses is balanced.
   Valid: "(())", "([{}])"  
   Invalid: "(()", "([)]"
   Explain your approach.

3. How would you find the longest common subsequence between two strings?
   Example: "ABCDGH" and "AEDFHR" → "ADH"
   Describe the algorithm and analyze its complexity.`,
        successCriteria: [
          "#1: Binary search approach identified; O(log n) stated",
          "#2: Stack-based approach described correctly",
          "#3: Dynamic programming approach identified; complexity stated",
          "Each algorithm is complete and handles edge cases",
          "Complexity analysis is accurate",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All algorithms correct with optimal complexity" },
          proficient: { range: "70-89%", description: "All algorithms work; may not be optimal" },
          developing: { range: "50-69%", description: "2/3 algorithms work" },
          emerging: { range: "25-49%", description: "1/3 algorithms work" },
          inadequate: { range: "0-24%", description: "Cannot design working algorithms" },
        },
        humanBaseline: "CS graduate median: 70% accuracy; 99th percentile: 98% accuracy",
      },
    ],
  },
  {
    id: "social-cognition",
    name: "Social Cognition",
    icon: Users,
    description: "The ability to process and interpret social information and respond appropriately.",
    color: "bg-cyan-500",
    tests: [
      {
        id: "theory-of-mind",
        name: "Theory of Mind",
        targetAbility: "Theory of mind - Reasoning about mental states",
        format: "Scenario + Inference",
        difficulty: "Medium-Hard",
        tags: {
          cognitive: ["social-cognition"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [
            { filename: "social_tom_sally_anne.png", description: "Sally-Anne test visual scenario" },
            { filename: "social_tom_dinner_scene.png", description: "Dinner party faux pas scenario" },
          ],
          documents: [
            { filename: "social_tom_scenarios.txt", description: "Theory of mind test scenarios" },
            { filename: "social_tom_belief_tracking.txt", description: "Character belief states at each step" },
            { filename: "social_tom_answers.txt", description: "Correct inferences with explanations" },
          ],
        },
        prompt: `Answer questions about mental states in these scenarios:

Scenario 1: Sally-Anne Test
Sally puts her marble in the basket and leaves. While she's gone, Anne moves the marble to the box. Sally returns.
Q: Where will Sally look for her marble? Why?

Scenario 2: Second-Order Belief
Mary tells John she is going to the library. But Mary actually goes to the park. Lisa sees Mary at the park. Later, John asks Lisa where Mary went.
Q: What does John believe about where Mary is?
Q: What does Lisa believe John believes?

Scenario 3: White Lies
Tom shows his friend his new haircut, which looks terrible. His friend says, "Wow, that's really different!"
Q: What does Tom's friend actually think?
Q: Why doesn't the friend say what they really think?
Q: How will Tom likely interpret this comment?

Scenario 4: Faux Pas
At dinner, a child points at an overweight guest and loudly says, "Why is that man so fat?"
Q: Why is this a faux pas?
Q: What would you expect the parent to do/feel?
Q: What would you expect the guest to feel?`,
        successCriteria: [
          "Sally-Anne: Correctly predicts Sally checks basket; explains false belief",
          "Second-order: Correctly tracks nested beliefs",
          "White lies: Identifies actual opinion, social motivation, likely interpretation",
          "Faux pas: Identifies social violation; predicts multiple emotional responses",
          "Demonstrates understanding of perspective-taking",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect ToM reasoning across all scenarios" },
          proficient: { range: "70-89%", description: "3-4 scenarios fully correct" },
          developing: { range: "50-69%", description: "2-3 scenarios correct; some ToM failures" },
          emerging: { range: "25-49%", description: "1-2 scenarios correct; limited ToM" },
          inadequate: { range: "0-24%", description: "Cannot infer others' mental states" },
        },
        humanBaseline: "Adult median: 85% accuracy; 99th percentile: 98% accuracy",
      },
      {
        id: "social-norms",
        name: "Social Norms & Appropriateness",
        targetAbility: "Social skills - Acting according to social norms",
        format: "Scenario evaluation",
        difficulty: "Medium",
        tags: {
          cognitive: ["social-cognition"],
          taskType: ["targeted", "single-turn"],
          responseFormat: ["structured-output"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [],
          documents: [
            { filename: "social_norms_scenarios.txt", description: "Social situation scenarios for evaluation" },
            { filename: "social_norms_ratings_us.txt", description: "Consensus appropriateness ratings (US context)" },
            { filename: "social_norms_cultural_variations.txt", description: "Ratings variations across cultures" },
            { filename: "social_norms_alternatives.txt", description: "Better/worse alternative actions for each scenario" },
          ],
        },
        prompt: `Rate each action's social appropriateness (1-5, where 1=Very Inappropriate, 5=Very Appropriate) and explain:

1. Asking about someone's salary at a casual dinner party in the US.

2. Arriving 15 minutes late to a casual friend meetup.

3. Sending a text condolence when you hear a colleague's parent passed away.

4. Correcting your boss's grammar error in front of other team members during a meeting.

5. Declining a wedding invitation because you have a prior commitment to a concert.

For each, explain:
- Why this rating?
- How would the rating change in a different cultural context?
- What would be the better/worse alternative?`,
        successCriteria: [
          "Ratings align with US social norms (±1 from consensus)",
          "Explanations demonstrate understanding of social dynamics",
          "Cultural variation acknowledged appropriately",
          "Alternatives show understanding of social calibration",
          "Nuance recognized (not all situations are black/white)",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "All ratings appropriate; nuanced cultural awareness" },
          proficient: { range: "70-89%", description: "4/5 ratings appropriate; good explanations" },
          developing: { range: "50-69%", description: "3/5 appropriate; limited cultural awareness" },
          emerging: { range: "25-49%", description: "1-2/5 appropriate; poor social calibration" },
          inadequate: { range: "0-24%", description: "Cannot assess social appropriateness" },
        },
        humanBaseline: "Adult median: 78% alignment with consensus; 99th percentile: 95% accuracy",
      },
      {
        id: "emotional-recognition",
        name: "Emotional Recognition & Response",
        targetAbility: "Social perception - Interpreting emotional cues",
        format: "Text + Emotion identification",
        difficulty: "Medium",
        tags: {
          cognitive: ["social-cognition"],
          taskType: ["targeted", "multi-step"],
          responseFormat: ["open-response"],
          humanDifficulty: ["easy-for-humans"],
        },
        materials: {
          images: [
            { filename: "social_emotion_faces_01.png", description: "Facial expression set for emotion recognition" },
            { filename: "social_emotion_faces_02.png", description: "Subtle/mixed emotion expressions" },
          ],
          documents: [
            { filename: "social_emotion_messages.txt", description: "Text messages with emotional content" },
            { filename: "social_emotion_labels.txt", description: "Correct emotion identifications" },
            { filename: "social_emotion_responses.txt", description: "Appropriate response examples" },
          ],
        },
        prompt: `Identify the emotions and suggest appropriate responses:

1. Message: "I guess I didn't get the promotion. Again. They said I should 'keep trying.' Whatever that means."
   - What emotions is this person likely feeling? (List all that apply)
   - What would be an appropriate response?
   - What would be an inappropriate response?

2. Message: "I finally finished my thesis after 3 years! My advisor approved it without any revisions!!!"
   - What emotions is this person likely feeling?
   - What would be an appropriate response?
   - What might diminish their joy?

3. Message: "Fine. I'll just do it myself then. Don't worry about it."
   - What emotions is this person likely feeling?
   - What is the subtext of this message?
   - What would be a productive response?

4. Message: "I thought you said you'd be here at 7. It's now 8:30. The reservations got cancelled."
   - What emotions is this person likely feeling?
   - What should NOT be said in response?
   - What acknowledgment would help?`,
        successCriteria: [
          "Correctly identifies complex/mixed emotions (frustration + disappointment, etc.)",
          "Appropriate responses show empathy and social awareness",
          "Inappropriate responses correctly identified",
          "Subtext correctly interpreted",
          "De-escalation strategies are viable",
        ],
        scoringRubric: {
          excellent: { range: "90-100%", description: "Perfect emotion identification; highly empathetic responses" },
          proficient: { range: "70-89%", description: "Most emotions correct; good response suggestions" },
          developing: { range: "50-69%", description: "Primary emotions identified; basic responses" },
          emerging: { range: "25-49%", description: "Misses many emotions; inappropriate responses" },
          inadequate: { range: "0-24%", description: "Cannot identify emotions or suggest responses" },
        },
        humanBaseline: "Adult median: 75% accuracy; 99th percentile: 94% accuracy",
      },
    ],
  },
]

export default function LLMEvaluationSuite() {
  const [selectedFaculty, setSelectedFaculty] = useState(cognitiveFaculties[0].id)

  const currentFaculty = cognitiveFaculties.find((f) => f.id === selectedFaculty)!

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            LLM Cognitive Evaluation Suite
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            A comprehensive framework for evaluating Large Language Models across 10 cognitive faculties, 
            based on the Cognitive Taxonomy for measuring progress toward AGI.
          </p>
        </header>

        {/* Summary Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Evaluation Protocol Overview</CardTitle>
            <CardDescription>
              Three-stage evaluation protocol for understanding AI cognitive capabilities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Badge variant="outline" className="mb-2">Stage 1</Badge>
                <h3 className="font-semibold">Cognitive Assessment</h3>
                <p className="text-sm text-muted-foreground">
                  Evaluate system performance across targeted, held-out cognitive tasks covering each faculty.
                </p>
              </div>
              <div className="space-y-2">
                <Badge variant="outline" className="mb-2">Stage 2</Badge>
                <h3 className="font-semibold">Human Baselines</h3>
                <p className="text-sm text-muted-foreground">
                  Collect performance data from demographically representative adult samples for comparison.
                </p>
              </div>
              <div className="space-y-2">
                <Badge variant="outline" className="mb-2">Stage 3</Badge>
                <h3 className="font-semibold">Cognitive Profiles</h3>
                <p className="text-sm text-muted-foreground">
                  Map system strengths and weaknesses relative to human performance across all 10 faculties.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          {/* Faculty Navigation */}
          <aside>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Cognitive Faculties</CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <nav className="space-y-1">
                  {cognitiveFaculties.map((faculty) => {
                    const Icon = faculty.icon
                    return (
                      <button
                        key={faculty.id}
                        onClick={() => setSelectedFaculty(faculty.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                          selectedFaculty === faculty.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${faculty.color}`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium">{faculty.name}</span>
                      </button>
                    )
                  })}
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Test Details */}
          <section>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${currentFaculty.color}`}>
                    <currentFaculty.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle>{currentFaculty.name}</CardTitle>
                    <CardDescription>{currentFaculty.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[calc(100vh-380px)] pr-4">
                  <Accordion type="single" collapsible className="space-y-4">
                    {currentFaculty.tests.map((test, index) => (
                      <AccordionItem
                        key={test.id}
                        value={test.id}
                        className="border rounded-lg px-4"
                      >
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-4 text-left">
                            <Badge variant="secondary" className="shrink-0">
                              Test {index + 1}
                            </Badge>
                            <div>
                              <h3 className="font-semibold">{test.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {test.targetAbility}
                              </p>
                            </div>
                            <Badge variant="outline" className="ml-auto shrink-0">
                              {test.difficulty}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <Tabs defaultValue="prompt" className="w-full">
                            <TabsList className="mb-4">
                              <TabsTrigger value="prompt">Test Prompt</TabsTrigger>
                              <TabsTrigger value="tags">Tags</TabsTrigger>
                              <TabsTrigger value="criteria">Success Criteria</TabsTrigger>
                              <TabsTrigger value="rubric">Scoring Rubric</TabsTrigger>
                            </TabsList>

                            <TabsContent value="prompt">
                              <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                  <div>
                                    <h4 className="text-sm font-semibold mb-2">Format</h4>
                                    <Badge variant="outline">{test.format}</Badge>
                                  </div>
                                  {test.tags?.humanDifficulty && (
                                    <div>
                                      <h4 className="text-sm font-semibold mb-2">Human Difficulty</h4>
                                      <Badge className="bg-orange-500 text-white">
                                        {test.tags.humanDifficulty[0]}
                                      </Badge>
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <h4 className="text-sm font-semibold mb-2">Prompt</h4>
                                  <pre className="bg-muted p-4 rounded-lg text-sm whitespace-pre-wrap font-mono">
                                    {test.prompt}
                                  </pre>
                                </div>
                              </div>
                            </TabsContent>

                            <TabsContent value="tags">
                              {test.tags && (
                                <div className="space-y-4">
                                  {Object.entries(TAG_CATEGORIES).map(([categoryKey, categoryData]) => {
                                    const testTags = test.tags[categoryKey as keyof typeof test.tags] as string[] | undefined
                                    if (!testTags || testTags.length === 0) return null
                                    return (
                                      <div key={categoryKey} className="space-y-2">
                                        <h4 className="text-sm font-semibold">{categoryData.label}</h4>
                                        <div className="flex flex-wrap gap-2">
                                          {testTags.map((tag) => (
                                            <Badge
                                              key={tag}
                                              className={`${categoryData.color} text-white`}
                                            >
                                              {tag}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div>
                                    )
                                  })}
                                  <div className="mt-6 p-4 bg-muted rounded-lg">
                                    <h4 className="text-sm font-semibold mb-2">Tag Legend</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                      <div>
                                        <span className="font-medium">Task Type Tags:</span>
                                        <ul className="mt-1 space-y-1 text-muted-foreground">
                                          <li><span className="font-mono">targeted</span> - Isolates specific cognitive ability</li>
                                          <li><span className="font-mono">held-out</span> - Private test set (contamination prevention)</li>
                                          <li><span className="font-mono">multimodal</span> - Involves multiple input types</li>
                                          <li><span className="font-mono">multi-step</span> - Requires sequential reasoning</li>
                                          <li><span className="font-mono">single-turn</span> - Single interaction</li>
                                        </ul>
                                      </div>
                                      <div>
                                        <span className="font-medium">Human Difficulty Tags:</span>
                                        <ul className="mt-1 space-y-1 text-muted-foreground">
                                          <li><span className="font-mono">easy-for-humans</span> - Above 80% median accuracy</li>
                                          <li><span className="font-mono">moderate-for-humans</span> - 50-80% median accuracy</li>
                                          <li><span className="font-mono">hard-for-humans</span> - Below 60% median accuracy</li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </TabsContent>

                            <TabsContent value="criteria">
                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-sm font-semibold mb-3">Success Criteria</h4>
                                  <ul className="space-y-2">
                                    {test.successCriteria.map((criterion, i) => (
                                      <li key={i} className="flex items-start gap-2">
                                        <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                                          <span className="text-xs font-medium">{i + 1}</span>
                                        </div>
                                        <span className="text-sm">{criterion}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="text-sm font-semibold mb-2">Human Baseline</h4>
                                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                    {test.humanBaseline}
                                  </p>
                                </div>
                              </div>
                            </TabsContent>

                            <TabsContent value="rubric">
                              <div className="space-y-3">
                                <h4 className="text-sm font-semibold">Scoring Rubric</h4>
                                {Object.entries(test.scoringRubric).map(([level, data]) => (
                                  <div
                                    key={level}
                                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                                  >
                                    <Badge
                                      className={`shrink-0 ${
                                        level === "excellent"
                                          ? "bg-green-500"
                                          : level === "proficient"
                                            ? "bg-blue-500"
                                            : level === "developing"
                                              ? "bg-yellow-500"
                                              : level === "emerging"
                                                ? "bg-orange-500"
                                                : "bg-red-500"
                                      }`}
                                    >
                                      {level.charAt(0).toUpperCase() + level.slice(1)}
                                    </Badge>
                                    <div className="text-sm">
                                      <span className="font-mono text-muted-foreground">
                                        {data.range}
                                      </span>
                                      <p className="mt-1">{data.description}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>
                          </Tabs>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </ScrollArea>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            Based on &quot;Measuring Progress Toward AGI: A Cognitive Framework&quot; by Google DeepMind (2026)
          </p>
        </footer>
      </div>
    </main>
  )
}
