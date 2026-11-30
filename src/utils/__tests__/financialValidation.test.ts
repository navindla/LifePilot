import {merchantById} from '../../constants/merchants';
import {budgets, financialRepository, insights, merchantPresentationExamples, subscriptions, transactions} from '../../mocks/financialData';
import {FinancialDataValidationError, assertValidFinancialRepository, assertValidPaise} from '../financialValidation';

describe('financial data validation', () => {
  it('accepts the canonical repository', () => {
    expect(() => assertValidFinancialRepository({...financialRepository, merchantIds: new Set(merchantById.keys())})).not.toThrow();
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1, 12.5])('rejects invalid paise values: %p', value => {
    expect(() => assertValidPaise(value, 'test')).toThrow(FinancialDataValidationError);
  });

  it('rejects duplicate identifiers, unknown merchants, and unconfirmed merchant identities', () => {
    expect(() => assertValidFinancialRepository({transactions: [transactions[0], {...transactions[0]}], budgets, subscriptions, insights, verificationFixtures: merchantPresentationExamples, merchantIds: new Set(merchantById.keys())})).toThrow(FinancialDataValidationError);
    expect(() => assertValidFinancialRepository({transactions: [{...transactions[0], merchantId: 'rapido', verified: false}], budgets, subscriptions, insights, verificationFixtures: merchantPresentationExamples, merchantIds: new Set(merchantById.keys())})).toThrow(FinancialDataValidationError);
    expect(() => assertValidFinancialRepository({transactions: [{...transactions[0], date: 'not-a-date'}], budgets, subscriptions, insights, verificationFixtures: merchantPresentationExamples, merchantIds: new Set(merchantById.keys())})).toThrow(FinancialDataValidationError);
    expect(() => assertValidFinancialRepository({transactions: [{...transactions[0], date: '2026-02-30'}], budgets, subscriptions, insights, verificationFixtures: merchantPresentationExamples, merchantIds: new Set(merchantById.keys())})).toThrow(FinancialDataValidationError);
  });
});
