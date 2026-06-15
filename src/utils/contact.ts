import {Alert, Linking} from 'react-native';

async function openLink(url: string, fallbackMessage: string) {
  try {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert('Action not available', fallbackMessage);
      return;
    }

    await Linking.openURL(url);
  } catch {
    Alert.alert('Unable to open', fallbackMessage);
  }
}

export function callNumber(phone: string) {
  return openLink(`tel:${phone}`, 'This phone action is not available right now.');
}

export function openWhatsApp(phone: string) {
  return openLink(
    `https://wa.me/${phone}`,
    'WhatsApp could not be opened on this device.',
  );
}

export function sendEmail(email: string) {
  return openLink(
    `mailto:${email}`,
    'Email could not be opened on this device.',
  );
}
