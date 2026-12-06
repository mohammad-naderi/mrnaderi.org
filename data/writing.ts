export type WritingEntry = {
  id: string;
  area: string;
  title: string;
  text: string;
  href?: string;
  translationHref?: string;
};

export const writings: WritingEntry[] = [
  {
    id: "prometheus-and-the-whispers-of-being",
    area: "Being · Impasse · Theory of Discipline",
    title: "Prometheus and the Whispers of Being",
    text: "Through the figure of Prometheus, this essay explores how disciplinary thought remains entangled with being, confronts the impasse of established representation, and pursues new consistency through composition.",
    href: "https://mrnaderi.substack.com/p/prometheus-and-the-whispers-of-being",
    translationHref: "/philosophy/persian/prometheus",
  },
  {
    id: "absolute-and-possibility-of-truth",
    area: "Truth · Absolute · Theory of Discipline",
    title: "The Absolute and the Possibility of Truth",
    text: "On the ontological possibility of intelligibility beyond established representation, and how maximality, mathematical reflection, and disciplinary composition make the pursuit of truth thinkable.",
    href: "https://mrnaderi.substack.com/p/the-absolute-and-the-possibility",
  },
  {
    id: "when-physics-got-more-than-it-bargained-for",
    area: "Physics · Truth · Theory of Discipline",
    title: "When Physics Got More Than It Bargained For: The Blackbody Problem and Disciplinary Truth",
    text: "Using Planck’s blackbody problem, this essay follows presentation, capture, non-closure, excess, registration, composition, truth, and representation to ask how a discipline can produce consequences that exceed the problem it set out to solve.",
    href: "https://mrnaderi.substack.com/p/when-physics-got-more-than-it-bargained",
  },
  {
    id: "being-and-truth-after-event",
    area: "Badiou · Event · Theory of Discipline",
    title: "Being and Truth, After Event",
    text: "A reflection on what Event does in Being and Event, what its formal schema leaves unexplained, and why the Theory of Discipline can retain rupture without requiring Event.",
    href: "https://mrnaderi.substack.com/p/being-and-truth-after-event",
  },
  {
    id: "what-is-a-truth",
    area: "Truth · Theory of Discipline",
    title: "What Is a Truth?",
    text: "Working backward from Greek tragedy, this essay asks what a truth is in its being and distinguishes truth from consistency, disciplinary state, consequence, and novelty.",
    href: "https://mrnaderi.substack.com/p/what-is-a-truth",
  },
  {
    id: "rimbaud",
    area: "Poetry · Discipline",
    title: "The Subject Called “Rimbaud”",
    text: "Rimbaud names at least three distinct things: an event in poetry, a poet, and a new consistency in poetic art. Distinguishing them makes it possible to see why the biographical individual is not identical with the subject of the discipline.",
    href: "https://mrnaderi.substack.com/p/the-subject-called-rimbaud",
  },
];
