import Link from "next/link";
import Image from "next/image";
import { RETREATS_DATA } from "@/constants/retreats";

// Shared-room "from" prices (src/constants/retreats.ts).
const bali3 = RETREATS_DATA["bali-3-days"].priceShared;
const bali7 = RETREATS_DATA["bali-7-days"].priceShared;
const bali14 = RETREATS_DATA["bali-14-days"].priceShared;
const rishikesh7 = RETREATS_DATA["rishikesh-7-days"].priceShared;

// AUD = USD x 1.5, rounded to the nearest A$10 (the rate stated in the quick-answer note).
const AUD_PER_USD = 1.5;
function toAud(usd: string): string {
  const amount = Number(usd.replace(/[^0-9.]/g, ""));
  const aud = Math.round((amount * AUD_PER_USD) / 10) * 10;
  return `about A$${aud.toLocaleString("en-US")}`;
}

export default function BaliYogaRetreatCostContent() {
  return (
    <>
      <p>
        Bali yoga retreats are advertised everywhere, from under US$300 a week to over US$4,000. That huge range makes it hard to know what a fair price is, or what you are actually paying for. This guide breaks down the real <strong>cost of a yoga retreat in Bali</strong> for 3, 7 and 14 days, what should be included, what usually costs extra, and the full trip budget, including flights from Australia.
      </p>
      <p>
        We run <Link href="/retreat/bali">yoga retreats at our ashram in Gianyar, near Ubud</Link>, so we will also show you our own prices next to the market, so you can compare.
      </p>

      <div className="quick-answer">
        <h2>Quick answer</h2>
        <ul>
          <li><strong>Budget 7 day retreat:</strong> about US$300 to US$700 (roughly A$450 to A$1,100), usually shared rooms and simple facilities.</li>
          <li><strong>Mid-range 7 day retreat:</strong> about US$700 to US$1,500 (roughly A$1,100 to A$2,300), private or comfortable shared rooms, small groups, excursions.</li>
          <li><strong>Luxury 7 day retreat:</strong> US$2,000 to US$4,000+ (roughly A$3,000 to A$6,000+), resort or villa stays with spa.</li>
          <li><strong>Most retreats include:</strong> accommodation, daily yoga and meditation, and most or all meals.</li>
          <li><strong>Usually extra:</strong> flights, visa, travel insurance, airport transfer (sometimes), massages and personal spending.</li>
        </ul>
        <p><small>AUD figures are approximate and use an exchange rate of about A$1.50 per US$1.</small></p>
      </div>

      <nav className="toc">
        <p><strong>In this guide</strong></p>
        <ol>
          <li><a href="#price-ranges">Bali yoga retreat prices by budget</a></li>
          <li><a href="#by-length">Cost by length: 3, 7 and 14 days</a></li>
          <li><a href="#included">What the price should include</a></li>
          <li><a href="#extras">What usually costs extra</a></li>
          <li><a href="#factors">What makes one retreat cost more than another</a></li>
          <li><a href="#area">Ubud vs Canggu vs Uluwatu</a></li>
          <li><a href="#trip-budget">Full trip budget from Australia</a></li>
          <li><a href="#yogagarhi">Our retreat prices</a></li>
          <li><a href="#save">How to save money</a></li>
          <li><a href="#red-flags">Red flags with cheap retreats</a></li>
          <li><a href="#faq">FAQs</a></li>
        </ol>
      </nav>

      <h2 id="price-ranges">Bali yoga retreat prices by budget</h2>
      <p>
        Looking at 7 day Bali retreats listed on large booking sites, published prices start below US$300 and go above US$4,000 per person. Most retreats fall into one of three bands:
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Budget level</th><th>7 days (USD)</th><th>7 days (approx. AUD)</th><th>What you typically get</th></tr>
          </thead>
          <tbody>
            <tr><td>Budget</td><td>$300 to $700</td><td>A$450 to A$1,100</td><td>Shared rooms, simple local food, larger groups, fewer extras</td></tr>
            <tr><td>Mid-range</td><td>$700 to $1,500</td><td>A$1,100 to A$2,300</td><td>Private or comfortable shared rooms, all meals, small groups, excursions, sometimes a massage</td></tr>
            <tr><td>Luxury</td><td>$2,000 to $4,000+</td><td>A$3,000 to A$6,000+</td><td>Resort or private villa, spa treatments, gourmet food, specialist programs</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        These are general ranges for 2026 to 2027, per person. Prices change with season, room type and exchange rates, so always check the retreat&apos;s own page. Women-only villa programs usually sit in the higher bands; our guide to{" "}
        <Link href="/blogs/womens-retreat-bali">women&apos;s retreats in Bali</Link> compares them with mixed retreats.
      </p>

      <h2 id="by-length">Cost by length: 3, 7 or 14 days</h2>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Length</th><th>Typical range (USD)</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>3 days</td><td>About $150 to $600</td><td>A short reset added to a Bali holiday</td></tr>
            <tr><td>7 days</td><td>About $300 to $1,500 (luxury higher)</td><td>Most first-timers; enough time to feel a real change</td></tr>
            <tr><td>14 days</td><td>About $600 to $3,000 (luxury higher)</td><td>A deeper reset or building a lasting habit</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Longer retreats usually cost less per day. A 14 day retreat is rarely twice the price of a 7 day one. Not sure which length to pick? Our guide to{" "}
        <Link href="/blogs/yoga-retreats-for-beginners">yoga retreats for beginners</Link> compares 3, 7 and 14 days in detail.
      </p>

      <h2 id="included">What a Bali yoga retreat price should include</h2>
      <p>Before you compare prices, make sure you are comparing the same things. A fair retreat price normally includes:</p>
      <ul>
        <li><strong>Accommodation</strong> for the whole retreat (check whether the room is shared or private)</li>
        <li><strong>Daily yoga classes</strong>, usually one or two a day</li>
        <li><strong>Meditation and pranayama</strong> (breathwork)</li>
        <li><strong>Meals</strong>: check whether it is two or three meals a day, and whether drinks and snacks are included</li>
        <li><strong>Some excursions or workshops</strong>, such as a rice field walk, waterfall or temple visit, or a Balinese dance performance</li>
        <li><strong>Wi-Fi, filtered water</strong>, and use of mats and props</li>
      </ul>
      <p>Ask for the inclusions in writing. &quot;All-inclusive&quot; means different things at different places.</p>
      <figure>
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-retreat-guests-waterfall-excursion.jpg"
            alt="Retreat guests swimming under a waterfall on an excursion in Bali"
            width={1280}
            height={854}
            sizes="(max-width: 768px) 100vw, 672px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="extras">What usually costs extra</h2>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Extra</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Flights</td><td>Usually your biggest extra cost (see the Australia section below)</td></tr>
            <tr><td>Visa</td><td>Most visitors, including Australians, need a visa for Indonesia. Many use the visa on arrival or e-VOA. Check the official Indonesian immigration website for current rules and fees.</td></tr>
            <tr><td>Bali tourist levy</td><td>A separate fee for international visitors. Check the current amount on the official site before you travel.</td></tr>
            <tr><td>Travel insurance</td><td>Strongly recommended</td></tr>
            <tr><td>Airport transfer</td><td>Included at many retreats; ask</td></tr>
            <tr><td>Massages and spa</td><td>Sometimes one is included; extra sessions are paid</td></tr>
            <tr><td>Extra nights</td><td>Before or after the retreat</td></tr>
            <tr><td>Personal spending</td><td>Cafés, shopping, tours on your free time</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="factors">What makes one retreat cost more than another?</h2>
      <ul>
        <li><strong>Room type:</strong> a private room or villa can add a lot compared with a shared room. Travelling with a partner? See our guide to <Link href="/blogs/couples-retreat-bali">couples retreat costs</Link>.</li>
        <li><strong>Group size:</strong> small groups cost more to run, but you get far more personal attention.</li>
        <li><strong>Teachers:</strong> experienced, well-known teachers charge more than a rotating staff.</li>
        <li><strong>Location:</strong> beachfront and central tourist areas cost more than quiet countryside.</li>
        <li><strong>Extras:</strong> spa treatments, private sessions, Ayurveda and excursions all add up.</li>
        <li><strong>Retreat style:</strong> a simple silent retreat and a healing resort week are priced very differently. Our guide explains the <Link href="/blogs/meditation-retreat-bali">types of meditation retreats in Bali</Link>.</li>
        <li><strong>Season:</strong> July, August and the Christmas holidays are usually the most expensive. See our <Link href="/blogs/bali-weather-by-month">Bali weather by month guide</Link> for quieter months.</li>
        <li><strong>Booking platform:</strong> some sites add fees; others guarantee the same price as booking direct. Compare both.</li>
      </ul>

      <h2 id="area">Ubud vs Canggu vs Uluwatu: does location change the price?</h2>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Area</th><th>Feel</th><th>Price</th></tr></thead>
          <tbody>
            <tr><td>Ubud and the countryside around it</td><td>Rice fields, jungle, temples; Bali&apos;s yoga centre</td><td>Widest range, from simple ashrams to luxury resorts</td></tr>
            <tr><td>Canggu</td><td>Beach, surf and café scene</td><td>Mid-range to high, busier</td></tr>
            <tr><td>Uluwatu and the Bukit</td><td>Clifftops and ocean views</td><td>Often higher, many luxury stays</td></tr>
            <tr><td>North and East Bali</td><td>Remote, quiet, mountains or coast</td><td>Often good value; longer transfer from the airport</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        For a yoga-focused trip, Ubud and the quiet villages around it usually give the best mix of practice, nature and value. Our guide to{" "}
        <Link href="/blogs/yoga-in-ubud">yoga in Ubud</Link> explains the area in more detail.
      </p>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yoga-retreat-guests-relaxing-shala.jpg"
            alt="Guests relaxing after a yoga class at a retreat near Ubud, Bali"
            width={1024}
            height={1280}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="trip-budget">Full trip budget from Australia</h2>
      <p>For Australians, Bali is one of the closest and easiest places to do a yoga retreat. Approximate direct flight times to Denpasar (DPS):</p>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>From</th><th>Approx. direct flight time</th></tr></thead>
          <tbody>
            <tr><td>Darwin</td><td>About 2.5 hours</td></tr>
            <tr><td>Perth</td><td>About 3.5 to 4 hours</td></tr>
            <tr><td>Melbourne, Sydney, Brisbane</td><td>About 6 to 7 hours</td></tr>
            <tr><td>Adelaide</td><td>About 5 to 6 hours</td></tr>
          </tbody>
        </table>
      </div>
      <p>Return fares vary a lot with season and how early you book, so check airline sites for current prices. A simple budget for a 7 day mid-range retreat looks like this:</p>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Item</th><th>How to estimate</th></tr></thead>
          <tbody>
            <tr><td>Retreat (7 days, mid-range)</td><td>About A$1,100 to A$2,300</td></tr>
            <tr><td>Return flight</td><td>Check current fares from your city</td></tr>
            <tr><td>Visa and tourist levy</td><td>Check the official Indonesian sites</td></tr>
            <tr><td>Travel insurance</td><td>Get a quote for your dates</td></tr>
            <tr><td>Spending money</td><td>Depends on how many massages, cafés and tours you add</td></tr>
          </tbody>
        </table>
      </div>
      <p>Tip: arrive a day early if your flight lands late, so you start the retreat rested rather than tired.</p>

      <h2 id="yogagarhi">Our Bali yoga retreat prices</h2>
      <p>
        Our retreats take place at the YogaGarhi ashram in Gianyar, among rice fields a short drive from central Ubud. Groups are small, and every package includes accommodation, daily yoga, meditation and pranayama, and Sattvic vegetarian meals.
      </p>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Retreat</th><th>From (USD)</th><th>Approx. AUD</th></tr></thead>
          <tbody>
            <tr><td><Link href="/retreat/bali/3-days">3 day yoga retreat in Bali</Link></td><td>{bali3} (shared room)</td><td>{toAud(bali3)}</td></tr>
            <tr><td><Link href="/retreat/bali/7-days">7 day yoga retreat in Bali</Link></td><td>{bali7} (shared room)</td><td>{toAud(bali7)}</td></tr>
            <tr><td><Link href="/retreat/bali/14-days">14 day yoga retreat in Bali</Link></td><td>{bali14} (shared room)</td><td>{toAud(bali14)}</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        See all options, dates and rooms on our <Link href="/retreat/bali">yoga retreats in Bali</Link> page.
      </p>
      <p>
        Prefer an even more affordable option? Retreats in India usually cost less. Our{" "}
        <Link href="/retreat/rishikesh/7-days">7 day yoga retreat in Rishikesh</Link> starts from around {rishikesh7}.
      </p>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-retreat-welcome-garland-blessing.jpg"
            alt="Guest receiving a marigold garland at a Balinese welcome blessing"
            width={853}
            height={1280}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
      </figure>

      <h2 id="save">How to save money on a Bali yoga retreat</h2>
      <ul>
        <li><strong>Travel outside peak season.</strong> Avoid July, August and the Christmas to New Year weeks if you can.</li>
        <li><strong>Choose a shared room.</strong> It is often the biggest single saving.</li>
        <li><strong>Book early</strong> for early-bird prices, and watch for flight sales from Australia.</li>
        <li><strong>Stay a bit outside the tourist centres.</strong> Quiet villages near Ubud often offer better value than beachfront areas.</li>
        <li><strong>Pick a longer retreat</strong> if you have the time; the daily cost usually drops.</li>
        <li><strong>Check what is included</strong> before choosing the cheapest headline price. A retreat that includes meals, transfers and excursions can work out cheaper overall.</li>
      </ul>

      <h2 id="red-flags">Red flags with very cheap retreats</h2>
      <ul>
        <li>No clear daily schedule, or &quot;yoga available&quot; instead of included classes</li>
        <li>Meals not included, or only breakfast</li>
        <li>Large groups with one teacher</li>
        <li>No named teachers or no information about their experience</li>
        <li>Photos that look like a resort but no detail about the actual rooms</li>
        <li>Pressure to pay a full deposit immediately, or no written cancellation policy</li>
      </ul>
      <p>
        A low price is not a problem in itself. Many honest, simple retreats are affordable. Just make sure you know exactly what you are getting.
      </p>

      <h2>Thinking beyond a retreat?</h2>
      <p>
        Some guests come for a week and leave wanting to go deeper. If that is you, a teacher training is the next step, even if you never plan to teach. Our{" "}
        <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link> runs every month from May 2027, and the{" "}
        <Link href="/100-hour-yoga-teacher-training-in-bali">100 hour course</Link> takes about two weeks. For a full price breakdown, see our{" "}
        <Link href="/blogs/yoga-teacher-training-cost-bali">Bali yoga teacher training cost guide</Link>.
      </p>
      <p>
        Questions about prices or dates? <Link href="/contact-us">Ask us</Link>. We reply with clear prices and inclusions, in writing.
      </p>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>How much does a yoga retreat in Bali cost?</h3>
      <p>A 7 day yoga retreat in Bali usually costs about US$300 to US$700 on a budget, US$700 to US$1,500 mid-range, and US$2,000 to US$4,000 or more for luxury, per person. Flights, visa and insurance are usually extra.</p>

      <h3>How much is a Bali yoga retreat in Australian dollars?</h3>
      <p>Roughly A$450 to A$1,100 for a budget week, A$1,100 to A$2,300 mid-range, and A$3,000 or more for luxury, depending on the exchange rate.</p>

      <h3>What is included in a Bali yoga retreat?</h3>
      <p>Most include accommodation, daily yoga and meditation, and most or all meals. Many also include excursions and airport pickup. Always check the inclusions in writing.</p>

      <h3>Is Bali cheaper than Australia for a yoga retreat?</h3>
      <p>Often, yes. Retreat prices in Bali are usually lower than similar retreats in Australia, though you need to add flights, visa and insurance to compare fairly.</p>

      <h3>What is the cheapest time to do a yoga retreat in Bali?</h3>
      <p>The wetter, quieter months, roughly November to March outside the Christmas and New Year holidays, are usually the best value.</p>

      <h3>Do I need a visa for a yoga retreat in Bali?</h3>
      <p>Most visitors, including Australians, need a visa for Indonesia. Many travellers use the visa on arrival or apply online before they fly. Check the official Indonesian immigration website for current rules.</p>

      <h3>Are cheap Bali yoga retreats worth it?</h3>
      <p>They can be, if the schedule, meals, group size and teachers are clear. Be careful with retreats that are vague about what is included.</p>

      <h3>How much spending money do I need for a Bali yoga retreat?</h3>
      <p>If meals are included, many guests spend little beyond massages, cafés and souvenirs. Budget more if you want extra tours or spa treatments.</p>

      <p>
        <em>Written by Rahul Singh Kotiyal, co-founder of YogaGarhi, which runs yoga retreats and teacher trainings in Bali, Rishikesh and Varkala. Market prices are general ranges and change often; always check the current price on each retreat&apos;s own page.</em>
      </p>
    </>
  );
}
