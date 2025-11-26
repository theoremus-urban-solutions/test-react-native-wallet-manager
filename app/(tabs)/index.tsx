import { useState, useEffect } from 'react';
import { StyleSheet, TextInput, Button, ScrollView, Alert, Platform } from 'react-native';
import WalletManager from '@theoremus/react-native-wallet-manager';

import { Text, View } from '@/components/Themed';

export default function AddPassScreen() {
  const [passUrl, setPassUrl] = useState('');
  const [jwtToken, setJwtToken] = useState('');
  const [canAdd, setCanAdd] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [moduleLoaded, setModuleLoaded] = useState(true);

  useEffect(() => {
    // Check if the native module is loaded
    if (!WalletManager) {
      setModuleLoaded(false);
    }
  }, []);

  const checkCanAddPasses = async () => {
    try {
      setLoading(true);
      const result = await WalletManager.canAddPasses();
      setCanAdd(result);
      Alert.alert(
        'Device Capability',
        result ? 'This device can add passes to wallet' : 'This device cannot add passes to wallet'
      );
    } catch (error) {
      Alert.alert('Error', `Failed to check capability: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const addPassFromUrl = async () => {
    if (!passUrl.trim()) {
      Alert.alert('Error', 'Please enter a pass URL');
      return;
    }

    try {
      setLoading(true);
      const result = await WalletManager.addPassFromUrl(passUrl);
      Alert.alert('Success', `Pass added: ${JSON.stringify(result)}`);
    } catch (error) {
      Alert.alert('Error', `Failed to add pass: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const addPassToGoogleWallet = async () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Error', 'This method is only available on Android');
      return;
    }

    if (!jwtToken.trim()) {
      Alert.alert('Error', 'Please enter a JWT token');
      return;
    }

    try {
      setLoading(true);
      await WalletManager.addPassToGoogleWallet(jwtToken);
      Alert.alert('Success', 'Pass added to Google Wallet');
    } catch (error) {
      Alert.alert('Error', `Failed to add to Google Wallet: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Add Pass to Wallet</Text>

        {!moduleLoaded && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              ⚠️ Native module not loaded
            </Text>
            <Text style={styles.errorSubtext}>
              {Platform.OS === 'ios'
                ? 'Run: cd ios && pod install && cd ..'
                : 'Rebuild the Android app'}
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device Capability</Text>
          <Button
            title="Check if device can add passes"
            onPress={checkCanAddPasses}
            disabled={loading}
          />
          {canAdd !== null && (
            <Text style={styles.result}>
              Can add passes: {canAdd ? '✅ Yes' : '❌ No'}
            </Text>
          )}
        </View>

        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Pass from URL (iOS & Android)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter .pkpass URL"
            placeholderTextColor="#999"
            value={passUrl}
            onChangeText={setPassUrl}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Button
            title="Add Pass from URL"
            onPress={addPassFromUrl}
            disabled={loading}
          />
        </View>

        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Google Wallet (Android only)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter JWT token"
            placeholderTextColor="#999"
            value={jwtToken}
            onChangeText={setJwtToken}
            autoCapitalize="none"
            autoCorrect={false}
            multiline
          />
          <Button
            title="Add to Google Wallet"
            onPress={addPassToGoogleWallet}
            disabled={loading || Platform.OS !== 'android'}
          />
          {Platform.OS !== 'android' && (
            <Text style={styles.note}>⚠️ Android only</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fff',
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '100%',
  },
  result: {
    marginTop: 10,
    fontSize: 16,
  },
  note: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  errorBox: {
    backgroundColor: '#FFE5E5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FF0000',
  },
  errorText: {
    color: '#CC0000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSubtext: {
    color: '#CC0000',
    fontSize: 14,
    textAlign: 'center',
  },
});
