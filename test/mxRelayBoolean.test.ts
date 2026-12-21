import { EmailDNS, EmailDNSFromJSON } from '../lib/v1/models/EmailDNS';
import {
  EmailDNS as FraudEmailDNS,
  EmailDNSFromJSON as FraudEmailDNSFromJSON,
} from '../lib/fraud-intel/models/EmailDNS';

describe('emailDNS.mxRelay', () => {
  it.each([
    [false, ''],
    [true, 'security-gateway'],
  ])('is returned as a boolean (%s)', (mxRelay: boolean, mxRelayCategory: string) => {
    const json: unknown = {
      mx: ['0 mx1.example.com'],
      spfValid: true,
      dkimConfigured: true,
      dmarcValid: true,
      mxRelay,
      mxRelayCategory,
    };

    const insights: EmailDNS = EmailDNSFromJSON(json);
    const fraud: FraudEmailDNS = FraudEmailDNSFromJSON(json);

    // Checks the declared type too, but only under tsc: ts-jest does not type-check here.
    const insightsValue: boolean = insights.mxRelay;
    const fraudValue: boolean = fraud.mxRelay;

    expect(insightsValue).toBe(mxRelay);
    expect(fraudValue).toBe(mxRelay);
    expect(insights.mxRelayCategory).toBe(mxRelayCategory);
    expect(fraud.mxRelayCategory).toBe(mxRelayCategory);
  });
});
