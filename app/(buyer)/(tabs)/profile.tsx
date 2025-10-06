import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { User, MapPin, CreditCard, Circle as HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function Profile() {
  const router = useRouter();
  const { profile, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <User color="#FFFFFF" size={40} />
          </View>
          <Text style={styles.name}>{profile?.full_name || 'Guest User'}</Text>
          {profile?.phone && <Text style={styles.phone}>{profile.phone}</Text>}
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account</Text>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <User color="#4CAF50" size={24} />
              <Text style={styles.menuItemText}>Personal Information</Text>
            </View>
            <ChevronRight color="#999" size={20} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <MapPin color="#4CAF50" size={24} />
              <Text style={styles.menuItemText}>Saved Addresses</Text>
            </View>
            <ChevronRight color="#999" size={20} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <CreditCard color="#4CAF50" size={24} />
              <Text style={styles.menuItemText}>Payment Methods</Text>
            </View>
            <ChevronRight color="#999" size={20} />
          </Pressable>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Support</Text>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <HelpCircle color="#4CAF50" size={24} />
              <Text style={styles.menuItemText}>Help & Support</Text>
            </View>
            <ChevronRight color="#999" size={20} />
          </Pressable>
        </View>

        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <LogOut color="#D32F2F" size={24} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#333',
  },
  content: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 32,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontFamily: 'Roboto-Bold',
    color: '#333',
    marginBottom: 4,
  },
  phone: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: '#666',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto-Bold',
    color: '#999',
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuItemText: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: '#333',
  },
  signOutButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    marginBottom: 32,
  },
  signOutText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#D32F2F',
  },
});
