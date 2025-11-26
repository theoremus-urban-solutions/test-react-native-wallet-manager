import { useState } from 'react';
import { StyleSheet, TextInput, Button, ScrollView, Alert, Platform } from 'react-native';
import WalletManager from '@theoremus/react-native-wallet-manager';

import { Text, View } from '@/components/Themed';

export default function ManagePassScreen() {
  const [cardIdentifier, setCardIdentifier] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [filePath, setFilePath] = useState('');
  const [loading, setLoading] = useState(false);

  const checkHasPass = async () => {
    if (Platform.OS !== 'ios') {
      Alert.alert('Error', 'This method is only available on iOS');
      return;
    }

    if (!cardIdentifier.trim()) {
      Alert.alert('Error', 'Please enter a card identifier');
      return;
    }

    try {
      setLoading(true);
      const hasIt = await WalletManager.hasPass(
        cardIdentifier,
        serialNumber.trim() || undefined
      );
      Alert.alert(
        'Pass Check',
        hasIt ? 'Pass exists in wallet ✅' : 'Pass not found in wallet ❌'
      );
    } catch (error) {
      Alert.alert('Error', `Failed to check pass: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const removePass = async () => {
    if (Platform.OS !== 'ios') {
      Alert.alert('Error', 'This method is only available on iOS');
      return;
    }

    if (!cardIdentifier.trim()) {
      Alert.alert('Error', 'Please enter a card identifier');
      return;
    }

    try {
      setLoading(true);
      const removed = await WalletManager.removePass(
        cardIdentifier,
        serialNumber.trim() || undefined
      );
      Alert.alert(
        'Remove Pass',
        removed ? 'Pass removed successfully ✅' : 'Failed to remove pass ❌'
      );
    } catch (error) {
      Alert.alert('Error', `Failed to remove pass: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const viewInWallet = async () => {
    if (Platform.OS !== 'ios') {
      Alert.alert('Error', 'This method is only available on iOS');
      return;
    }

    if (!cardIdentifier.trim()) {
      Alert.alert('Error', 'Please enter a card identifier');
      return;
    }

    try {
      setLoading(true);
      await WalletManager.viewInWallet(
        cardIdentifier,
        serialNumber.trim() || undefined
      );
    } catch (error) {
      Alert.alert('Error', `Failed to view pass: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const showViewController = async () => {
    if (Platform.OS !== 'ios') {
      Alert.alert('Error', 'This method is only available on iOS');
      return;
    }

    if (!filePath.trim()) {
      Alert.alert('Error', 'Please enter a file path');
      return;
    }

    try {
      setLoading(true);
      await WalletManager.showAddPassControllerFromFile(filePath);
      Alert.alert('Success', 'Pass controller displayed');
    } catch (error) {
      Alert.alert('Error', `Failed to show pass: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Manage Wallet Passes</Text>

        {Platform.OS !== 'ios' && (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⚠️ These features are iOS only
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pass Identifier</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., pass.family.dev.walletManager"
            placeholderTextColor="#999"
            value={cardIdentifier}
            onChangeText={setCardIdentifier}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Serial Number (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter serial number"
            placeholderTextColor="#999"
            value={serialNumber}
            onChangeText={setSerialNumber}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pass Operations</Text>

          <View style={styles.buttonContainer}>
            <Button
              title="Check if Pass Exists"
              onPress={checkHasPass}
              disabled={loading || Platform.OS !== 'ios'}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="View Pass in Wallet"
              onPress={viewInWallet}
              disabled={loading || Platform.OS !== 'ios'}
              color="#007AFF"
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Remove Pass"
              onPress={removePass}
              disabled={loading || Platform.OS !== 'ios'}
              color="#FF3B30"
            />
          </View>
        </View>

        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Show Pass from File Path</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter local file path to .pkpass"
            placeholderTextColor="#999"
            value={filePath}
            onChangeText={setFilePath}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Button
            title="Show Pass Controller"
            onPress={showViewController}
            disabled={loading || Platform.OS !== 'ios'}
          />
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
  warningBox: {
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  warningText: {
    color: '#856404',
    fontSize: 14,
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
  buttonContainer: {
    marginBottom: 10,
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '100%',
  },
});
