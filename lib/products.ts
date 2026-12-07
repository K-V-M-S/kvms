/* ============================================================================
 * PRODUCT REGISTRY: single source of truth for the product showcase.
 *
 * HOW TO ADD A REAL PRODUCT
 *   1. Copy one entry below and edit every field marked EDIT.
 *   2. Drop screenshots in /public/products/<slug>/ and list them in `shots`.
 *      Anything listed there is rendered inside the device frame on the
 *      product page. Leave `shots` empty to fall back to the abstract visual.
 *   3. Nothing else needs to change. The home showcase, the index page and
 *      /products/<slug> all read from this file.
 *
 * NOTE: every entry currently carries `placeholder: true`. The copy below
 * describes empty slots on purpose. No capability, metric or claim has been
 * invented. Replace the text, then set `placeholder: false`.
 * ========================================================================== */

export type Product = {
  slug: string;
  /** EDIT: product name as it should appear everywhere. */
  name: string;
  /** EDIT: one line under the name. */
  tagline: string;
  /** EDIT: two or three sentences for the showcase block. */
  summary: string;
  /** EDIT: the real-world problem this product addresses. */
  problem: { heading: string; body: string };
  /** Abstract visual used until real screenshots exist. */
  visual: "orbit" | "stream" | "lattice";
  /** EDIT: key capabilities. Describe what it does, plainly. */
  capabilities: { title: string; body: string }[];
  /** EDIT: who it is for and what they get. */
  useCases: { who: string; what: string }[];
  /** EDIT: ordered steps in how the product works. */
  flow: string[];
  /** Screenshots: paths under /public. Empty = abstract visual only. */
  shots: { src: string; alt: string }[];
  placeholder: boolean;
};

export const products: Product[] = [
  {
    slug: "product-one",
    name: "Product One",
    tagline: "Working title. Replace with the real product name.",
    summary:
      "This block is reserved for the first KVMSLabs product. Replace this text with a plain description of what the product does and who it serves. The layout, animation and device frame around it are already built.",
    problem: {
      heading: "The problem it solves",
      body: "Describe the real-world problem here: who runs into it, what it costs them today, and why existing approaches fall short.",
    },
    visual: "orbit",
    capabilities: [
      { title: "Capability one", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability two", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability three", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability four", body: "Replace with a real capability and a sentence on what it lets someone do." },
    ],
    useCases: [
      { who: "Individuals", what: "Describe the outcome for this audience." },
      { who: "Organisations", what: "Describe the outcome for this audience." },
      { who: "Educators", what: "Describe the outcome for this audience." },
    ],
    flow: ["Step one", "Step two", "Step three", "Step four"],
    shots: [],
    placeholder: true,
  },
  {
    slug: "product-two",
    name: "Product Two",
    tagline: "Working title. Replace with the real product name.",
    summary:
      "Reserved for the second KVMSLabs product. Each product gets its own accent colour, its own motion and its own page, so two products never read as the same template.",
    problem: {
      heading: "The problem it solves",
      body: "Describe the real-world problem here: who runs into it, what it costs them today, and why existing approaches fall short.",
    },
    visual: "stream",
    capabilities: [
      { title: "Capability one", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability two", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability three", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability four", body: "Replace with a real capability and a sentence on what it lets someone do." },
    ],
    useCases: [
      { who: "Educators", what: "Describe the outcome for this audience." },
      { who: "Developers", what: "Describe the outcome for this audience." },
      { who: "Communities", what: "Describe the outcome for this audience." },
    ],
    flow: ["Step one", "Step two", "Step three", "Step four"],
    shots: [],
    placeholder: true,
  },
  {
    slug: "product-three",
    name: "Product Three",
    tagline: "Working title. Replace with the real product name.",
    summary:
      "Reserved for the third KVMSLabs product. Add as many entries as you need: the showcase alternates layout automatically and the grid reflows.",
    problem: {
      heading: "The problem it solves",
      body: "Describe the real-world problem here: who runs into it, what it costs them today, and why existing approaches fall short.",
    },
    visual: "lattice",
    capabilities: [
      { title: "Capability one", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability two", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability three", body: "Replace with a real capability and a sentence on what it lets someone do." },
      { title: "Capability four", body: "Replace with a real capability and a sentence on what it lets someone do." },
    ],
    useCases: [
      { who: "Organisations", what: "Describe the outcome for this audience." },
      { who: "Developers", what: "Describe the outcome for this audience." },
      { who: "Communities", what: "Describe the outcome for this audience." },
    ],
    flow: ["Step one", "Step two", "Step three", "Step four"],
    shots: [],
    placeholder: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* Products used to carry an accent each, so the products page showed three
   hues at once and no product page agreed with the one before it. There is one
   accent, and `soft` is the step to use as text or an icon on ink. */
export const accent = "#1c7cf0";
export const accentSoft = "#5aa3ff";
