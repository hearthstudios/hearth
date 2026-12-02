/* HEARTH™ — Link in bio (links.html): the parts that change.
   Edit this one file, then upload it to assets/js/ in the repository. Nothing else needs to change.

   TRAILER
   Paste the YouTube link between the quotes (any YouTube link works: youtu.be/…, youtube.com/watch?v=…, /shorts/…).
   While it's empty, the page shows the Time Lock poster card instead.

   OPPORTUNITIES
   Copy each week's opportunities from The Glow. One { … } block per opportunity, separated by commas.
   - deadline: YYYY-MM-DD. An opportunity disappears by itself the day after its deadline.
     Leave it as '' for rolling or no deadline.
   - When every opportunity has expired, the section shows a "Get them weekly in The Glow" button instead.
*/
window.HEARTH_LINKS = {
  trailer: '',

  issue: 'From The Glow · Issue 12',

  opportunities: [
    {
      title: 'Michael Collyer Memorial Fellowship',
      detail: '$10,000 and mentorship for emerging screenwriters with a feature script.',
      deadline: '2027-01-08',
      url: 'https://writersguildinitiative.org/michael-collyer-fellowship'
    },
    {
      title: 'Tribeca Untold Stories',
      detail: 'Feature funding for underrepresented filmmakers. Free to apply.',
      deadline: '2027-01-18',
      url: 'https://tribecafilm.com/attuntoldstories'
    }
  ]
};
