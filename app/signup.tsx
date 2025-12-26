import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function SignupScreen() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <View style={[styles.bubble, styles.bubbleLarge]} />
        <View style={[styles.bubble, styles.bubbleMedium]} />
        <View style={[styles.bubble, styles.bubbleSmall]} />
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>Back</Text>
        </Pressable>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join to start deliveries</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.wave} />
        <View style={styles.form}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#8FA2C7"
          />
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#8FA2C7"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#8FA2C7"
            secureTextEntry
          />
          <Pressable style={styles.primaryButton} onPress={() => router.replace('/(tabs)/index')}>
            <Text style={styles.primaryButtonText}>Sign up</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton} onPress={() => router.push('/login')}>
            <Text style={styles.secondaryButtonText}>Log in</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0C63E7',
  },
  top: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 48,
    justifyContent: 'flex-start',
  },
  back: {
    color: '#D6E8FF',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    marginTop: 18,
  },
  subtitle: {
    color: '#CFE2FF',
    fontSize: 15,
    marginTop: 8,
  },
  bubble: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  bubbleLarge: {
    height: 180,
    width: 180,
    borderRadius: 90,
    top: -20,
    right: -30,
  },
  bubbleMedium: {
    height: 90,
    width: 90,
    borderRadius: 45,
    top: 60,
    left: 30,
  },
  bubbleSmall: {
    height: 40,
    width: 40,
    borderRadius: 20,
    top: 140,
    right: 60,
  },
  sheet: {
    flex: 1.2,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    overflow: 'hidden',
  },
  wave: {
    position: 'absolute',
    top: -40,
    left: -60,
    right: -60,
    height: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 100,
  },
  form: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 40,
  },
  label: {
    color: '#6C7DA8',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 16,
  },
  input: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5ECF8',
    backgroundColor: '#F7FAFF',
    color: '#1E2A3B',
  },
  primaryButton: {
    marginTop: 24,
    backgroundColor: '#0C63E7',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D8E3F5',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#3A4A6B',
    fontSize: 14,
    fontWeight: '600',
  },
});
