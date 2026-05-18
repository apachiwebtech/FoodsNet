import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.apachi_web_foodsnet.app',
  appName: 'Arya Foods',
  webDir: 'build',

  plugins: {
  StatusBar: {
    overlaysWebView: false, // push content below status bar
    style: 'DARK',
    backgroundColor: '#ffffff',
  },
  Keyboard: {
    resize: 'body' // ensures input modals move above keyboard
  }
}

};

export default config;
