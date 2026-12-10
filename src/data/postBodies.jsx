import { Link } from 'react-router-dom';

/** Article bodies for src/data/posts.js. */
export function MowingHeightPost() {
  return (
    <>
      <p>
        If one change would improve most lawns we see on the Westside, it is raising the mower deck. A lawn leaf too low has shorter roots, dries out
        faster, lets sun reach weed seeds, and spends its energy regrowing leaf instead of spreading. Cutting at the right height for your grass is
        free, and it does more than most products in a bag.
      </p>

      <h2>Start by knowing your grass</h2>
      <p>Northeast Florida lawns are almost all warm-season grasses. A quick way to tell them apart:</p>
      <ul className="ticks">
        <li><strong>St. Augustine:</strong> wide, flat blades with a rounded tip, and thick runners (stolons) that crawl across the soil surface. The most common lawn in Jacksonville.</li>
        <li><strong>Zoysia:</strong> finer, stiff blades and a dense, carpet-like feel underfoot.</li>
        <li><strong>Bahia:</strong> coarse, tough blades and tall, Y-shaped seed heads in summer. Common on larger and unirrigated lots.</li>
        <li><strong>Centipede:</strong> medium blades, a light apple-green colour, and a low, slow-growing habit.</li>
        <li><strong>Bermuda:</strong> very fine blades, aggressive runners, and it needs full sun. Common on sports fields, less so in shaded yards.</li>
      </ul>

      <h2>The heights we use</h2>
      <p>
        These ranges follow University of Florida IFAS Extension guidance for home lawns. Within each range, we go to the top end in shade, in summer
        heat, and during drought.
      </p>
      <div className="relative overflow-x-auto">
        <table>
          <caption className="sr-only">Recommended mowing heights by grass type</caption>
          <thead>
            <tr>
              <th scope="col">Grass</th>
              <th scope="col">Mowing height</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>St. Augustine (standard)</td><td>3.5 to 4 inches</td><td>Taller in shade. Dwarf cultivars are kept lower, around 2 to 2.5 inches.</td></tr>
            <tr><td>Zoysia</td><td>1 to 2 inches</td><td>Needs a sharp blade; dull blades shred the stiff leaves.</td></tr>
            <tr><td>Bahia</td><td>3 to 4 inches</td><td>Seed heads grow fast in summer; regular cuts keep it tidy.</td></tr>
            <tr><td>Centipede</td><td>1.5 to 2 inches</td><td>Low-maintenance grass that resents scalping.</td></tr>
            <tr><td>Bermuda</td><td>0.5 to 1.5 inches</td><td>Best with a reel mower at the low end.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>The one-third rule</h2>
      <p>
        Never remove more than a third of the blade in a single leaf. If St. Augustine kept at 4 inches has grown to 6 after a rainy fortnight, take it to
        4.5 or 5 first, then back to 4 at the next visit. Cutting off half the plant at once shocks it, turns the lawn yellow-brown for days, and is how
        most scalped patches start.
      </p>
      <p>
        This is also why the schedule matters. In the warm months, St. Augustine can add an inch or more a week, so weekly visits keep each leaf inside the
        one-third limit. In the cooler months growth slows and every other week is usually enough.
      </p>

      <h2>Three habits that matter as much as height</h2>
      <h3>Keep blades sharp</h3>
      <p>
        A dull blade tears grass instead of slicing it. The torn ends dry out and turn white or brown, and the wounds give fungus an easy way in. Look
        closely at a blade after mowing: a clean edge means a sharp mower.
      </p>
      <h3>Change direction</h3>
      <p>
        Mowing the same pattern every week pushes the grass to lean one way and wears ruts where the wheels run. Alternating direction between visits keeps
        the turf upright and the leaf even.
      </p>
      <h3>Leave the clippings</h3>
      <p>
        Short clippings fall between the blades and break down within days, returning nutrients to the soil. They do not cause thatch. Bag only when a
        long, wet leaf would leave clumps that smother the grass underneath.
      </p>

      <h2>Signs your lawn is being leaf too short</h2>
      <ul className="ticks">
        <li>Brown or straw-coloured patches the day after mowing, especially on high spots and slopes.</li>
        <li>Visible runners or bare soil between St. Augustine plants.</li>
        <li>More weeds every month, even with treatments.</li>
        <li>The lawn wilts on hot afternoons a day or two after watering.</li>
      </ul>
      <p>
        If that sounds familiar, raise the deck one notch at a time over two or three cuts. Most lawns thicken noticeably within a month. If you would
        rather hand it over, our <Link to="/services/mowing-edging" className="link-u">mowing and edging service</Link> sets the height for your grass at the
        first visit and keeps it there.
      </p>
    </>
  );
}

export function WateringPost() {
  return (
    <>
      <p>
        Overwatering kills more Jacksonville lawns than drought does. Daily sprinkling keeps roots shallow, feeds fungus and invites weeds that love wet
        soil. Lawns do better with deeper, less frequent watering, and Northeast Florida’s watering rules push you that way anyway.
      </p>

      <h2>Your allowed watering days</h2>
      <p>
        Duval County is in the St. Johns River Water Management District, which sets landscape irrigation days by address and by season. At the time of
        writing, the schedule is:
      </p>
      <div className="relative overflow-x-auto">
        <table>
          <caption className="sr-only">St. Johns River Water Management District watering days</caption>
          <thead>
            <tr>
              <th scope="col">Address</th>
              <th scope="col">Daylight saving time</th>
              <th scope="col">Eastern standard time</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Odd-numbered or no address</td><td>Wednesday and Saturday</td><td>Saturday</td></tr>
            <tr><td>Even-numbered address</td><td>Thursday and Sunday</td><td>Sunday</td></tr>
            <tr><td>Non-residential</td><td>Tuesday and Friday</td><td>Tuesday</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        On every allowed day, do not water between 10 am and 4 pm, and run no zone longer than an hour. During a declared water shortage the district
        can leaf these days further, and some cities add rules of their own, so check the current schedule on the{' '}
        <a href="https://www.sjrwmd.com/wateringrestrictions/" target="_blank" rel="noopener noreferrer" className="link-u">
          district’s watering restrictions page<span className="sr-only"> (opens in a new tab)</span>
        </a>{' '}
        before setting a new timer.
      </p>
      <p>
        The days switch twice a year with the clocks. A timer nobody touched since spring will either water twice a week through the winter or once a
        week through the summer. Put a reminder on your phone for both time changes.
      </p>

      <h2>How much water to put down</h2>
      <p>
        Aim for about half to three quarters of an inch per watering. That wets the root zone of a healthy St. Augustine lawn without leaving water
        sitting on the surface.
      </p>
      <h3>The can test</h3>
      <ul className="ticks">
        <li>Set five or six empty, straight-sided cans (tuna or cat-food tins work) around one zone.</li>
        <li>Run that zone for 15 minutes.</li>
        <li>Measure the depth in each can and take the average.</li>
        <li>If the average is a quarter inch, that zone needs about 30 to 45 minutes to deliver half to three quarters of an inch.</li>
      </ul>
      <p>
        Repeat for each zone: spray heads and rotors put down water at very different rates, so one run time rarely suits the whole yard. If the cans in
        one zone vary a lot, a head is blocked, tilted or missing.
      </p>

      <h2>Signs the lawn actually needs water</h2>
      <ul className="ticks">
        <li><strong>Folded blades:</strong> St. Augustine and Bahia fold their blades lengthwise to save moisture.</li>
        <li><strong>Blue-grey tint:</strong> stressed patches turn a dull blue-grey before they go brown.</li>
        <li><strong>Footprints that stay:</strong> walk across the lawn; if the prints are still there after half an hour, it is thirsty.</li>
      </ul>
      <p>
        If your lawn shows none of these, you can skip a watering day. In the summer rainy season, a rain sensor or soil moisture sensor on the
        controller will often skip for you. Many systems have one that has simply stopped working.
      </p>

      <h2>When to water</h2>
      <p>
        Early morning, ideally finishing by sunrise. Less water is lost to wind and evaporation, and the grass dries as the sun comes up. Evening watering
        leaves the blades wet overnight, which is how many fungus problems start in our humid summers.
      </p>

      <h2>New sod is the exception</h2>
      <p>
        Newly laid sod needs light, frequent watering until it roots, and the district allows extra watering for new landscaping for a limited period.
        If we lay your sod, you get a written schedule for those first weeks based on the current rules.
      </p>
      <p>
        Brown stripes, wet spots or a timer you have never opened? An{' '}
        <Link to="/services/irrigation-checks" className="link-u">irrigation check</Link> walks every zone, fixes the heads and sets the controller to your
        days.
      </p>
    </>
  );
}
