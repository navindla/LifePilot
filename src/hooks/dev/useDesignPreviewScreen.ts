import {useState} from 'react';
import {merchants} from '../../constants/merchants';
import {budgets, insights, summary, transactions} from '../../mocks/financialData';
import {useTheme} from '../../theme/ThemeProvider';
import {financialTypography, typography, type ThemeMode, type TypographyVariant} from '../../theme/tokens';

type TypographySample = {variant: Exclude<TypographyVariant, 'button' | 'heading3'>; example: string};

const typographySamples: readonly TypographySample[] = [
  {variant: 'display', example: 'LifePilot.'},
  {variant: 'heading1', example: 'Financial overview'},
  {variant: 'heading2', example: 'Your financial health'},
  {variant: 'cardTitle', example: 'Monthly expenses'},
  {variant: 'bodyLarge', example: 'Understand where your money goes.'},
  {variant: 'bodyMedium', example: 'Your spending is within budget.'},
  {variant: 'bodySmall', example: 'Payment received through UPI.'},
  {variant: 'subtext', example: 'Today, 10:30 AM'},
  {variant: 'label', example: 'Monthly budget'},
];
const themeModes: readonly ThemeMode[] = ['light', 'dark', 'system'];

export function useDesignPreviewScreen() {
  const {mode, setMode} = useTheme();
  const [visible, setVisible] = useState(true);
  const income = summary.income;
  const expense = summary.expense;
  const budget = budgets[0];

  return {
    mode,
    themeControls: themeModes.map(themeMode => ({label: themeMode, onPress: () => setMode(themeMode)})),
    visible,
    toggleVisible: () => setVisible(value => !value),
    income,
    expense,
    surplus: income - expense,
    transaction: transactions[0],
    budget,
    budgetRemaining: budget.limitPaise - budget.spentPaise,
    budgetProgressPercent: (budget.spentPaise / budget.limitPaise) * 100,
    insight: insights[0],
    merchants,
    typographySamples: typographySamples.map(sample => ({...sample, metrics: typography[sample.variant]})),
    heading3Sample: {title: 'RECENT TRANSACTIONS', metrics: typography.heading3},
    buttonSample: {label: 'View all transactions', metrics: typography.button},
    dotMatrixSample: {paise: 8267100, fontFamily: 'Existing custom SVG', size: 36, lineHeight: 'SVG geometry'},
    regularAmountStyle: {fontFamily: financialTypography.regular.fontFamily},
    edgeCases: {
      longHeading: 'A detailed financial overview for the current month',
      longMerchant: 'BigBasket Daily Essentials and Household Supplies',
      description: 'A longer description demonstrates natural wrapping while preserving system font scaling and the reading rhythm of the Inter body style.',
      longSectionHeading: 'UPCOMING RECURRING PAYMENTS AND SUBSCRIPTIONS',
      regularAmountPaise: 232900,
      emphasizedAmountPaise: 8500000,
      negativeAmountPaise: -84900,
      largeAmountPaise: 123456789,
      hiddenAmountPaise: 8267100,
    },
    onPreviewPress: () => undefined,
  };
}
