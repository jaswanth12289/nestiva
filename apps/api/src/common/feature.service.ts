import { Injectable } from '@nestjs/common';

export type FeatureFlagKey =
  | 'AI_ASSISTANT'
  | 'ROOMMATE_MATCHING'
  | 'BOOKING_SYSTEM'
  | 'VOICE_SEARCH'
  | 'CORPORATE_RELOCATION';

@Injectable()
export class FeatureService {
  private readonly flags: Map<FeatureFlagKey, boolean> = new Map([
    ['AI_ASSISTANT', true],
    ['ROOMMATE_MATCHING', true],
    ['BOOKING_SYSTEM', true],
    ['VOICE_SEARCH', false],
    ['CORPORATE_RELOCATION', false],
  ]);

  public isEnabled(feature: FeatureFlagKey): boolean {
    const envOverride = process.env[`FEATURE_${feature}`];
    if (envOverride !== undefined) {
      return envOverride === 'true';
    }
    return this.flags.get(feature) ?? false;
  }

  public setFeature(feature: FeatureFlagKey, enabled: boolean): void {
    this.flags.set(feature, enabled);
  }

  public getAllFlags(): Record<FeatureFlagKey, boolean> {
    const result: Record<string, boolean> = {};
    for (const [key, value] of this.flags.entries()) {
      result[key] = this.isEnabled(key);
    }
    return result as Record<FeatureFlagKey, boolean>;
  }
}
