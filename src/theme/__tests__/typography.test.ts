import {financialTypography, fontFamily, heading3Decoration, typography} from '../tokens';

describe('typography tokens', () => {
  it('defines all eleven semantic variants', () => {
    expect(Object.keys(typography)).toEqual(['display', 'heading1', 'heading2', 'heading3', 'cardTitle', 'bodyLarge', 'bodyMedium', 'bodySmall', 'subtext', 'label', 'button']);
  });

  it('uses validated static Android font families', () => {
    expect(typography.display.fontFamily).toBe(fontFamily.urbanistBold);
    expect(typography.heading2.fontFamily).toBe(fontFamily.newsreaderRegular);
    expect(typography.heading3.fontFamily).toBe(fontFamily.barlowRegular);
    expect(typography.cardTitle.fontFamily).toBe(fontFamily.manropeSemiBold);
    expect(typography.button.fontFamily).toBe(fontFamily.manropeSemiBold);
  });

  it('keeps every regular financial mapping on Inter assets', () => {
    expect(financialTypography.regular).toMatchObject({fontFamily: fontFamily.interRegular, fontVariant: ['tabular-nums']});
    expect(financialTypography.emphasized).toMatchObject({fontFamily: fontFamily.interSemiBold, fontVariant: ['tabular-nums']});
    expect(typography.bodyLarge.fontFamily).toBe(fontFamily.interRegular);
    expect(typography.bodyMedium.fontFamily).toBe(fontFamily.interRegular);
    expect(typography.bodySmall.fontFamily).toBe(fontFamily.interRegular);
    expect(typography.subtext.fontFamily).toBe(fontFamily.interRegular);
    expect(typography.label.fontFamily).toBe(fontFamily.interMedium);
  });

  it('preserves approved heading3 and display metrics', () => {
    expect(typography.display).toMatchObject({fontSize: 48, lineHeight: 56, letterSpacing: 0.5});
    expect(typography.heading3).toMatchObject({fontSize: 14, lineHeight: 20, textTransform: 'uppercase', textAlign: 'center'});
    expect(heading3Decoration).toMatchObject({borderWidth: 1, borderRadius: 2, paddingVertical: 3, paddingHorizontal: 7, lightBorder: '#F2DFCE', darkBorder: '#676D75'});
  });
});
