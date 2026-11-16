import { Amplify } from 'aws-amplify';

import { awsConfig } from './awsConfig.js';
export { awsConfig };

let isAmplifyConfigured = false;

export function configureAmplify() {
  if (isAmplifyConfigured) return;

  if (awsConfig.storageBucket) {
    try {
      Amplify.configure({
        Storage: {
          S3: {
            bucket: awsConfig.storageBucket,
            region: awsConfig.region,
          },
        },
        Auth: {
          Cognito: {
            identityPoolId: awsConfig.identityPoolId || undefined,
            userPoolId: awsConfig.userPoolId || undefined,
            userPoolClientId: awsConfig.userPoolClientId || undefined,
          },
        },
      });
      isAmplifyConfigured = true;
    } catch (err) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[Amplify Storage] Client config note:', err?.message || err);
      }
    }
  }
}

configureAmplify();

export default configureAmplify;
