import Link from "next/link";
import Image from "next/image";
import { getCloudinaryImage } from "@/utils/cloudinary";

const shalaPracticeImage = getCloudinaryImage("child-pose.png");

export default function YogaTeacherTrainingRetreatAbroadContent() {
  return (
    <>
      <p>
        A <strong>yoga teacher training retreat</strong> is a residential course where you live, eat and train in one place for a few weeks, usually completing a 200-hour program in a single block. Doing it abroad gives you a new setting and full immersion, but it also brings travel, visa and budget questions that a local studio course never raises.
      </p>
      <p>
        We run a{" "}
        <Link href="/200-hour-yoga-teacher-training-in-bali">200-hour training in Bali</Link> and another in{" "}
        <Link href="/200-hour-yoga-teacher-training-in-rishikesh">Rishikesh</Link>, so we get asked the same questions every week: Which country? Which month? How do I know a school is any good? This guide answers them honestly, including the cases where a retreat abroad is <em>not</em> the right choice. For the upside, see our guide to the{" "}
        <Link href="/blogs/benefits-yttc-bali">benefits of yoga teacher training in Bali</Link>.
      </p>

      <div className="quick-answer">
        <h2>Quick answer</h2>
        <ul>
          <li><strong>What it is:</strong> a full-time, live-in teacher training, usually 3 to 4 weeks for the 200-hour level, with accommodation and meals normally bundled in.</li>
          <li><strong>Bali vs India:</strong> Bali tends to suit people who want a warm, international, wellness-focused setting. India (Rishikesh) tends to suit people drawn to traditional practice, philosophy and meditation.</li>
          <li><strong>Before you book:</strong> get the written daily timetable, check Yoga Alliance status yourself (if you need it), ask about group size, teachers, inclusions and the refund policy.</li>
          <li><strong>Budget beyond the course fee:</strong> flights, visa, travel insurance, and a few extra days to arrive and recover.</li>
        </ul>
      </div>

      <nav className="toc">
        <p><strong>In this guide</strong></p>
        <ol>
          <li><a href="#what-is-a-retreat">What a teacher training retreat is</a></li>
          <li><a href="#retreat-vs-ytt">Yoga retreat or teacher training?</a></li>
          <li><a href="#why-abroad">Why train abroad, and why not</a></li>
          <li><a href="#bali-vs-india">Bali vs India compared</a></li>
          <li><a href="#when-to-go">When to go</a></li>
          <li><a href="#sample-day">A sample day</a></li>
          <li><a href="#questions">10 questions to ask a school</a></li>
          <li><a href="#compare">How to compare two schools</a></li>
          <li><a href="#red-flags">Red flags</a></li>
          <li><a href="#budget">What the price includes</a></li>
          <li><a href="#prepare">How to prepare</a></li>
          <li><a href="#packing">What to pack</a></li>
          <li><a href="#after">After you graduate</a></li>
          <li><a href="#who-for">Who it suits</a></li>
          <li><a href="#faq">FAQs</a></li>
        </ol>
      </nav>

      <h2 id="what-is-a-retreat">What is a yoga teacher training retreat?</h2>
      <p>
        There are three common ways to complete a 200-hour training: a local studio course spread over weekends, an online course, or an intensive where you leave home and train full time. A yoga teacher training retreat, sometimes called an <strong>intensive retreat</strong> or immersion, is the third kind. You live on site, follow a fixed daily schedule, and spend most of your waking hours on practice, theory and practice teaching.
      </p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Format</th>
              <th>Typical length (200 hr)</th>
              <th>Best for</th>
              <th>Trade-off</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Retreat / immersion abroad</td>
              <td>About 3 to 4 weeks</td>
              <td>Total focus, fast progress, a close group</td>
              <td>Needs time off work; travel costs</td>
            </tr>
            <tr>
              <td>Local studio course</td>
              <td>Several months of weekends or evenings</td>
              <td>Keeping your job and routine; building a local network</td>
              <td>Slower; less immersion</td>
            </tr>
            <tr>
              <td>Online course</td>
              <td>Self-paced to a few months</td>
              <td>Tight schedules and budgets</td>
              <td>Less hands-on feedback on your teaching</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Whichever format you choose, the 200 hours are divided across the same broad areas: techniques and practice, anatomy, philosophy and teaching methods. Our guide to the{" "}
        <Link href="/blogs/yoga-teacher-training-schedule">yoga teacher training schedule</Link>{" "}
        shows how those hours usually fit into a day, a week and a month.
      </p>

      <h2 id="retreat-vs-ytt">Yoga retreat or teacher training?</h2>
      <p>
        People often search for &ldquo;yoga retreat&rdquo; when they mean teacher training, and the other way round. They are different things, and booking the wrong one is a common, expensive mistake.
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th><span className="sr-only">Feature</span></th>
              <th>Yoga retreat</th>
              <th>Yoga teacher training retreat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Goal</td>
              <td>Rest, recharge, practise</td>
              <td>Learn to teach; earn a certificate</td>
            </tr>
            <tr>
              <td>Length</td>
              <td>A few days to a week or two</td>
              <td>Usually 3 to 4 weeks for 200 hours</td>
            </tr>
            <tr>
              <td>Daily load</td>
              <td>One or two classes, lots of free time</td>
              <td>Full days of practice, lectures and teaching</td>
            </tr>
            <tr>
              <td>Homework and exams</td>
              <td>None</td>
              <td>Reading, sequencing, practice teaching and assessments</td>
            </tr>
            <tr>
              <td>Outcome</td>
              <td>Feeling better</td>
              <td>A completion certificate (and, if eligible, the option to register with a body such as Yoga Alliance)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If what you really want is a break, a retreat is the kinder choice—see our guide to{" "}
        <Link href="/blogs/yoga-retreats-for-beginners">yoga retreats for beginners</Link>. If you want to understand yoga deeply or teach one day, a teacher training is the right one, even if you never end up teaching.
      </p>

      <h2 id="why-abroad">Why train abroad, and why not</h2>
      <p>
        Training abroad is not automatically better than training at home. It suits some people very well and others poorly.
      </p>
      <h3>Reasons people choose it</h3>
      <ul>
        <li><strong>No distractions.</strong> No commute, no cooking, no inbox between classes.</li>
        <li><strong>Immersion.</strong> You practise, eat and study with the same group every day, and that speeds up learning.</li>
        <li><strong>A different setting.</strong> Many students find it easier to let go of old habits away from home.</li>
        <li><strong>Bundled costs.</strong> Tuition, lodging and food are often in one price, which makes budgeting simpler, though flights add to the total.</li>
        <li><strong>Learning close to the roots of the practice.</strong> This matters most to people choosing India.</li>
      </ul>
      <h3>Reasons to think twice</h3>
      <ul>
        <li>You cannot take three to four weeks away from work or family.</li>
        <li>You have not practised regularly yet. An intensive is physically and mentally demanding.</li>
        <li>You want to start teaching in your own city right away, where a local studio&apos;s network could help you get classes.</li>
        <li>You have a health condition that needs regular care at home.</li>
      </ul>
      <p>
        If you are still deciding whether teaching is for you at all, our step-by-step guide on{" "}
        <Link href="/blogs/how-to-become-a-yoga-instructor">how to become a yoga instructor</Link>{" "}
        walks through the whole path, from first class to first paid class.
      </p>
      <figure>
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-ytt-retreat-community-celebration.jpg"
            alt="Trainees wearing marigold garlands celebrating together inside the YogaGarhi Bali shala"
            width={1024}
            height={682}
            sizes="(max-width: 768px) 100vw, 672px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Practising and living alongside an international cohort builds lasting community during a residential training abroad.</figcaption>
      </figure>

      <h2 id="bali-vs-india">Bali vs India: which fits you?</h2>
      <p>
        Both countries attract trainees from all over the world, and both have excellent and poor schools. The table below is a general comparison. Individual schools vary a lot, so use it as a starting point, not a verdict.
      </p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Factor</th>
              <th>Bali</th>
              <th>India (Rishikesh)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Overall feel</td>
              <td>Tropical, relaxed, wellness-oriented</td>
              <td>Traditional and spiritual, on the Ganges in the Himalayan foothills</td>
            </tr>
            <tr>
              <td>Typical emphasis</td>
              <td>Varies by school; often vinyasa, hatha and modern teaching methods</td>
              <td>Often hatha, ashtanga, pranayama, meditation and philosophy</td>
            </tr>
            <tr>
              <td>Climate</td>
              <td>Warm all year, with a drier and a wetter season</td>
              <td>Hot summers, a monsoon, and cool winters</td>
            </tr>
            <tr>
              <td>Food</td>
              <td>Wide range, with plenty of vegetarian and Western-friendly options</td>
              <td>Mostly vegetarian, simple and traditional</td>
            </tr>
            <tr>
              <td>Setting</td>
              <td>Rice fields, jungle and beaches; a large international wellness community</td>
              <td>A town known as a yoga hub, with ashrams, river ghats and a strong pilgrimage culture</td>
            </tr>
            <tr>
              <td>Overall cost</td>
              <td>Course fees are often higher; living costs moderate</td>
              <td>Course fees are often lower; living costs low</td>
            </tr>
            <tr>
              <td>Group</td>
              <td>Often a very international mix</td>
              <td>International, with many students on a longer spiritual journey</td>
            </tr>
            <tr>
              <td>Our 200-hour program</td>
              <td>24 Days, from $999</td>
              <td>22 Days / 21 Nights, from €1550</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Why choose a yoga teacher training retreat in Bali</h3>
      <p>
        Choose Bali if you want a comfortable, warm setting, a diverse international group, and a program that blends traditional teaching with modern methodology. It is also an easy place to rest on your day off. You can see our full curriculum, dates and accommodation on the{" "}
        <Link href="/200-hour-yoga-teacher-training-in-bali">200 hour yoga teacher training in Bali</Link>{" "}
        page, and our{" "}
        <Link href="/blogs/yoga-instructor-certification-bali">yoga instructor certification in Bali guide</Link>{" "}
        explains what the certificate covers.
      </p>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-ytt-opening-blessing-ceremony.jpg"
            alt="Student in a Balinese opening fire blessing ceremony surrounded by a colourful flower mandala at YogaGarhi Bali"
            width={682}
            height={1024}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Traditional opening fire ceremony and floral mandala at our Bali teacher training shala.</figcaption>
      </figure>

      <h3>Why choose a yoga teacher training retreat in India</h3>
      <p>
        Choose India if the roots of yoga matter to you: pranayama, meditation, philosophy and a more traditional daily rhythm. Rishikesh in particular has been a centre of yoga study for generations. Our{" "}
        <Link href="/200-hour-yoga-teacher-training-in-rishikesh">Rishikesh teacher training</Link>{" "}
        is built around that traditional approach. We also run a training in Kerala; see our{" "}
        <Link href="/200-hour-yoga-teacher-training-in-varkala">200 hour yoga teacher training in Varkala</Link>{" "}
        for a beach-side setting in South India. For a full breakdown of regions, seasons and costs, see our guide to{" "}
        <Link href="/blogs/yoga-teacher-training-in-india">yoga teacher training in India</Link>.
      </p>

      <h3>So which is better?</h3>
      <p>
        Neither, in the abstract. A great school in either country will teach you more than an average school in the &ldquo;right&rdquo; one. Pick the teachers and the program first, then the place. If you are torn, ask yourself which setting would help you focus for four weeks, because focus is what you are really paying for. Comparing Bali with Thailand instead? See{" "}
        <Link href="/blogs/bali-vs-thailand-yoga">Bali vs Thailand for yoga</Link>.
      </p>
      <figure>
        <div className="img-wrapper">
          <Image
            src={shalaPracticeImage}
            alt="Students practicing together in the yoga shala during a teacher training retreat"
            width={1280}
            height={640}
            sizes="(max-width: 768px) 100vw, 672px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Students practicing together in the yoga shala during a teacher training retreat.</figcaption>
      </figure>

      <h2 id="when-to-go">When to go</h2>
      <p>
        Seasons matter more than most people expect, because you will spend long days on the mat and often outdoors.
      </p>
      <h3>Bali</h3>
      <p>
        The drier months are usually roughly April to October, and the wetter months roughly November to March. Rain does not stop a training, and wet-season showers are often short, but humidity can make long practices harder. The dry season and European summer holidays tend to be the busiest times, so book earlier if you want those months. For monthly rainfall, temperatures and crowd patterns, see our guide to{" "}
        <Link href="/blogs/bali-weather-by-month">Bali weather by month</Link>.
      </p>
      <h3>Rishikesh</h3>
      <p>
        Spring (around February to April) and autumn (around September to November) are generally the most comfortable. Summers can be very hot, the monsoon brings heavy rain, and winter mornings and evenings can be cold, so you will want layers.
      </p>
      <p>
        Weather changes from year to year, so check a reliable forecast and ask the school before you fix a start date. A good question to ask is: &ldquo;Which of your dates are usually the least crowded?&rdquo;
      </p>

      <h2 id="sample-day">What a day at a teacher training retreat looks like</h2>
      <p>
        Every school is different, but most intensive trainings follow a similar shape. This is a typical example, not a fixed promise:
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Time (approx.)</th>
              <th>Session</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Early morning</td><td>Pranayama (breathwork) and meditation</td></tr>
            <tr><td>Morning</td><td>Asana practice, usually the most physical part of the day</td></tr>
            <tr><td>Late morning</td><td>Breakfast, then alignment or teaching methodology</td></tr>
            <tr><td>Midday</td><td>Anatomy or philosophy lecture, then lunch and rest</td></tr>
            <tr><td>Afternoon</td><td>Practice teaching in pairs or small groups, with feedback</td></tr>
            <tr><td>Evening</td><td>Gentle practice, dinner, study and an early night</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Most programs include one day off a week. Use it to sleep and do laundry, not to squeeze in three tourist trips. For a fuller hour-by-hour breakdown, including how the weeks change as you go, see our{" "}
        <Link href="/blogs/yoga-teacher-training-schedule">day, week and month guide</Link>.
      </p>

      <h2 id="questions">10 questions to ask a school before you book</h2>
      <p>Copy these into an email. A good school will answer every one without hesitation.</p>
      <ol>
        <li>
          <strong>Can you send me your full daily timetable in writing?</strong> Count how many hours you will actually teach, not just watch, and how much rest you get.
        </li>
        <li>
          <strong>Are you a Registered Yoga School with Yoga Alliance, and at what level?</strong> Then check the official directory yourself rather than trusting a logo. Our{" "}
          <Link href="/blogs/what-is-ryt-200">explainer on RYT 200</Link>{" "}
          covers what registration does and does not prove.
          {/* TODO: Confirm whether Yogagarhi is listed as a Registered Yoga School with Yoga Alliance, and if true add: "Yogagarhi is listed as a Registered Yoga School with Yoga Alliance." */}
        </li>
        <li>
          <strong>What is the maximum group size?</strong> Smaller groups usually mean more feedback on your teaching. Ours is capped at 8–10 students.
        </li>
        <li>
          <strong>Who are the lead teachers, and how long have they taught?</strong> Ask for their training background, not only their names and photos.
        </li>
        <li>
          <strong>What style or styles will I learn to teach?</strong> Make sure it matches what you want to teach afterwards.
        </li>
        <li>
          <strong>Exactly what does the price include?</strong> Room type, which meals, materials, airport pickup, excursions and certificate.
        </li>
        <li>
          <strong>How are students assessed?</strong> Look for practical teaching assessments, not just attendance.
        </li>
        <li>
          <strong>What is the refund and rescheduling policy?</strong> Ask what happens if you fall ill or need to move to a later batch.
        </li>
        <li>
          <strong>Can I speak to a recent graduate?</strong> Schools with happy students are usually glad to connect you.
        </li>
        <li>
          <strong>What support do I get after the course?</strong> Some schools offer mentoring, a graduate community, or help with your first classes.
        </li>
      </ol>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yogagarhi-small-group-training-circle.jpg"
            alt="Small cohort of yoga teacher trainees seated in a circle inside the YogaGarhi shala"
            width={682}
            height={1024}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Intimate cohort size (8–10 students) leaves room for direct guidance, personal feedback, and shared study circles.</figcaption>
      </figure>

      <h2 id="compare">How to compare two schools side by side</h2>
      <p>
        Once you have answers, put your top two or three schools into a simple scorecard. Give each row a score from 1 to 5. It turns a gut feeling into a clearer decision, and it stops a beautiful website from doing all the persuading.
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>What to score</th>
              <th>School A</th>
              <th>School B</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Hours of practice teaching with feedback</td><td></td><td></td></tr>
            <tr><td>Lead teachers&apos; experience</td><td></td><td></td></tr>
            <tr><td>Maximum group size</td><td></td><td></td></tr>
            <tr><td>Clear, honest answers to your questions</td><td></td><td></td></tr>
            <tr><td>Rest time and days off in the schedule</td><td></td><td></td></tr>
            <tr><td>Total cost, including flights and visa</td><td></td><td></td></tr>
            <tr><td>Refund and rescheduling terms</td><td></td><td></td></tr>
            <tr><td>Detailed recent reviews</td><td></td><td></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        The cheapest school is rarely the best value, and the most expensive is not automatically the best. Weight the rows that matter most to you.
      </p>

      <h2 id="red-flags">Red flags to watch for</h2>
      <ul>
        <li>The school will not send a written timetable.</li>
        <li>Every day is packed, with no rest and no day off.</li>
        <li>Pressure to pay immediately because &ldquo;only two spots are left&rdquo;.</li>
        <li>Vague claims about certification without saying who certifies what.</li>
        <li>A price far below every other school, with no clear reason.</li>
        <li>Reviews that are all general praise, with none mentioning the actual teaching.</li>
        <li>No named lead teachers, or teachers who change without notice.</li>
        <li>Very large groups with only one teacher giving feedback.</li>
      </ul>
      <p>One red flag is not always a dealbreaker, but two or three together usually are.</p>

      <h2 id="budget">What the price should include, and what it won&apos;t</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Usually included</th>
              <th>Usually extra</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Tuition and course manual</td><td>International flights</td></tr>
            <tr><td>Accommodation (check shared or private)</td><td>Visa fees</td></tr>
            <tr><td>Daily meals (check which meals)</td><td>Travel and health insurance</td></tr>
            <tr><td>School certificate on completion</td><td>Yoga Alliance registration fee, if you apply</td></tr>
            <tr><td>Airport pickup (at many schools)</td><td>Extra nights before or after; personal spending</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        A simple rule: add your flight, visa and insurance to the course price before you compare schools in different countries. A course that looks cheaper can end up costing more once you add a long-haul flight. For a detailed breakdown of typical fees and what drives them, read our{" "}
        <Link href="/blogs/yoga-teacher-training-cost-bali">Bali yoga teacher training cost guide</Link>.
      </p>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/bali-retreat-evening-meals-included.jpg"
            alt="Candlelit evening vegetarian dinner table outdoors during a Bali yoga teacher training retreat"
            width={768}
            height={1024}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Shared evening meals at the retreat venue — check clearly which daily meals are bundled into your course fee.</figcaption>
      </figure>

      <h2 id="prepare">How to prepare before you travel</h2>
      <h3>Paperwork</h3>
      <ul>
        <li><strong>Visa:</strong> entry rules change, so use the official government website for Indonesia or India rather than a blog, and make sure the permitted stay covers your whole course plus travel days.</li>
        <li><strong>Passport:</strong> check its validity well ahead of time, since many countries require several months remaining.</li>
        <li><strong>Insurance:</strong> choose a policy that covers medical care, since you will be physically active every day.</li>
      </ul>
      <h3>Your body and practice</h3>
      <ul>
        <li>Practise steadily for at least a few weeks beforehand. You do not need advanced poses, but you do need stamina for daily sessions.</li>
        <li>Try an early-morning class or two, so the first wake-up is not a shock.</li>
        <li>If you have an injury or health condition, tell the school before you book, and speak to your doctor.</li>
      </ul>
      <h3>Your mind</h3>
      <ul>
        <li>Read a little about yoga philosophy so the lectures feel familiar.</li>
        <li>Tell family and work you will be hard to reach, so you can switch off properly.</li>
        <li>Arrive a day or two early to recover from the flight before day one.</li>
      </ul>

      <h2 id="packing">What to pack</h2>
      <ul>
        <li>Comfortable practice clothes for several days (laundry is usually available)</li>
        <li>A light layer or shawl for early meditation, and warmer layers for Rishikesh in winter</li>
        <li>A notebook and pens; you will fill more pages than you expect</li>
        <li>A refillable water bottle</li>
        <li>Modest clothes for temples and ashrams</li>
        <li>Insect repellent, sunscreen and any personal medicines</li>
        <li>Your own mat only if you prefer it; many schools provide mats, so ask first</li>
      </ul>

      <h2 id="after">What happens after you graduate</h2>
      <p>Finishing the course is a beginning, not an ending. Most graduates follow a similar path:</p>
      <ol>
        <li><strong>Receive your school certificate</strong> on completion.</li>
        <li>
          <strong>Decide whether to register</strong> with Yoga Alliance or a similar body. It is optional in many places but expected by some studios. See{" "}
          <Link href="/blogs/what-is-ryt-200">what RYT 200 means</Link>{" "}
          before you apply.
        </li>
        <li><strong>Teach as soon as you can</strong>, even to friends, family or a free community class, while the material is fresh.</li>
        <li><strong>Get liability insurance</strong> before teaching paid classes, if it is required where you live.</li>
        <li>
          <strong>Keep learning.</strong> Many teachers return for an advanced program after a year or two of teaching. Our{" "}
          <Link href="/300-hour-yoga-teacher-training-in-bali">300 hour yoga teacher training in Bali</Link>{" "}
          is designed for that next step.
        </li>
      </ol>
      <figure className="is-portrait">
        <div className="img-wrapper">
          <Image
            src="/images/blogs/yoga-teacher-training-graduate-celebration-bali.jpg"
            alt="Smiling yoga teacher training graduate wearing a marigold garland inside the sunlit Bali shala"
            width={682}
            height={1024}
            sizes="(max-width: 768px) 100vw, 416px"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <figcaption>Stepping out of an intensive training with lasting friendships, confidence, and a grounded personal practice.</figcaption>
      </figure>

      <h2 id="who-for">Who a retreat suits, and who it doesn&apos;t</h2>
      <p>
        A residential retreat suits you if you can step away for several weeks, want total focus, and like learning in a group. It may not suit you if you need to keep working, are managing a condition that needs regular care at home, or prefer learning slowly over several months. In that case a local or online course may be the better fit, and there is no shame in that.
      </p>
      <p>
        If you think a retreat is right for you, compare our{" "}
        <Link href="/200-hour-yoga-teacher-training-in-bali">Bali 200-hour program</Link>{" "}
        and our{" "}
        <Link href="/200-hour-yoga-teacher-training-in-rishikesh">Rishikesh 200-hour program</Link>, then{" "}
        <Link href="/apply-now">apply for your preferred dates</Link>. Or just email us the ten questions above. We would rather you compare carefully than rush. Only want a short break, not a certificate? See our{" "}
        <Link href="/retreat/bali">Bali yoga retreats</Link>.
      </p>

      <h2 id="faq">Frequently asked questions</h2>

      <h3>How long is a yoga teacher training retreat?</h3>
      <p>
        A 200-hour retreat usually takes about three to four weeks of full-time study, though schedules vary by school. Our Bali program runs 24 Days and our Rishikesh program runs 22 Days / 21 Nights.
      </p>

      <h3>Is it better to do yoga teacher training in Bali or India?</h3>
      <p>
        Neither is better for everyone. Bali tends to suit people who want a warm, international, wellness-focused setting, while India tends to suit people drawn to traditional practice, philosophy and meditation. Choose the school and teachers first, then the location.
      </p>

      <h3>What is the difference between a yoga retreat and a yoga teacher training?</h3>
      <p>
        A yoga retreat is mainly for rest and practice, usually for a few days to two weeks. A teacher training is a structured course with lectures, practice teaching and assessments that ends with a certificate.
      </p>

      <h3>Do I need to be advanced to join a teacher training retreat?</h3>
      <p>
        No. Most schools ask for a regular practice and willingness to learn, not advanced poses. You should be comfortable attending a few classes a week before you arrive.
      </p>

      <h3>Is a certificate from a retreat abroad valid in the US?</h3>
      <p>
        Your school&apos;s certificate shows you completed its training. Many US studios also look for Yoga Alliance registration, which is a separate step. Ask the school whether its program makes you eligible to register.
      </p>

      <h3>What is included in the price of a yoga teacher training retreat?</h3>
      <p>
        Most include tuition, materials, accommodation and meals. Flights, visas, insurance and personal expenses are usually extra. Always get the inclusions in writing.
      </p>

      <h3>Is there a 300-hour yoga teacher training retreat?</h3>
      <p>
        Yes. A 300-hour program is an advanced training for people who already hold a 200-hour certificate, and it usually runs for about four weeks or longer. Completing both can lead to the 500-hour level.
      </p>

      <h3>Can I travel alone to a teacher training retreat?</h3>
      <p>
        Yes, and most trainees do. You will be part of a group from the first day. Ask the school about airport pickup and arrival arrangements, especially for a late flight.
      </p>

      <h3>Can I work remotely during a teacher training retreat?</h3>
      <p>
        Not realistically. A full-time residential training fills most of the day, and trying to work as well usually means doing both badly. If you need to keep working, consider a part-time or online format.
      </p>

      <h3>When should I book?</h3>
      <p>
        Many people book a few months ahead, especially for popular months. Booking early also gives you time to sort out your visa, flights and practice.
      </p>

      <p>
        <em>Written by Rahul Singh Kotiyal, co-founder of Yogagarhi, which runs yoga teacher trainings in Bali and Rishikesh.</em>
      </p>
    </>
  );
}
