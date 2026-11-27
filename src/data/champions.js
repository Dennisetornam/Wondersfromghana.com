/**
 * Wonders Global Fund · Top 100 Global Children's Champions — brochure
 * pages 12 and 15. The brochure prints "africauspresidentialforum.org";
 * that domain does not resolve, so the live hyphenated domain is used.
 */
export const champions = {
  eyebrow: 'Wonders Global Fund',
  title: 'Top 100 Global Children\'s Champions',
  lead:
    'Each Champion carries one mandate: to help move the world from 150 million unregistered children under five to zero by 2030.',
  commissioned: 'The first Champions are commissioned at UN Plaza on February 12, 2027, during the Final Week of Wonder.',

  tiers: [
    {
      name: 'Founding Champion',
      amount: '$100,000+',
      text: 'One of 10 founding seats for 2026, paired with a President, Former President or Royal. Hall of Fame induction, portrait, citation and the 7-color Wonder Star medal.',
      featured: true,
    },
    {
      name: 'Hall of Fame',
      amount: '$100K–$1M',
      text: 'Up to 100 Global Children\'s Champions by 2030, 25 per region, honored in the Wonders Hall of Fame at the Nekotech Center of Excellence, Ada, Ghana.',
    },
    {
      name: 'Honor Roll',
      amount: '$10,000+',
      text: 'Every Champion from $10,000 is listed on the Wonders Honor Roll and recognized each year on World Children\'s Day.',
    },
  ],

  president: {
    title: 'Champion President',
    text: 'We respectfully invite H.E. President John Dramani Mahama to lead as our first Champion President. Ghana was the first nation in the world to ratify the UN Convention on the Rights of the Child.',
  },

  telcos: {
    title: 'Join the Wonders TelcosTent',
    text: 'Mobile networks reach families that birth registries never have. We invite telecom companies in every nation to join the Wonders TelcosTent and pledge their technology to register every child\'s birth, so that no child remains faceless.',
    team: [
      { role: 'Head', name: 'Olufunmilola Serwa Babalola (Ara Ẹni)' },
      { role: 'Deputy', name: 'Denis Fofonah', note: 'MSc Data Science, Pace University · Chief Data Officer, Africa-US Presidential Forum' },
      { role: 'Deputy', name: 'Brima Lakoh', note: 'Chief Telecom Officer, Africa-US Presidential Forum' },
    ],
  },

  join: {
    email: 'info@africa-uspresidentialforum.org',
    text: 'Write to us to become a Children\'s Champion or to bring your company into the Wonders TelcosTent.',
    fiscal:
      'Gifts are received through our fiscal sponsor, Absolute Word Church, a 501(c)(3), memo "Wonders Global Fund," and may be tax-deductible as the law allows.',
  },
};
