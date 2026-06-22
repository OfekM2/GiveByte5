import { StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontSizes, FontWeights } from '../../constants/typography';

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    width: 140,
    height: 40,
  },
  switchPageBtn: {
    padding: 8,
  },
  switchPageText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    paddingBottom: 80,
  },
  title: {
    textAlign: 'center',
    marginBottom: 40,
    color: Colors.primary,
    fontSize: FontSizes.title,
    fontWeight: FontWeights.extraBold,
    letterSpacing: -0.5,
  },
  errorText: {
    color: '#ff4d4f',
    fontSize: FontSizes.small,
    fontWeight: FontWeights.medium,
    marginBottom: 16,
    textAlign: 'center',
  },
});
