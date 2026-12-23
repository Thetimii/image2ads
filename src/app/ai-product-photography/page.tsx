import Link from "next/link";
import { Comparison } from "@/components/BeforeAfterGallery";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Icon } from "@/components/studio/StudioIcons";
import { StudioExperience } from "@/components/studio/StudioMotion";
import { pageMetadata } from "@/lib/seo";
import { CREDIT_PACKS, STRIPE_PLANS } from "@/lib/stripe-plans";
import "../tool-page.css";

export const metadata = pageMetadata({
  path: "/ai-product-photography",
  title: "AI Product Photography From One Photo | Image2Ad",
  description:
    "Turn one phone photo into product shots for your store and your ads. Upload it, describe the scene, download the result. 3 free images, no card.",
  image: {
    url: "/blog/mug-before-after.jpg",
    width: 1200,
    height: 840,
    alt: "Product photo of a red mug next to an AI image of a man drinking from it by the sea",
  },
});

const EXAMPLES = [
  {
    item: {
      id: "mug",
      name: "A mug by the sea",
      type: "Lifestyle",
      before: "/before1.jpg",
      after: "/after1.jpg",
      detail: "The mug itself was never at the beach.",
      number: "01",
      color: "#efdbc8",
    },
    prompt:
      "A man drinks from this mug on the balcony of a beach house. Warm morning light, the sea in the background.",
  },
  {
    item: {
      id: "tote",
      name: "A tote bag in London",
      type: "Lifestyle",
      before: "/before2.jpg",
      after: "/after2.jpg",
      detail: "From a hook on the wall to a city street.",
      number: "02",
      color: "#d5deeb",
    },
    prompt:
      "A woman in a beige coat carries this bag over her shoulder in London. Overcast day, people blurred behind her.",
  },
];

const SHOTS = [
  {
    name: "White background",
    use: "For the main picture of a listing",
    prompt:
      "This product on a pure white background. Soft, even light and a small natural shadow under it.",
  },
  {
    name: "On a table",
    use: "For home, beauty and food products",
    prompt:
      "This product on a light oak table next to a window. Morning light from the left, a blurred kitchen behind it.",
  },
  {
    name: "In someone’s hands",
    use: "To show how big it is",
    prompt:
      "A person holds this product with both hands. Close crop, face out of frame, plain sweater, daylight.",
  },
  {
    name: "From above",
    use: "For sets, stationery and accessories",
    prompt:
      "This product photographed from directly above on beige linen, with two matching objects next to it.",
  },
  {
    name: "Close-up",
    use: "For material and finish",
    prompt:
      "Close-up of the surface of this product. Light from the side that shows the texture, background out of focus.",
  },
  {
    name: "Strong color",
    use: "For ads that have to stand out in a feed",
    prompt:
      "This product on a solid yellow background. Hard light and a crisp shadow, like in a magazine ad.",
  },
  {
    name: "Holiday",
    use: "For seasonal campaigns",
    prompt:
      "This product on a red wool blanket with pine branches and warm fairy lights out of focus. No text.",
  },
  {
    name: "Space for text",
    use: "For banners and Stories",
    prompt:
      "This product on the right third of the picture. The left side is a plain, light background without objects.",
  },
];

const money = (amount: number) => `$${amount.toFixed(2)}`;
const plans = Object.values(STRIPE_PLANS);
const pack = CREDIT_PACKS.pack_100;

const FAQ = [
  {
    q: "Can I use the images in my store and in ads?",
    a: "Yes, commercial use is included in every paid plan. Marketplaces have their own rules for product pictures. Many ask for a white background in the main image, so check that first.",
  },
  {
    q: "Is a phone photo good enough?",
    a: "Yes, if it’s sharp. Take it in daylight, show the whole product and make sure the label is readable. JPG and PNG files of up to 10 MB work.",
  },
  {
    q: "How long does an image take?",
    a: "About a minute with the standard model. The Pro model takes three to five minutes, shows finer details and goes up to 4K.",
  },
  {
    q: "Which formats can I choose?",
    a: "Square, 9:16 for Stories, Reels and TikTok, and 16:9 for websites and banners. You choose before you create the image.",
  },
  {
    q: "What do I get for free?",
    a: "Three images, without entering a card. They carry a small watermark. If you choose a plan or a credit pack later, the images you already made are unlocked too.",
  },
];

export default function AiProductPhotographyPage() {
  return (
    <StudioExperience>
      <a className="studio-skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="tool-page">
        <section className="studio-container tool-hero">
          <div>
            <h1>AI product photography from one photo</h1>
            <p className="tool-lead">
              Upload a picture you already have, even one from your phone. Describe the scene, and
              your product is in it about a minute later.
            </p>
            <div className="tool-actions">
              <Link href="/signup" className="studio-button">
                Upload your product photo
                <span className="studio-button-icon">
                  <Icon name="diagonal" width="17" height="17" />
                </span>
              </Link>
              <span>3 free images, no card</span>
            </div>
          </div>
          <div className="tool-examples">
            {EXAMPLES.map(({ item, prompt }) => (
              <div key={item.id}>
                <Comparison item={item} />
                <p className="tool-prompt">
                  <strong>Try a prompt like this</strong>
                  {prompt}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="studio-container tool-section" id="shots">
          <h2>Eight product shots to try</h2>
          <p className="tool-lead">
            Copy a text, paste it below your photo and change the details. The more exactly you
            describe the light and the background, the closer the result gets.
          </p>
          <ul className="tool-shots">
            {SHOTS.map((shot) => (
              <li key={shot.name}>
                <h3>{shot.name}</h3>
                <p>{shot.use}</p>
                <blockquote>{shot.prompt}</blockquote>
              </li>
            ))}
          </ul>
        </section>

        <section className="tool-dark">
          <div className="studio-container tool-section">
            <h2>How it works</h2>
            <ol className="tool-steps">
              <li>
                <h3>Upload</h3>
                <p>
                  One photo of your product as JPG or PNG. Not happy with yours?{" "}
                  <Link href="/blog/product-photography-at-home">
                    Here’s how to take a better one at home
                  </Link>
                  .
                </p>
              </li>
              <li>
                <h3>Describe</h3>
                <p>
                  Write where the product should be, what the light is like and what’s around it. Then
                  choose square, 9:16 or 16:9.
                </p>
              </li>
              <li>
                <h3>Download</h3>
                <p>
                  Take the image into your store or your ad. If something is off, change a word and
                  create another version.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="studio-container tool-section tool-split">
          <div>
            <h2>Check these before you publish</h2>
            <p className="tool-lead">
              AI builds a new picture around your product. Most of it will be right, but compare it
              with the real thing. <Link href="/blog/ai-for-product-photography">
                More about what AI can and can’t do
              </Link>
              .
            </p>
          </div>
          <dl className="tool-checks">
            <div>
              <dt>Small print</dt>
              <dd>Large logos usually stay. Tiny letters on a label can turn into nonsense.</dd>
            </div>
            <div>
              <dt>Color</dt>
              <dd>Warm light changes how a color looks. Hold the product next to your screen.</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>A mug can end up too big in someone’s hand. Write the size in your prompt.</dd>
            </div>
            <div>
              <dt>Fit</dt>
              <dd>
                AI doesn’t know how a fabric falls. Show real photos next to it if you sell clothes.
              </dd>
            </div>
          </dl>
        </section>

        <section className="studio-container tool-section tool-split">
          <div>
            <h2>What one image costs</h2>
            <p className="tool-lead">
              A standard image uses one credit. The Pro model uses six. Yearly plans cost less per
              image; you find them in our <Link href="/#pricing">price list</Link>.
            </p>
          </div>
          <table className="tool-prices">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Price</th>
                <th scope="col">Images</th>
                <th scope="col">Per image</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">To try</th>
                <td>Free</td>
                <td>3</td>
                <td>Free</td>
              </tr>
              {plans.map((plan) => (
                <tr key={plan.name}>
                  <th scope="row">{plan.name}</th>
                  <td>${plan.price} a month</td>
                  <td>{plan.credits.toLocaleString("en-US")} a month</td>
                  <td>{money(plan.price / plan.credits)}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">{pack.name}</th>
                <td>${pack.price} once</td>
                <td>{pack.credits}</td>
                <td>{money(pack.price / pack.credits)}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="studio-container tool-section tool-split" id="faq">
          <h2>Questions about AI product photos</h2>
          <div className="tool-faq">
            {FAQ.map((item) => (
              <details key={item.q} name="faq">
                <summary>
                  <h3>{item.q}</h3>
                  <Icon name="plus" width="20" height="20" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </StudioExperience>
  );
}
