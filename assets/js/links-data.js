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
  trailer: 'https://youtu.be/dCcORwcS5DQ',

  issue: 'From The Glow · Issue 13',

  opportunities: [
    {
      title: 'Black Film Project Fellowship',
      detail: 'A Harvard fellowship for filmmakers working on narrative or documentary projects about Black history and culture. No application fee.',
      deadline: '2027-02-25',
      url: 'https://hutchinscenter.fas.harvard.edu/black-film-project'
    }
  ]
};
