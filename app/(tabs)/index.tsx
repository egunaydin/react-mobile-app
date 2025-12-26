import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <View style={styles.topDecor}>
        <View style={[styles.bubble, styles.bubbleLarge]} />
        <View style={[styles.bubble, styles.bubbleMedium]} />
        <View style={[styles.bubble, styles.bubbleSmall]} />
      </View>

      <View style={styles.content}>
        <Text style={styles.brand}>water</Text>
        <Text style={styles.title}>Water delivery</Text>
        <Text style={styles.subtitle}>
          We deliver water at any point of the Earth in 30 minutes.
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.primaryButton} onPress={() => router.push('/login')}>
          <Text style={styles.primaryButtonText}>Log in</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => router.push('/signup')}>
          <Text style={styles.secondaryButtonText}>Sign up</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0C63E7',
    paddingHorizontal: 28,
    paddingTop: 48,
    paddingBottom: 36,
  },
  topDecor: {
    position: 'absolute',
    inset: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  brand: {
    color: '#D6E8FF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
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
    marginTop: 10,
    maxWidth: 260,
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
  actions: {
    paddingTop: 24,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#0C63E7',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#A9C4F6',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#D6E8FF',
    fontSize: 14,
    fontWeight: '600',
  },
});
