import { StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontSizes, FontWeights } from '../../constants/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f5',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  
  // Profile card wrapper
  profileCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    margin: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: Colors.primary,
    backgroundColor: '#e9ecef',
  },
  name: {
    fontSize: 22,
    fontWeight: FontWeights.extraBold,
    color: Colors.textDark,
    textAlign: 'center',
  },
  username: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  
  // Badge
  badgeContainer: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeCustomer: {
    backgroundColor: 'rgba(0, 194, 232, 0.1)', // primary with opacity
  },
  badgeAdmin: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)', // red with opacity
  },
  badgeText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  badgeTextCustomer: {
    color: Colors.primary,
  },
  badgeTextAdmin: {
    color: '#ef4444',
  },
  
  // Info section
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#f1f3f5',
    marginVertical: 20,
  },
  infoSection: {
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f3f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: FontWeights.semiBold,
    color: Colors.textDark,
  },
  
  // Log Out button
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff0f0',
    borderColor: '#ffd8d8',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    marginHorizontal: 16,
    marginTop: 8,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.bold,
    color: '#ef4444',
  },
  
  // General states
  centeredState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 12,
  },
});
