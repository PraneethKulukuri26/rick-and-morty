import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Linking, 
  ScrollView, 
  Image 
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileScreen = () => {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  const ProfileItem = ({ icon, label, value, onPress }: any) => (
    <TouchableOpacity 
      style={styles.itemContainer} 
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.iconContainer}>
        <Icon name={icon} size={22} color="#00ff00" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      {onPress && <Icon name="chevron-forward" size={20} color="#9e9e9e" />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>KP</Text>
        </View>
        <Text style={styles.name}>K. Praneeth</Text>
        <Text style={styles.tagline}>React Native Developer</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <ProfileItem 
          icon="mail-outline" 
          label="Email" 
          value="praneethkulukuri@gmail.com" 
          onPress={() => handleOpenLink('mailto:praneethkulukuri@gmail.com')}
        />
        <ProfileItem 
          icon="call-outline" 
          label="Phone" 
          value="8074674228" 
          onPress={() => handleOpenLink('tel:8074674228')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Social Profiles</Text>
        <ProfileItem 
          icon="logo-linkedin" 
          label="LinkedIn" 
          value="praneeth-kulukuri" 
          onPress={() => handleOpenLink('https://www.linkedin.com/in/praneeth-kulukuri/')}
        />
        <ProfileItem 
          icon="logo-github" 
          label="GitHub" 
          value="PraneethKulukuri26" 
          onPress={() => handleOpenLink('https://github.com/PraneethKulukuri26')}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.version}>App Version 1.0.0</Text>
        <Text style={styles.credit}>Developed for Internship Task</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202329',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#2b2e36',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#00ff00',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#202329',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 16,
    color: '#00ff00',
    marginTop: 5,
    fontWeight: '500',
  },
  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9e9e9e',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3c3e44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 255, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#9e9e9e',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  version: {
    color: '#3c3e44',
    fontSize: 12,
  },
  credit: {
    color: '#3c3e44',
    fontSize: 12,
    marginTop: 5,
  },
});

export default ProfileScreen;
