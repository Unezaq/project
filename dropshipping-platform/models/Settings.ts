import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISettings extends Document {
  supplierApiUrl: string;
  supplierApiKey: string;
  autoPricingEnabled: boolean;
  autoPricingMarkup: number;
  autoImportEnabled: boolean;
  autoImportSchedule: string;
  paymentGateways: {
    stripe: {
      enabled: boolean;
      publishableKey: string;
      secretKey: string;
    };
    paypal: {
      enabled: boolean;
      clientId: string;
      clientSecret: string;
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

const SettingsSchema: Schema = new Schema(
  {
    supplierApiUrl: {
      type: String,
      default: '',
    },
    supplierApiKey: {
      type: String,
      default: '',
    },
    autoPricingEnabled: {
      type: Boolean,
      default: true,
    },
    autoPricingMarkup: {
      type: Number,
      default: 20,
      min: 0,
      max: 100,
    },
    autoImportEnabled: {
      type: Boolean,
      default: false,
    },
    autoImportSchedule: {
      type: String,
      default: 'daily',
    },
    paymentGateways: {
      stripe: {
        enabled: { type: Boolean, default: false },
        publishableKey: { type: String, default: '' },
        secretKey: { type: String, default: '' },
      },
      paypal: {
        enabled: { type: Boolean, default: false },
        clientId: { type: String, default: '' },
        clientSecret: { type: String, default: '' },
      },
    },
  },
  {
    timestamps: true,
  }
);

const Settings: Model<ISettings> = mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);

export default Settings;
