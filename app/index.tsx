import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ShoppingCart, Store } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';

const { width } = Dimensions.get('window');

export default function RoleSelection() {
  const router = useRouter();
  const { profile, loading } = useAuth();

  useEffect(() => {
    if (!loading && profile) {
      if (profile.role === 'buyer') {
        router.replace('/(buyer)/(tabs)');
      } else if (profile.role === 'seller') {
        router.replace('/(seller)/dashboard');
      }
    }
  }, [profile, loading]);

  const handleBuyerPress = () => {
    router.push('/(auth)/buyer/login');
  };

  const handleSellerPress = () => {
    router.push('/(auth)/seller/login');
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#4CAF50', '#2E7D32']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to</Text>
          <Text style={styles.appName}>GroCart</Text>
          <Text style={styles.subtitle}>Fresh groceries delivered to your doorstep</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Text style={styles.promptText}>Please select your role</Text>

          <Pressable
            style={({ pressed }) => [
              styles.roleButton,
              pressed && styles.roleButtonPressed,
            ]}
            onPress={handleBuyerPress}
          >
            <View style={styles.iconContainer}>
              <ShoppingCart color="#4CAF50" size={40} strokeWidth={2} />
            </View>
            <Text style={styles.roleButtonText}>I am a Buyer</Text>
            <Text style={styles.roleDescription}>Shop for groceries</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.roleButton,
              pressed && styles.roleButtonPressed,
            ]}
            onPress={handleSellerPress}
          >
            <View style={styles.iconContainer}>
              <Store color="#4CAF50" size={40} strokeWidth={2} />
            </View>
            <Text style={styles.roleButtonText}>I am a Seller</Text>
            <Text style={styles.roleDescription}>Manage your store</Text>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 60,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto-Regular',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  appName: {
    fontSize: 56,
    fontFamily: 'Roboto-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: '#E8F5E9',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  promptText: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
  },
  roleButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  roleButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  iconContainer: {
    marginBottom: 16,
  },
  roleButtonText: {
    fontSize: 22,
    fontFamily: 'Roboto-Bold',
    color: '#1B5E20',
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 14,
    fontFamily: 'Roboto-Regular',
    color: '#666666',
  },
  loadingText: {
    fontSize: 18,
    fontFamily: 'Roboto-Regular',
    color: '#FFFFFF',
  },
});
