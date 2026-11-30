import {transactions} from '../financialData';
import {financialMockScenarios} from '../financialScenarios';

describe('financial mock scenarios', () => {
  it('provides all isolated future explorer scenarios', () => {
    expect(Object.keys(financialMockScenarios)).toEqual(['normal', 'empty-transactions', 'pending-verification', 'rejected-verification', 'large-financial-amounts', 'zero-budget', 'exceeded-budget', 'no-active-subscriptions', 'missing-merchant-logo', 'unknown-merchant']);
  });

  it('keeps scenario records independent from canonical data', () => {
    const normal = financialMockScenarios.normal;
    expect(normal.transactions).not.toBe(transactions);
    expect(normal.transactions[0]).not.toBe(transactions[0]);
    expect(financialMockScenarios['empty-transactions'].transactions).toEqual([]);
  });

  it('preserves ambiguous transportation and merchant fallback safeguards', () => {
    const pending = financialMockScenarios['pending-verification'].transactions[0];
    const rejected = financialMockScenarios['rejected-verification'].transactions[0];
    expect(pending).toMatchObject({merchant: 'R. Kumar', suggestedMerchantId: 'rapido', verified: false, merchantAssociationStatus: 'pending'});
    expect(pending).not.toHaveProperty('merchantId');
    expect(rejected).toMatchObject({merchant: 'R. Kumar', suggestedMerchantId: 'rapido', verified: false, merchantAssociationStatus: 'rejected'});
    expect(financialMockScenarios['missing-merchant-logo'].merchantAssetAvailability).toEqual({airtel: false});
    expect(financialMockScenarios['unknown-merchant'].transactions[0]).toMatchObject({merchant: 'Corner Store', verified: false});
  });
});
