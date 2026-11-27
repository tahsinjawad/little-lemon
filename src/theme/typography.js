// Sizes measured from the home page design. Each weight is a separate font file
// because fontWeight is unreliable with custom fonts. Keys must match useFonts() in app/_layout.js.
export const fonts = {
  heading: 'MarkaziText-Medium',
  headingRegular: 'MarkaziText',
  body: 'Karla',
  bodyMedium: 'Karla-Medium',
  bodyBold: 'Karla-Bold',
  bodyExtraBold: 'Karla-ExtraBold',
};

export const typography = {
  displayTitle: { fontFamily: fonts.heading, fontSize: 64, lineHeight: 64 },
  subTitle: { fontFamily: fonts.headingRegular, fontSize: 40, lineHeight: 40 },
  leadText: { fontFamily: fonts.bodyMedium, fontSize: 18, lineHeight: 24 },
  sectionTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 20,
    lineHeight: 26,
    textTransform: 'uppercase',
  },
  sectionCategory: { fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 22 },
  cardTitle: { fontFamily: fonts.bodyBold, fontSize: 18, lineHeight: 24 },
  paragraph: { fontFamily: fonts.body, fontSize: 16, lineHeight: 22 },
  highlight: { fontFamily: fonts.bodyMedium, fontSize: 18, lineHeight: 24 },

  display: { fontFamily: fonts.heading, fontSize: 56, lineHeight: 56 },
  headline: { fontFamily: fonts.heading, fontSize: 28, lineHeight: 28 },
  body: { fontFamily: fonts.body, fontSize: 18, lineHeight: 25 },
  label: { fontFamily: fonts.body, fontSize: 16, lineHeight: 22 },
  button: { fontFamily: fonts.bodyBold, fontSize: 18, lineHeight: 24 },
  caption: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
};
