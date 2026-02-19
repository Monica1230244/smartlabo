import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.smartlab',
  appName: 'SMARTLAB',
  webDir: 'www',
  server: {
    cleartext: true,  // ✅ Autorise HTTP
    androidScheme: 'http'  // ✅ Utilise HTTP, pas HTTPS
  },
  android: {
    allowMixedContent: true  // ✅ Autorise contenu mixte
  },
  plugins: {
    Filesystem: {
      directories: {
        documents: '/Documents/SMARTLABO',
        data: '/Data/SMARTLABO'
      }
    },
     LiveUpdates: {
      
      channel: 'production',
      autoUpdateMethod: 'background',
      maxVersions: 3
    }
  }
};

export default config;